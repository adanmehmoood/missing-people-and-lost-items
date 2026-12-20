begin;
create table public.collection_centers(
 id uuid primary key default gen_random_uuid(),name text not null check(length(name) between 3 and 150),city text not null check(length(city) between 2 and 80),
 address text not null check(length(address) between 10 and 400),phone text not null check(length(phone) between 3 and 40),hours text not null check(length(hours) between 3 and 150),
 agreement_reference text not null check(length(agreement_reference) between 5 and 300),created_by uuid references auth.users on delete set null,
 active boolean not null default true,created_at timestamptz not null default now()
);
alter table public.collection_centers enable row level security;
revoke all on public.collection_centers from anon,authenticated;
grant select,insert,update on public.collection_centers to authenticated;
create policy centers_admin_read on public.collection_centers for select to authenticated using(public.is_admin());
create policy centers_admin_insert on public.collection_centers for insert to authenticated with check(public.is_admin() and public.is_verified() and created_by=auth.uid());
create policy centers_admin_update on public.collection_centers for update to authenticated using(public.is_admin() and public.is_verified()) with check(public.is_admin());
create function public.audit_collection_center() returns trigger language plpgsql security definer set search_path='' as $$begin
 insert into public.audit_log(actor_id,action,note) values(auth.uid(),'collection_center_'||lower(tg_op),jsonb_build_object('id',new.id,'active',new.active)::text);return new;
end$$;
create trigger center_audit after insert or update on public.collection_centers for each row execute function public.audit_collection_center();
revoke execute on function public.audit_collection_center() from public,anon,authenticated;
create view public.public_collection_centers with(security_barrier=true) as select id,name,city,address,phone,hours from public.collection_centers where active;
grant select on public.public_collection_centers to anon,authenticated;
create table public.item_deposits(
 id uuid primary key default gen_random_uuid(),case_id uuid not null unique references public.cases on delete cascade,center_id uuid not null references public.collection_centers,
 receipt text not null check(length(receipt) between 3 and 150),received_by text not null check(length(received_by) between 3 and 150),recorded_by uuid references auth.users on delete set null,
 created_at timestamptz not null default now()
);
alter table public.item_deposits enable row level security;
revoke all on public.item_deposits from anon,authenticated;grant select on public.item_deposits to authenticated;
create policy deposit_read on public.item_deposits for select to authenticated using(public.can_review(case_id));
create function public.record_item_deposit(cid uuid,center uuid,receipt_ref text,receiver text) returns void language plpgsql security definer set search_path='' as $$declare c public.cases;begin
 if not public.is_admin() or not public.is_verified() then raise exception 'Verified admin required';end if;
 select * into c from public.cases where id=cid for update;
 if c.id is null or c.kind<>'found_item' or c.status<>'published' then raise exception 'Approved found-item case required';end if;
 if not exists(select 1 from public.collection_centers where id=center and active and lower(trim(city))=lower(trim(c.city))) then raise exception 'Active same-city center required';end if;
 insert into public.item_deposits(case_id,center_id,receipt,received_by,recorded_by) values(cid,center,receipt_ref,receiver,auth.uid());
 insert into public.audit_log(case_id,actor_id,action) values(cid,auth.uid(),'item_deposit_recorded');
 if c.owner_id is not null then insert into public.notifications(user_id,case_id,body) values(c.owner_id,cid,'Your item collection receipt has been recorded by the team. Open your private case for follow-up.');end if;
end$$;
revoke execute on function public.record_item_deposit(uuid,uuid,text,text) from public,anon;grant execute on function public.record_item_deposit(uuid,uuid,text,text) to authenticated;
create table public.item_matches(
 id uuid primary key default gen_random_uuid(),lost_case uuid not null references public.cases on delete cascade,found_case uuid not null references public.cases on delete cascade,
 status text not null default 'pending' check(status in ('pending','notified','rejected')),reviewed_by uuid references auth.users on delete set null,created_at timestamptz not null default now(),unique(lost_case,found_case)
);
alter table public.item_matches enable row level security;
revoke all on public.item_matches from anon,authenticated;grant select on public.item_matches to authenticated;
create policy matches_review_read on public.item_matches for select to authenticated using(public.can_review(lost_case) or public.can_review(found_case));
create function public.suggest_item_matches() returns trigger language plpgsql security definer set search_path='' as $$begin
 if new.status='published' and new.kind in ('lost_item','found_item') and length(trim(new.category))>0 then
 insert into public.item_matches(lost_case,found_case)
 select case when new.kind='lost_item' then new.id else c.id end,case when new.kind='found_item' then new.id else c.id end
 from public.cases c where c.status='published' and c.kind=case when new.kind='lost_item' then 'found_item' else 'lost_item' end and c.is_demo=new.is_demo
 and lower(trim(c.city))=lower(trim(new.city)) and lower(trim(c.category))=lower(trim(new.category)) and abs(c.occurred_on-new.occurred_on)<=30
 and c.owner_id is distinct from new.owner_id on conflict do nothing;
 end if;return new;end$$;
create trigger suggest_items after insert or update of status,city,category,occurred_on on public.cases for each row execute function public.suggest_item_matches();
revoke execute on function public.suggest_item_matches() from public,anon,authenticated;
create function public.review_item_match(mid uuid,accept boolean) returns void language plpgsql security definer set search_path='' as $$declare m public.item_matches;c public.cases;begin
 if not public.is_admin() or not public.is_verified() then raise exception 'Verified admin required';end if;
 select * into m from public.item_matches where id=mid and status='pending' for update;if m.id is null then raise exception 'Pending match required';end if;
 if accept and (select count(*) from public.cases where id in (m.lost_case,m.found_case) and status='published')<>2 then raise exception 'Both listings must still be public';end if;
 update public.item_matches set status=case when accept then 'notified' else 'rejected' end,reviewed_by=auth.uid() where id=mid;
 if accept then for c in select * from public.cases where id in(m.lost_case,m.found_case) loop
 if c.owner_id is not null then insert into public.notifications(user_id,case_id,body) values(c.owner_id,c.id,'The team has reviewed a possible item match. Message your case reviewer for private verification. This is not confirmation of ownership.');end if;
 end loop;end if;
 insert into public.audit_log(case_id,actor_id,action) values(m.lost_case,auth.uid(),case when accept then 'item_match_notified' else 'item_match_rejected' end);
end$$;
revoke execute on function public.review_item_match(uuid,boolean) from public,anon;grant execute on function public.review_item_match(uuid,boolean) to authenticated;
create function public.purge_collection_records() returns trigger language plpgsql security definer set search_path='' as $$begin
 if new.title='Resolved case' and new.owner_id is null and new.status='resolved' and new.resolved_at<now()-interval '90 days' and not new.retention_hold then
 delete from public.item_deposits where case_id=new.id;delete from public.item_matches where lost_case=new.id or found_case=new.id;end if;return new;
end$$;
create trigger collection_retention after update on public.cases for each row execute function public.purge_collection_records();
revoke execute on function public.purge_collection_records() from public,anon,authenticated;
-- No partners or centers are seeded. A public phone directory is not a partnership agreement.
commit;

begin;
create table public.case_updates(id uuid primary key default gen_random_uuid(),case_id uuid not null references public.cases on delete cascade,reference text not null,kind text not null check(kind in ('progress','verification','item_collection','person_reunion')),body text not null check(length(body) between 10 and 1500),created_by uuid references auth.users on delete set null,created_at timestamptz not null default now());
alter table public.case_updates enable row level security;
revoke all on public.case_updates from anon,authenticated;grant select on public.case_updates to authenticated;
create policy user_case_updates_read on public.case_updates for select to authenticated using(public.can_participate(case_id) or (kind='item_collection' and exists(select 1 from public.requests r where r.case_id=case_updates.case_id and r.kind='claim' and r.status in ('approved','completed') and r.author_id=auth.uid())));
create function public.send_case_update(cid uuid,category text,message text,safety_confirmed boolean default false) returns void language plpgsql security definer set search_path='' as $$declare c public.cases;recipient uuid;begin
 if not public.is_verified() or not public.can_review(cid) then raise exception 'Assigned reviewer or admin required';end if;
 if category not in ('progress','verification','item_collection','person_reunion') or length(trim(message))<10 or length(message)>1500 then raise exception 'Valid update required';end if;
 select * into c from public.cases where id=cid for update;if c.id is null then raise exception 'Case not found';end if;
 if category='person_reunion' and (c.kind not in ('missing_person','found_person') or c.status not in ('recovery_review','resolved') or safety_confirmed is not true) then raise exception 'Verified safe recovery and consent required';end if;
 if category='item_collection' then
 if c.kind not in ('lost_item','found_item') or c.status not in ('published','resolved') or not exists(select 1 from public.requests r where r.kind='claim' and r.status in ('approved','completed') and (r.case_id=cid or (r.author_id=c.owner_id and r.case_id in(select m.found_case from public.item_matches m where m.lost_case=cid and m.status='notified')))) then raise exception 'Reviewed item ownership required';end if;
 end if;
 insert into public.case_updates(case_id,reference,kind,body,created_by) values(cid,c.reference,category,trim(message),auth.uid());
 for recipient in select c.owner_id where c.owner_id is not null union select r.author_id from public.requests r where category='item_collection' and r.case_id=cid and r.kind='claim' and r.status in ('approved','completed') and r.author_id is not null loop
 insert into public.notifications(user_id,case_id,body) values(recipient,cid,'A private progress or handover update is available. Open Case updates in your user portal.');end loop;
 insert into public.audit_log(case_id,actor_id,action,note) values(cid,auth.uid(),'user_update_sent',category);
end$$;
revoke execute on function public.send_case_update(uuid,text,text,boolean) from public,anon;grant execute on function public.send_case_update(uuid,text,text,boolean) to authenticated;
create function public.purge_user_case_updates() returns trigger language plpgsql security definer set search_path='' as $$begin
 if new.title='Resolved case' and new.owner_id is null and new.status='resolved' and new.resolved_at<now()-interval '90 days' and not new.retention_hold then delete from public.case_updates where case_id=new.id;end if;return new;
end$$;
create trigger user_updates_retention after update on public.cases for each row execute function public.purge_user_case_updates();
revoke execute on function public.purge_user_case_updates() from public,anon,authenticated;
commit;

-- FindBack upgrade for an existing project with migrations 001-004 only.
-- Does not create accounts, assign owners, seed people or contact organizations.
begin;
do $guard$ begin
 if to_regclass('public.case_coordination') is not null or to_regclass('public.collection_centers') is not null or to_regclass('public.request_messages') is not null then raise exception 'Some updates already exist. Apply only missing numbered migrations, not this combined upgrade.';end if;
end $guard$;

-- 005_coordination.sql

create table public.case_coordination(
 id uuid primary key default gen_random_uuid(),
 case_id uuid not null references public.cases on delete cascade,
 created_by uuid references auth.users on delete set null,
 organization text not null check(length(organization) between 3 and 150),
 channel text not null check(channel in ('Official phone','Official email','In person')),
 reference text not null default '' check(length(reference)<=150),
 summary text not null check(length(summary) between 20 and 1500),
 consent boolean not null check(consent),created_at timestamptz not null default now()
);
alter table public.case_coordination enable row level security;
revoke all on public.case_coordination from anon,authenticated;
grant select,insert on public.case_coordination to authenticated;
create policy coordination_read on public.case_coordination for select to authenticated using(public.can_review(case_id));
create policy coordination_insert on public.case_coordination for insert to authenticated with check(public.is_admin() and public.is_verified() and created_by=auth.uid() and exists(select 1 from public.cases c where c.id=case_id and c.status not in ('resolved','withdrawn')));
create function public.audit_coordination() returns trigger language plpgsql security definer set search_path='' as $$begin
 insert into public.audit_log(case_id,actor_id,action) values(new.case_id,auth.uid(),'external_handoff_recorded');return new;
end$$;
create trigger coordination_audit after insert on public.case_coordination for each row execute function public.audit_coordination();
revoke execute on function public.audit_coordination() from public,anon,authenticated;
-- The existing retention worker scrubs the case title only after its eligibility check.
create function public.purge_coordination() returns trigger language plpgsql security definer set search_path='' as $$begin
 if new.title='Resolved case' and new.owner_id is null and new.status='resolved' and new.resolved_at<now()-interval '90 days' and not new.retention_hold then delete from public.case_coordination where case_id=new.id;end if;return new;
end$$;
create trigger coordination_retention after update on public.cases for each row execute function public.purge_coordination();
revoke execute on function public.purge_coordination() from public,anon,authenticated;

-- 006_collection_network.sql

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

-- 007_team_management.sql

create function public.staff_directory() returns table(user_id uuid,role text,active boolean,display_name text,open_cases bigint)
language plpgsql stable security definer set search_path='' as $$begin
 if not public.is_admin() or not public.is_verified() then raise exception 'Verified admin required';end if;
 return query select s.user_id,s.role,s.active,coalesce(nullif(p.display_name,''),'Staff member'),(select count(*) from public.cases c where c.assigned_to=s.user_id and c.status not in ('resolved','withdrawn','rejected')) from public.staff_roles s left join public.profiles p on p.id=s.user_id order by s.role,s.user_id;
end$$;
revoke execute on function public.staff_directory() from public,anon;grant execute on function public.staff_directory() to authenticated;
create function public.manage_hired_staff(member uuid,new_role text,enabled boolean) returns void language plpgsql security definer set search_path='' as $$declare target public.staff_roles;begin
 if public.my_role()<>'owner' or not public.is_verified() then raise exception 'Verified owner required';end if;
 select * into target from public.staff_roles where user_id=member for update;
 if target.user_id is null or target.role='owner' or member=auth.uid() then raise exception 'Only hired staff can be managed here';end if;
 if new_role not in ('admin','moderator') then raise exception 'Admin or moderator role required';end if;
 if not enabled and exists(select 1 from public.cases where assigned_to=member and status not in ('resolved','withdrawn','rejected')) then raise exception 'Reassign active cases before deactivating staff';end if;
 update public.staff_roles set role=new_role,active=enabled where user_id=member;
 insert into public.audit_log(actor_id,action,note) values(auth.uid(),'hired_staff_access_updated',jsonb_build_object('member',member,'role',new_role,'active',enabled)::text);
end$$;
revoke execute on function public.manage_hired_staff(uuid,text,boolean) from public,anon;grant execute on function public.manage_hired_staff(uuid,text,boolean) to authenticated;
-- Existing assignment accepts owners/admins/moderators. Add verification, existence and notification checks.
create or replace function public.assign_case(cid uuid,reviewer uuid) returns void language plpgsql security definer set search_path='' as $$declare case_owner uuid;begin
 if not public.is_admin() or not public.is_verified() then raise exception 'Verified admin required';end if;
 if not exists(select 1 from public.staff_roles s join auth.users u on u.id=s.user_id where s.user_id=reviewer and s.active and u.email_confirmed_at is not null) then raise exception 'Active verified reviewer required';end if;
 update public.cases set assigned_to=reviewer where id=cid and status not in ('resolved','withdrawn','rejected') returning owner_id into case_owner;
 if not found then raise exception 'Active case required';end if;
 insert into public.audit_log(case_id,actor_id,action,note) values(cid,auth.uid(),'assigned',reviewer::text);
 insert into public.notifications(user_id,case_id,body) values(reviewer,cid,'A case has been assigned to you. Open the staff review desk.');
end$$;

-- 008_case_followup.sql

create function public.revise_case(cid uuid,payload jsonb) returns void language plpgsql security definer set search_path='' as $$declare c public.cases;begin
 if not public.is_verified() then raise exception 'Sign-in required';end if;
 select * into c from public.cases where id=cid and owner_id=auth.uid() for update;
 if c.id is null or c.status not in ('pending','changes_requested','published','hidden') then raise exception 'Editable own case required';end if;
 if c.kind='missing_person' and (nullif(payload->>'age','') is null or length(trim(coalesce(payload->>'relationship','')))<2) then raise exception 'Age and relationship required';end if;
 update public.cases set title=payload->>'title',city=payload->>'city',province=payload->>'province',area=payload->>'area',description=payload->>'description',occurred_on=(payload->>'occurred_on')::date,age=(payload->>'age')::integer,category=left(coalesce(payload->>'category',''),80),homepage_consent=case when c.kind='missing_person' then coalesce((payload->>'homepage_consent')::boolean,false) else false end,status='pending',last_confirmed_at=now() where id=cid;
 update public.case_private set relationship=left(coalesce(payload->>'relationship',''),200),details=left(coalesce(payload->>'private_details',''),3000) where case_id=cid;
 insert into public.audit_log(case_id,actor_id,action) values(cid,auth.uid(),'report_corrected_pending_review');
 if c.assigned_to is not null then insert into public.notifications(user_id,case_id,body) values(c.assigned_to,cid,'A corrected report is awaiting review. Open the staff workspace.');end if;
end$$;
create function public.withdraw_case(cid uuid,reason text) returns void language plpgsql security definer set search_path='' as $$begin
 if not public.is_verified() or length(trim(reason))<10 then raise exception 'Sign-in and withdrawal reason required';end if;
 update public.cases set status='withdrawn',homepage_consent=false where id=cid and owner_id=auth.uid() and status not in ('resolved','withdrawn','recovery_review');
 if not found then raise exception 'Eligible own case required';end if;
 insert into public.audit_log(case_id,actor_id,action,note) values(cid,auth.uid(),'withdrawn',left(reason,1000));
end$$;
create function public.set_case_controls(cid uuid,new_priority text,hold boolean,reason text) returns void language plpgsql security definer set search_path='' as $$begin
 if not public.is_admin() or not public.is_verified() or length(trim(reason))<10 or new_priority not in ('normal','flagged','high') then raise exception 'Verified admin and valid controls required';end if;
 update public.cases set priority=new_priority,retention_hold=hold where id=cid;if not found then raise exception 'Case not found';end if;
 insert into public.audit_log(case_id,actor_id,action,note) values(cid,auth.uid(),'case_controls_updated',jsonb_build_object('priority',new_priority,'retention_hold',hold,'reason',left(reason,1000))::text);
end$$;
revoke execute on function public.revise_case(uuid,jsonb),public.withdraw_case(uuid,text),public.set_case_controls(uuid,text,boolean,text) from public,anon;
grant execute on function public.revise_case(uuid,jsonb),public.withdraw_case(uuid,text),public.set_case_controls(uuid,text,boolean,text) to authenticated;
create table public.request_messages(id uuid primary key default gen_random_uuid(),request_id uuid not null references public.requests on delete cascade,sender_id uuid references auth.users on delete set null,body text not null check(length(body) between 1 and 3000),created_at timestamptz not null default now());
alter table public.request_messages enable row level security;
revoke all on public.request_messages from anon,authenticated;grant select,insert on public.request_messages to authenticated;
create policy request_messages_read on public.request_messages for select to authenticated using(exists(select 1 from public.requests r where r.id=request_id and (r.author_id=auth.uid() or public.can_review(r.case_id))));
create policy request_messages_insert on public.request_messages for insert to authenticated with check(sender_id=auth.uid() and public.is_verified() and exists(select 1 from public.requests r where r.id=request_id and (r.author_id=auth.uid() or public.can_review(r.case_id))));
create function public.notify_request_message() returns trigger language plpgsql security definer set search_path='' as $$declare r public.requests;recipient uuid;begin
 select * into r from public.requests where id=new.request_id;
 if new.sender_id<>r.author_id then recipient:=r.author_id;else select assigned_to into recipient from public.cases where id=r.case_id;end if;
 if recipient is not null and recipient<>new.sender_id then insert into public.notifications(user_id,case_id,body) values(recipient,r.case_id,'A private tip, claim or support conversation has a new message. Open your private submissions or staff review desk.');end if;return new;
end$$;
create trigger request_message_notify after insert on public.request_messages for each row execute function public.notify_request_message();
revoke execute on function public.notify_request_message() from public,anon,authenticated;
-- Deleting requests during the existing 90-day retention scrub cascades to these threads.

commit;

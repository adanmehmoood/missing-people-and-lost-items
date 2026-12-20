-- FINDBACK SETUP: fresh Supabase project only. Run once in SQL Editor.
-- Contains only schema, policies and fictional demonstration records.
begin;

-- 001_findback.sql
-- Run once in a fresh Supabase project's SQL editor. Never publish real case data in seeds.

create table public.profiles(id uuid primary key references auth.users on delete cascade, display_name text not null default '', email_updates boolean not null default true, created_at timestamptz not null default now());
create table public.staff_roles(user_id uuid primary key references auth.users on delete cascade, role text not null check(role in ('owner','admin','moderator')), active boolean not null default true);
create or replace function public.my_role() returns text language sql stable security definer set search_path='' as $$select coalesce((select role from public.staff_roles where user_id=auth.uid() and active),'user')$$;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path='' as $$select public.my_role() in ('owner','admin')$$;
create or replace function public.is_verified() returns boolean language sql stable security definer set search_path='' as $$select exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null)$$;
create table public.cases(
 id uuid primary key default gen_random_uuid(), reference text unique not null default ('FB-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,10))),
 owner_id uuid references auth.users on delete set null, assigned_to uuid references auth.users on delete set null,
 kind text not null check(kind in ('missing_person','found_person','lost_item','found_item')),
 title text not null check(length(title) between 3 and 100), province text not null, city text not null, area text not null,
 description text not null check(length(description) between 20 and 3000), occurred_on date not null check(occurred_on<=current_date), age integer check(age between 0 and 120), category text not null default '',
 status text not null default 'pending' check(status in ('pending','changes_requested','published','rejected','hidden','recovery_review','resolved','withdrawn')),
 priority text not null default 'normal' check(priority in ('normal','flagged','high')), homepage_consent boolean not null default false, is_demo boolean not null default false,
 photo_path text, last_confirmed_at timestamptz not null default now(), resolved_at timestamptz, retention_hold boolean not null default false, created_at timestamptz not null default now()
);
create index cases_public_idx on public.cases(status,kind,city);
create index cases_owner_idx on public.cases(owner_id);
create index cases_assigned_idx on public.cases(assigned_to);
create or replace function public.can_review(cid uuid) returns boolean language sql stable security definer set search_path='' as $$select public.is_admin() or exists(select 1 from public.cases where id=cid and assigned_to=auth.uid() and public.my_role()='moderator')$$;
create or replace function public.can_participate(cid uuid) returns boolean language sql stable security definer set search_path='' as $$select public.can_review(cid) or exists(select 1 from public.cases where id=cid and owner_id=auth.uid())$$;
create table public.case_private(case_id uuid primary key references public.cases on delete cascade, relationship text not null default '', details text not null default '');
create table public.case_messages(id uuid primary key default gen_random_uuid(),case_id uuid not null references public.cases on delete cascade,sender_id uuid references auth.users on delete set null,body text not null check(length(body) between 1 and 3000),created_at timestamptz not null default now());
create table public.requests(id uuid primary key default gen_random_uuid(),case_id uuid references public.cases on delete cascade,author_id uuid references auth.users on delete set null,kind text not null check(kind in ('tip','claim','complaint','appeal','reopen')),body text not null check(length(body) between 10 and 3000),status text not null default 'pending' check(status in ('pending','approved','rejected','completed')),reviewed_by uuid references auth.users,created_at timestamptz not null default now(),finder_confirmed boolean not null default false,claimant_confirmed boolean not null default false);
create table public.notifications(id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users on delete cascade,case_id uuid references public.cases on delete cascade,body text not null,read_at timestamptz,created_at timestamptz not null default now());
create table public.audit_log(id bigint generated always as identity primary key,case_id uuid references public.cases on delete set null,actor_id uuid references auth.users on delete set null,action text not null,note text not null default '',created_at timestamptz not null default now());
create table public.removal_requests(id uuid primary key default gen_random_uuid(),reference text not null check(length(reference) between 3 and 80),safe_contact text not null check(length(safe_contact) between 3 and 300),reason text not null check(length(reason) between 20 and 3000),status text not null default 'pending',created_at timestamptz not null default now());
create table public.directory_entries(id uuid primary key default gen_random_uuid(),name text not null,category text not null,city text not null,coverage text not null,phone text,hours text,source_url text not null check(source_url ~ '^https://'),verified_on date,status text not null default 'draft' check(status in ('draft','published')),created_at timestamptz default now());
create table public.research_entries(id uuid primary key default gen_random_uuid(),title text not null,summary text not null,source_url text not null check(source_url ~ '^https://'),period text not null,scope text not null,limitations text not null,verified_on date,status text not null default 'draft' check(status in ('draft','published')),created_at timestamptz default now());

alter table public.profiles enable row level security;
alter table public.staff_roles enable row level security;
alter table public.cases enable row level security;
alter table public.case_private enable row level security;
alter table public.case_messages enable row level security;
alter table public.requests enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_log enable row level security;
alter table public.removal_requests enable row level security;
alter table public.directory_entries enable row level security;
alter table public.research_entries enable row level security;

-- Public listings use an explicit view so owner/assignee IDs and private priority never leak.
create view public.public_cases with (security_barrier=true) as select id,reference,kind,title,province,city,area,description,occurred_on,age,category,status,homepage_consent,is_demo,photo_path,last_confirmed_at,created_at from public.cases where status='published' and kind<>'found_person';
revoke all on public.cases from anon;
revoke all on public.public_cases from anon,authenticated;
grant select on public.public_cases to anon,authenticated;
create policy own_profile on public.profiles for select to authenticated using(id=auth.uid());
create policy edit_own_profile on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid());
create policy staff_read on public.staff_roles for select to authenticated using(user_id=auth.uid() or public.is_admin());
create policy case_read on public.cases for select to authenticated using(public.can_participate(id));
create policy private_read on public.case_private for select to authenticated using(public.can_participate(case_id));
create policy messages_read on public.case_messages for select to authenticated using(public.can_participate(case_id));
create policy messages_insert on public.case_messages for insert to authenticated with check(sender_id=auth.uid() and public.is_verified() and public.can_participate(case_id));
create policy requests_read on public.requests for select to authenticated using(author_id=auth.uid() or public.can_review(case_id) or (kind='claim' and status='approved' and exists(select 1 from public.cases where id=case_id and owner_id=auth.uid())));
create policy requests_insert on public.requests for insert to authenticated with check(author_id=auth.uid() and public.is_verified() and status='pending' and not finder_confirmed and not claimant_confirmed and reviewed_by is null and ((requests.kind='complaint' and case_id is null) or (requests.kind in ('appeal','reopen') and exists(select 1 from public.cases where id=requests.case_id and owner_id=auth.uid())) or (requests.kind in ('tip','claim') and exists(select 1 from public.public_cases where id=requests.case_id and ((requests.kind='tip' and public.public_cases.kind='missing_person') or (requests.kind='claim' and public.public_cases.kind='found_item'))))));
create policy notifications_read on public.notifications for select to authenticated using(user_id=auth.uid());
create policy notifications_update on public.notifications for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy audit_read on public.audit_log for select to authenticated using(public.is_admin());
create policy removal_read on public.removal_requests for select to authenticated using(public.is_admin());
-- Anonymous removal writes go through a CAPTCHA-verified server route using a dedicated RPC below.
create policy directory_read on public.directory_entries for select using(status='published' or public.is_admin());
create policy directory_admin on public.directory_entries for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy research_read on public.research_entries for select using(status='published' or public.is_admin());
create policy research_admin on public.research_entries for all to authenticated using(public.is_admin()) with check(public.is_admin());

create function public.on_signup() returns trigger language plpgsql security definer set search_path='' as $$begin insert into public.profiles(id,display_name) values(new.id,left(coalesce(new.raw_user_meta_data->>'display_name',''),100));return new;end$$;
create trigger signup_profile after insert on auth.users for each row execute function public.on_signup();

create function public.submit_case(payload jsonb) returns uuid language plpgsql security definer set search_path='' as $$declare cid uuid; k text; begin
 if not public.is_verified() then raise exception 'Verified account required';end if;
 if (select count(*) from public.cases where owner_id=auth.uid() and created_at>now()-interval '1 hour')>=10 then raise exception 'Submission limit reached';end if;
 k:=payload->>'kind';
 if k='missing_person' and (nullif(payload->>'age','') is null or length(coalesce(payload->>'relationship',''))<2) then raise exception 'Age and relationship required';end if;
 insert into public.cases(owner_id,kind,title,province,city,area,description,occurred_on,age,category,priority,homepage_consent,is_demo)
 values(auth.uid(),k,payload->>'title',payload->>'province',payload->>'city',payload->>'area',payload->>'description',(payload->>'occurred_on')::date,(payload->>'age')::integer,left(coalesce(payload->>'category',''),80),case when coalesce((payload->>'urgent')::boolean,false) or (k='missing_person' and (payload->>'age')::integer<18) then 'flagged' else 'normal' end,case when k='found_person' then false else coalesce((payload->>'homepage_consent')::boolean,false) end,coalesce((payload->>'is_demo')::boolean,false)) returning id into cid;
 insert into public.case_private values(cid,left(coalesce(payload->>'relationship',''),200),left(coalesce(payload->>'private_details',''),3000));
 insert into public.audit_log(case_id,actor_id,action) values(cid,auth.uid(),'submitted');return cid;end$$;

create function public.review_case(cid uuid,decision text,reason text) returns void language plpgsql security definer set search_path='' as $$declare c public.cases;begin
 select * into c from public.cases where id=cid for update;
 if c.id is null or not public.can_review(cid) then raise exception 'Not authorized';end if;
 if length(trim(reason))<5 then raise exception 'Reason required';end if;
 if decision not in ('published','changes_requested','rejected','hidden','recovery_review','resolved') then raise exception 'Invalid decision';end if;
 if c.status in ('resolved','withdrawn') then raise exception 'Closed case requires reopening review';end if;
 if decision='published' and c.kind='found_person' then raise exception 'Found-person cases must remain private';end if;
 if decision='resolved' then
   if c.kind in ('missing_person','found_person') and (not public.is_admin() or c.status<>'recovery_review') then raise exception 'Admin closure requires reviewer recovery verification';end if;
   if c.kind in ('lost_item','found_item') then raise exception 'Item closure requires both handover confirmations';end if;
 end if;
 update public.cases set status=decision,resolved_at=case when decision='resolved' then now() else null end where id=cid;
 insert into public.audit_log(case_id,actor_id,action,note) values(cid,auth.uid(),decision,left(reason,1000));
 if c.owner_id is not null then insert into public.notifications(user_id,case_id,body) values(c.owner_id,cid,'Your case has an update. Open the private case workspace.');end if;
 end$$;
create function public.assign_case(cid uuid,reviewer uuid) returns void language plpgsql security definer set search_path='' as $$begin
 if not public.is_admin() then raise exception 'Admin required';end if;
 if not exists(select 1 from public.staff_roles where user_id=reviewer and active) then raise exception 'Active reviewer required';end if;
 update public.cases set assigned_to=reviewer where id=cid;
 insert into public.audit_log(case_id,actor_id,action,note) values(cid,auth.uid(),'assigned',reviewer::text);end$$;
create function public.review_request(rid uuid,decision text,reason text) returns void language plpgsql security definer set search_path='' as $$declare r public.requests;c public.cases;begin
 select * into r from public.requests where id=rid for update;
 if r.id is null or not (public.is_admin() or public.can_review(r.case_id)) then raise exception 'Not authorized';end if;
 if decision not in ('approved','rejected') or length(trim(reason))<5 or r.status<>'pending' then raise exception 'Decision and reason required for pending request';end if;
 select * into c from public.cases where id=r.case_id;
 if r.kind in ('appeal','reopen') and not public.is_admin() then raise exception 'Admin required';end if;
 if r.kind='appeal' and exists(select 1 from public.audit_log where case_id=r.case_id and actor_id=auth.uid() and action in ('rejected','changes_requested','hidden')) then raise exception 'Independent admin must review appeal';end if;
 if r.kind='claim' and decision='approved' and (c.kind<>'found_item' or c.status<>'published' or r.author_id=c.owner_id) then raise exception 'Claim not eligible';end if;
 update public.requests set status=decision,reviewed_by=auth.uid() where id=rid;
 if r.kind='reopen' and decision='approved' then update public.cases set status='pending',resolved_at=null where id=r.case_id;end if;
 -- Approved tips are not automatically disclosed. Reviewer conveys necessary details via case messages.
 insert into public.audit_log(case_id,actor_id,action,note) values(r.case_id,auth.uid(),r.kind||'_'||decision,left(reason,1000));end$$;
create function public.confirm_handover(rid uuid) returns void language plpgsql security definer set search_path='' as $$declare r public.requests;c public.cases;begin
 select * into r from public.requests where id=rid for update;select * into c from public.cases where id=r.case_id for update;
 if not public.is_verified() or r.kind<>'claim' or r.status<>'approved' or c.status<>'published' then raise exception 'Approved claim required';end if;
 if auth.uid()=r.author_id then update public.requests set claimant_confirmed=true where id=rid;
 elsif auth.uid()=c.owner_id then update public.requests set finder_confirmed=true where id=rid;
 else raise exception 'Participant required';end if;
 if (select finder_confirmed and claimant_confirmed from public.requests where id=rid) then update public.cases set status='resolved',resolved_at=now() where id=r.case_id;update public.requests set status='completed' where id=rid;end if;
 insert into public.audit_log(case_id,actor_id,action) values(r.case_id,auth.uid(),'handover_confirmation');end$$;
create function public.confirm_status(cid uuid) returns void language plpgsql security definer set search_path='' as $$begin
 update public.cases set last_confirmed_at=now() where id=cid and owner_id=auth.uid() and status not in ('resolved','withdrawn');if not found then raise exception 'Active case owner required';end if;end$$;

-- Private uploads only. Public case images require a separate moderation/publication workflow.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('case-evidence','case-evidence',false,5242880,array['image/jpeg','image/png','image/webp','application/pdf']);
create policy evidence_insert on storage.objects for insert to authenticated with check(bucket_id='case-evidence' and public.is_verified() and public.can_participate(((storage.foldername(name))[1])::uuid));
create policy evidence_read on storage.objects for select to authenticated using(bucket_id='case-evidence' and public.can_participate(((storage.foldername(name))[1])::uuid));

-- Remove blanket function execution privileges. Explicitly allow only authenticated workflows.
revoke execute on function public.on_signup() from public,anon,authenticated;
revoke execute on function public.submit_case(jsonb),public.review_case(uuid,text,text),public.assign_case(uuid,uuid),public.review_request(uuid,text,text),public.confirm_handover(uuid),public.confirm_status(uuid) from public,anon;
grant execute on function public.submit_case(jsonb),public.review_case(uuid,text,text),public.assign_case(uuid,uuid),public.review_request(uuid,text,text),public.confirm_handover(uuid),public.confirm_status(uuid) to authenticated;
-- No direct insert/update/delete on cases/private/audit/roles: only controlled functions or SQL operator.
revoke insert,update,delete on public.cases,public.case_private,public.audit_log,public.staff_roles,public.requests from anon,authenticated;
grant insert on public.requests to authenticated;
grant select on public.cases,public.case_private,public.case_messages,public.requests,public.notifications,public.audit_log,public.staff_roles,public.profiles to authenticated;
grant insert on public.case_messages to authenticated;
grant update(email_updates,display_name) on public.profiles to authenticated;
grant update(read_at) on public.notifications to authenticated;
grant select on public.directory_entries,public.research_entries to anon,authenticated;
grant insert,update,delete on public.directory_entries,public.research_entries to authenticated;
revoke all on public.removal_requests from anon,authenticated;
grant select on public.removal_requests to authenticated;

-- 002_workflows.sql

create function public.set_homepage_consent(cid uuid,enabled boolean) returns void language plpgsql security definer set search_path='' as $$begin
 update public.cases set homepage_consent=enabled where id=cid and owner_id=auth.uid() and kind='missing_person';if not found then raise exception 'Case owner required';end if;
 insert into public.audit_log(case_id,actor_id,action) values(cid,auth.uid(),case when enabled then 'homepage_consent_granted' else 'homepage_consent_withdrawn' end);end$$;
revoke execute on function public.set_homepage_consent(uuid,boolean) from public,anon;
grant execute on function public.set_homepage_consent(uuid,boolean) to authenticated;
create function public.audit_resource() returns trigger language plpgsql security definer set search_path='' as $$begin
 insert into public.audit_log(actor_id,action,note) values(auth.uid(),tg_table_name||'_'||lower(tg_op),jsonb_build_object('id',new.id,'previous_status',case when tg_op='UPDATE' then old.status else null end,'status',new.status)::text);return new;end$$;
create trigger research_audit after insert or update on public.research_entries for each row execute function public.audit_resource();
create trigger directory_audit after insert or update on public.directory_entries for each row execute function public.audit_resource();
revoke execute on function public.audit_resource() from public,anon,authenticated;
-- A service-key maintenance worker deletes storage files first, then calls this guarded scrub.
create function public.purge_resolved_case(cid uuid) returns void language plpgsql security definer set search_path='' as $$begin
 if not exists(select 1 from public.cases where id=cid and status='resolved' and resolved_at<now()-interval '90 days' and not retention_hold for update) then raise exception 'Case not eligible for retention cleanup';end if;
 delete from public.case_messages where case_id=cid;delete from public.case_private where case_id=cid;delete from public.requests where case_id=cid;delete from public.notifications where case_id=cid;
 update public.audit_log set actor_id=null,note='' where case_id=cid;
 update public.cases set title='Resolved case',description='Personal details deleted under the retention policy.',owner_id=null,assigned_to=null,area='',age=null,category='',photo_path=null,homepage_consent=false where id=cid;
end$$;
revoke execute on function public.purge_resolved_case(uuid) from public,anon,authenticated;
grant execute on function public.purge_resolved_case(uuid) to service_role;
alter table public.notifications add column email_sent_at timestamptz;
-- Owner invitations and role changes are deliberately not available to public accounts.

-- 003_media.sql

-- No public bucket or anonymous signed URLs: the Next.js photo route rechecks publication on every request.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('case-photos','case-photos',false,5242880,array['image/jpeg']);

-- 004_notifications.sql

create function public.message_notification() returns trigger language plpgsql security definer set search_path='' as $$declare c public.cases; recipient uuid;begin
 select * into c from public.cases where id=new.case_id;
 recipient:=case when new.sender_id=c.owner_id then c.assigned_to else c.owner_id end;
 if recipient is not null and recipient<>new.sender_id then insert into public.notifications(user_id,case_id,body) values(recipient,new.case_id,'Your case has a new private message. Open your dashboard.');end if;return new;end$$;
create trigger notify_message after insert on public.case_messages for each row execute function public.message_notification();
revoke execute on function public.message_notification() from public,anon,authenticated;
-- Supplemental migration for safe table privileges on a project with default Supabase grants.
revoke update,delete on public.requests,public.case_messages from anon,authenticated;
revoke insert,delete on public.profiles,public.notifications from anon,authenticated;
revoke update on public.profiles,public.notifications from anon,authenticated;
grant update(email_updates,display_name) on public.profiles to authenticated;
grant update(read_at) on public.notifications to authenticated;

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

-- 009_user_case_updates.sql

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

-- 010_new_complaint_notifications.sql

create function public.notify_new_complaint() returns trigger
language plpgsql security definer set search_path='' as $$begin
 insert into public.notifications(user_id,case_id,body)
 select user_id,new.id,'New complaint received: '||new.reference||'. Open the review desk to verify and assign it.'
 from public.staff_roles where active and role in ('owner','admin');
 return new;
end$$;
revoke execute on function public.notify_new_complaint() from public,anon,authenticated;
create trigger new_complaint_notifications after insert on public.cases
for each row execute function public.notify_new_complaint();

-- Fictional Pakistani demo records only. No real recovery is claimed.
-- Safe to rerun: stable references prevent duplicate demo rows.
insert into public.cases(reference,kind,title,province,city,area,description,occurred_on,age,category,status,homepage_consent,is_demo,last_confirmed_at,resolved_at)
select 'DEMO-PK-'||(100+n),
 case when n<=10 then 'missing_person' when n<=12 then 'found_person' when n<=16 then 'found_item' else 'lost_item' end,
 case when n in (7,8,9,10) then 'Resolved fictional person — details removed' when n=1 then 'Ahmed Raza' when n=2 then 'Ayesha Noor' when n=3 then 'Zainab Fatima' when n=4 then 'Bilal Hussain' when n=5 then 'Maryam Ali' when n=6 then 'Usman Shah' when n=11 then 'Private found-person report — Hamza Ali' when n=12 then 'Private found-person report — Sana Khan' when n in (13,17) then 'Black backpack — fictional case' when n in (14,18) then 'Silver wristwatch — fictional case' when n=15 then 'Document wallet — fictional case' else 'Keys — fictional case' end,
 case when n%4=0 then 'Sindh' when n%4=1 then 'Punjab' when n%4=2 then 'Islamabad Capital Territory' else 'Khyber Pakhtunkhwa' end,
 case when n%4=0 then 'Karachi' when n%4=1 then 'Lahore' when n%4=2 then 'Islamabad' else 'Peshawar' end,
 case when n in (7,8,9,10) then '' else 'Illustrative area only' end,
 case when n in (7,8,9,10) then 'Personal details removed following a simulated recovery. This is not a real outcome.' else 'FICTIONAL DEMO CASE. Pakistani names are invented for workflow testing. No real person, ownership claim or recovery is represented.' end,
 current_date-(n%12),case when n in (7,8,9,10) or n>10 then null when n=3 then 12 else 20+n end,
 case when n<=12 then 'Person' when n in (13,17) then 'Bags' when n=15 then 'Documents' else 'Accessories' end,
 case when n in (7,8,9,10,18,19,20) then 'resolved' when n=11 then 'pending' when n=12 then 'recovery_review' when n=6 then 'pending' else 'published' end,
 n<=5,true,now()-make_interval(days=>case when n=4 then 35 else n%10 end),
 case when n in (7,8,9,10,18,19,20) then now() else null end
from generate_series(1,20) n
on conflict(reference) do nothing;

commit;

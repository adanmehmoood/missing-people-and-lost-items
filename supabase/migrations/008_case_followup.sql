begin;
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

begin;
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
commit;

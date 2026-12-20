-- Run ONLY after migrations and after all five founders sign up and verify email.
-- Replace the five EMAIL_HERE values with the actual founder emails before running.
-- No passwords, auth accounts or invitation emails are created by this script.
begin;
do $$declare candidate record; uid uuid;begin
 if exists(select 1 from public.staff_roles where role='owner') then raise exception 'Owner setup already exists. Review existing roles instead of rerunning bootstrap.';end if;
 for candidate in select * from (values
 ('Adan','ADAN_EMAIL_HERE'),('Saman','SAMAN_EMAIL_HERE'),('Rafia','RAFIA_EMAIL_HERE'),('Zarkish','ZARKISH_EMAIL_HERE'),('Mairaj','MAIRAJ_EMAIL_HERE')
 ) as founders(name,email) loop
 if candidate.email not like '%@%' or candidate.email like '%EMAIL_HERE%' then raise exception 'Replace every founder email placeholder first';end if;
 select id into uid from auth.users where lower(email)=lower(candidate.email) and email_confirmed_at is not null;
 if uid is null then raise exception 'Verified account missing for %',candidate.name;end if;
 if exists(select 1 from public.staff_roles where user_id=uid) then raise exception 'Duplicate or existing staff account for %',candidate.name;end if;
 insert into public.staff_roles(user_id,role,active) values(uid,'owner',true);
 update public.profiles set display_name=candidate.name where id=uid;
 insert into public.audit_log(actor_id,action) values(uid,'founding_owner_initialized');
 end loop;
end$$;
commit;

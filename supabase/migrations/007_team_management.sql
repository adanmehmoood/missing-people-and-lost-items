begin;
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
commit;

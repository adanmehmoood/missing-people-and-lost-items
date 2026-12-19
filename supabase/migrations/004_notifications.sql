begin;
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
commit;

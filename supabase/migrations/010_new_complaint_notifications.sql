begin;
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
commit;

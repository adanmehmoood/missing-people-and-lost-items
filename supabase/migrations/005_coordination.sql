begin;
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
commit;

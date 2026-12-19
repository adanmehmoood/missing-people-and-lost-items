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

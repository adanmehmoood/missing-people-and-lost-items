begin;
-- No public bucket or anonymous signed URLs: the Next.js photo route rechecks publication on every request.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('case-photos','case-photos',false,5242880,array['image/jpeg']);
commit;

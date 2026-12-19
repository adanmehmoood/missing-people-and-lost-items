# FindBack implementation status

## Verified locally

- Next.js 16 App Router frontend and backend build completes successfully.
- TypeScript checks pass.
- 13 embedded PostgreSQL tests pass, covering migrations, seed idempotency, permissions, private tips, approval rules and dual handover confirmation.
- 18 browser tests pass across desktop and mobile viewports in labeled demo mode.
- The supplied Supabase project URL and publishable key are configured locally in ignored `.env.local`.
- Supabase API and `public.public_cases` are reachable; the latest read-only query succeeded after schema setup.

## Required next step

The initial schema is now reachable. Do not rerun the fresh-project setup over the existing installation.

Configure Auth callback URLs, create a verified test account and promote the intended owner. The actual owner email is still needed. Hosted authentication/storage and multi-account workflows are not yet verified.

## Latest visual revision

- Missing-person-first presentation with black/graphite backgrounds, white type and restrained red accents.
- 14 preview missing-person records; homepage shows 12 case cards. Repeated fictional/demo badges were replaced by one clear data/preview notice.
- All seven supplied images are embedded as local reference assets; screenshots and illustrations are not presented as live maps, face matches or actual case evidence.
- Product galleries were restored at the user's latest request, alongside the missing-person-first caseboard. Lost/found item cards and photo categories remain available.
- Reports now default to all sections, grouped into Missing People, Lost Items and Found Items. Visible tabs preserve city/query filters; photo categories explicitly search items rather than defaulting to missing people. Homepage has separate lost/found sections and section jump links.
- Missing-person preview cards use a locally saved AI-generated portrait atlas. The atlas is restricted to records marked `is_demo`; real cases use approved uploads. Generation prompt and provenance are in `output/imagegen/PROMPT.md`.
- Public help, research, login, reporting, support, user and staff pages received the visual update.
- Ten page layouts and their photos were checked at desktop/mobile widths without horizontal overflow.

## Integrations pending configuration

Server-only credentials for invitations/moderated photos, Turnstile for account-free removal requests, optional update-email provider and a maintenance schedule. These are explicitly disabled or marked unavailable until configured. Detailed remaining scope is listed in README.md.

No deployment or real recovery claim has been made.

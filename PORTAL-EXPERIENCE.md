# FindBack portal experience

## Product direction

Two clear spaces keep reporting simple and staff work organized. There is no payment feature.

### User portal

1. `/user` requires login first and redirects signed-out visitors to a plain `/login` form.
2. After login, the default page contains the complaint form. Marketing photo stories, slogans and the main-website link are absent from the user shell.
3. User navigation contains New complaint, Help center and Case updates.
4. `/user/help` contains the service directory without the promotional banner or links to the main-site collection directory. Filters remain inside the user portal.
5. `/user/updates` shows only the user's own complaint progress, general notifications, and private recovery/handover instructions they are permitted to receive. Other people's case galleries are not added here.
6. Submission opens Case updates with a complaint-received acknowledgement. Users can message the team from their own case.

### Admin / staff portal

Keep missing-person, found-person, lost-item and found-item sections, search, centers, research and team management in the main workspace. `/admin/resolution` adds the requested “From a report to the next right steps” and “See the bigger picture” framing around database-backed stage totals and the recovery-review queue. No invented operational statistics are presented as real results.

Staff send private updates from a case workspace: progress, verification, verified item collection or safe reunion arrangements. Each update creates an in-app notification. External email remains dependent on the configured optional provider/worker; SMS is not claimed.

## Verification before recovery messages

- Ordinary users cannot publish team case updates.
- Item collection messages require an approved/completed ownership claim, including a reviewed linked found-item case where applicable. They do not automatically close the case.
- Missing/found-person reunion arrangements require recovery-review/resolved status plus an explicit safety/consent check. Do not disclose a safe adult's private location without permission; child cases require safeguarding review.
- An approved claimant can read item-collection instructions for that claim, not unrelated progress/reunion messages. Report ownership does not expose other people's tips.
- Retention cleanup removes these private messages after the established 90-day period when no hold exists.

## Database change

Migration `009_user_case_updates.sql` adds private progress/handover updates, controlled staff sending, notifications, audit events and retention cleanup. Apply it once to a project with 001–008. Fresh SETUP.sql includes it. Never rerun fresh setup on the existing database.

The local any-credentials preview remains isolated from real records. Real owner activation still requires matching the five founders to their actual registered accounts.

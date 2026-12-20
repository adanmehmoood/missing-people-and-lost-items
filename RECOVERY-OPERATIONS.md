# FindBack recovery operations

## Portal boundaries

`/user` is the separate complaint entrance. A verified ordinary account files missing-person/lost-item complaints or found-person/found-item reports, sees only its own cases, and messages the team privately. Account screens use a minimal complaint-portal shell. Public reports, research and staff queues are separate. `/dashboard` remains a compatible account URL. Staff access is invite-only; public registration cannot grant permissions.

## Establish real connections before offering collection

1. Select two or three pilot cities before expanding physical operations nationwide. The website can accept Pakistan-wide reports while accurately stating where collection is available.
2. Contact official police liaison desks, hospital patient facilitation, shelter referral offices and welfare management separately. A directory entry does not imply consent or a partner relationship. No outreach has been sent by this implementation.
3. Verify organizational identity and authority of the focal person. Agree contact channels, hours, escalation route, referral eligibility and minimum data sharing. Do not request unrestricted patient or shelter-resident lists.
4. For an item collection point, obtain written agreement covering permitted item categories, secure storage, receipts, damage/loss responsibilities, operating hours, safe owner verification, complaints, unclaimed-item handling and termination. These operational arrangements require local review before launch.
5. A verified admin records the agreement reference and activates a public collection point. Do not list a confidential shelter address as a public collection address. Pause centers immediately when capacity or permission ends.

## Item complaint → physical return

1. Verified user submits a lost report. Finder submits a found report. Team checks public/private details and approves eligible reports.
2. Newly published lost/found reports generate pending match suggestions for equal normalized city/category and dates within 30 days. Preview and real records are never matched. The algorithm is a heuristic and can miss true matches.
3. Admin checks a suggestion, then explicitly notifies the two users through their own private dashboards. Users are not automatically notified of unreviewed matches. Optional email still depends on the existing email worker/provider configuration.
4. If a center has agreed and can accept the item, coordinate the deposit before travel. An admin records the receipt only after physical acceptance; one intake per case. The active center must be in the same city as the found-item report. A database row does not move an item.
5. Use private claim evidence: a hidden feature, receipt, serial-number portion or distinctive contents. Never ask for passwords, device PINs or OTPs. Documents require separate handling and no public identity numbers/photos. Dangerous or suspicious objects require appropriate authorities, not ordinary item storage.
6. Team coordinates handover and receipt confirmation. Both finder and claimant confirm through the existing workflow; deposits and match suggestions do not close cases. Staff resolve disputed custody with the organization before confirming closure.
7. Resolved cases leave the public view. The retention scrub removes private deposit and match records after 90 days when no hold exists. The maintenance job must be scheduled before production.

## Missing-person complaint → verified outcome

1. Gather last-seen date/area, recent photo, age, clothing, identifying details and reporter relationship. Verify contact and separately review the report's credibility. Flag urgent circumstances and child reports for team review.
2. For immediate danger or medical need, direct the user to appropriate emergency services without waiting for a FindBack shift. FindBack review hours remain daily 6–10 p.m. PKT; no 24-hour response is promised.
3. Admin assigns a reviewer. Publish only approved minimum information; found-person reports stay private. Sharing uses the report link, not private evidence or exact sightings.
4. Reviewer checks privately submitted tips, logs contact attempts, and follows up with relevant police, hospital facilitation or welfare referral staff using verified official channels and appropriate permission. They may not be able to disclose personal records.
5. Track case progress and reviewed leads. There is no covert GPS/phone tracking, facial identification, CCTV access or automated access to hospital, police or shelter databases. A new lead is not a verified location or recovery.
6. Check recovery through the authorized workflow. An adult may confirm safety while keeping location private. Child/vulnerable-person cases require safeguarding and appropriate authority involvement; do not instruct strangers to confront, restrain or transport someone.
7. Reviewer records verification, authorized admin approves closure, public personal details disappear and private retention rules apply. Reopening, disputes and independent appeals remain available.

## Five-person team

Current decision: Adan, Saman, Rafia, Zarkish and Mairaj are all founding Owners, each with all-case and hiring permissions. The duties below describe a possible shift allocation. Case assignment gives one member follow-up responsibility. See FIVE-OWNER-SETUP.md for activation and migration 007.

- Lead admin: final assignments, external agreements, safety escalations, closure and staff invites.
- Two missing-person reviewers: reporter contact, tip review and authorized referral follow-up.
- Item reviewer: possible matches, proof and collection/handover coordination.
- Support/quality reviewer: user support, source checks, overdue follow-up and decision quality.

Train new hires before inviting them. Give moderators assigned-case access. Use an uninvolved admin for appeals. Review open cases each shift; follow up on unacknowledged referrals in the next session and escalate based on risk and capacity. Do not advertise a response deadline the team cannot meet.

## Official-source help directory

`src/lib/help-directory.ts` includes 35 source-linked contacts covering the four provinces, Islamabad, Gilgit-Baltistan and AJK, with national enquiry lines. It includes medical, rescue, police and shelter/welfare referral information; it is not a complete national facility register and does not assert shelter-phone coverage in every region. Web sources were checked on 19 December 2026; numbers are not telephone-verified. Unknown hours stay unknown. Each in-app card links to its source; national lines remain available in regional searches.

Main sources: [Punjab Rescue](https://www.rescue.gov.pk/), [Sindh Rescue](https://sers.gos.pk/), [KP Rescue](https://rescuekp.gov.pk/contact), [Balochistan MERC](https://beta.pphib.org/merc-1122/), [GB emergency directory](https://e-tourism.visitgilgitbaltistan.gov.pk/plan-trip/emergency), [AJK government contacts](https://ajk.gov.pk/helplines/), [PIMS](https://www.pims.gov.pk/department-pathology.php), [Punjab women’s helpline](https://wdd.punjab.gov.pk/helpline), [KP shelter directory](https://swkpk.gov.pk/darul-aman.php). Additional per-entry sources are stored with the entries.

## Existing-project database upgrade

Apply `005_coordination.sql` if not yet applied, then `006_collection_network.sql`. Do not rerun SETUP.sql in the existing database. Migration 006 creates centers, intake receipts, reviewed item matches, database permissions, audit events, dashboard notifications and retention cleanup. No centers or partnerships are seeded. Matching starts on newly published/updated item reports after migration; existing reports are not automatically backfilled.

The local preview still disables account writes. Owner account, server-only invitation credentials, email delivery, actual partner agreements and hosted multi-account testing remain prerequisites. Deployment is paused.

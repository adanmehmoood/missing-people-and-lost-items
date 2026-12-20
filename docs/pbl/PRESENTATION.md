# FindBack presentation outline

Open presentation.html in a browser. Use Previous/Next or arrow keys. Print/Save PDF creates a slide handout. The deck is HTML, not a PowerPoint file.

## Slide 1 FindBack

Missing people and lost items reporting and recovery coordination

Adan Mehmood F25605125 · Rafia F25605151 · Saman Abdul Manan F25605114 · Zarkish F25605101 · Muhammad Mairaj F25605158

Software Engineering · BSCS A

## Slide 2 Problem and scope

Scattered reports need consistent details, private evidence and follow-up.

People and items share intake, but require different verification and closure rules.

Pakistan-wide design; limited directory; no guaranteed recovery or emergency dispatch.

## Slide 3 Requirements

User: complaint choices, help and own private updates.

Team: assignment, evidence review, collection, verification, updates and controlled hiring.

Privacy: found persons stay private; ownership proof is hidden; a safe adult can withhold location.

## Slide 4 System architecture

Next.js frontend and server API routes communicate with Supabase Auth, PostgreSQL and private Storage.

Private records are protected by database policies, not just hidden links.

## Slide 5 Database and UML

Case connects reporter, assigned staff, private details, requests, messages and updates.

ERDs model keys; UML models actors, responsibilities, activities and lifecycle.

## Slide 6 User demonstration

Open local entry, then choose Missing person, Lost item, Person found or Found item.

Show hospital and shelter filters. Preview does not save live complaints.

## Slide 7 Review and resolution

Assign a responsible reviewer. Verify evidence before any recovery instructions.

Person: verified recovery and admin closure. Item: approved claim and both handover confirmations.

## Slide 8 Collection and hiring

Activate real centers only after agreement. Record physical receipt and ownership checks.

Define role, review skills, plan interview, select/train and issue a protected owner invitation.

The interview planner currently resets on refresh; preview centers are not real partners.

## Slide 9 Research and data quality

2022–2026 research supports structured records, human review, privacy and usability evaluation.

Pakistan 2025 ZARRA figures: 837 reported child cases, 630 missing, 207 abducted, 469 recovered.

Source: NCRC/UNICEF 2025 report published 2026. Not all missing people nationally; not FindBack recoveries.

## Slide 10 Verification evidence

23 database/logic tests passed; 48 browser checks passed; 8 real-session checks skipped.

Production compilation passed. Screenshots show actual local interface.

Hosted integration, load capacity, full accessibility and real provider delivery remain unverified.

## Slide 11 Source and execution

Public repository: github.com/adanmehmoood/missing-people-and-lost-items

npm ci → npm run demo → user and staff preview entrances.

Service deployment remains paused; a GitHub repository is not a running application.

## Slide 12 Conclusion and next steps

FindBack organizes reporting, verification and safe follow-up.

Next: hosted workflow checks, real founder accounts, provider setup, complete localization and organization agreements.

Questions and live demonstration

For speaker allocation, rehearsal and live navigation use RUNBOOK.md.

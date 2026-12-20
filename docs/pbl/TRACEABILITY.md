# FindBack requirements traceability

FR identifiers refer to SRS section 2.1. Grouping keeps related workflow evidence together; it does not claim all hosted features are operational.

| FR IDs | Requirement area | Implementation | Verification / limitation |
|---|---|---|---|
| 01–02 | Separate account entry and real authentication | src/app/login; src/app/staff/login; local-preview guards | Browser local-entry and legacy-local-login; real provider checks skipped |
| 03–07 | Complaint validation, pending reference and privacy | report-form; validation; migration 001 | TC-01, 03, 08; PBL form screenshot checks |
| 08–09 | Own-case and assigned-reviewer access | RLS policies and role helpers | TC-02, 03, 05, 06, 10 |
| 10–13 | Assignment, decision, corrections and withdrawal | admin queue; migrations 007/008 | TC-05, 16, 17 |
| 14–15 | Private conversations and files | case/request messages; guarded photo routes | TC-06, 17; actual hosted upload remains untested |
| 16–19 | Claim, possible match, intake and handover | migrations 001/006; item-matches module | TC-09, 15; matching logic tests |
| 20–23 | Closure and private/admin updates | migrations 001/009/010; admin-notifications | TC-07, 18, 19; hosted 009/010 pending |
| 24–26 | Help, sources, guidance and research | help-directory; research; recovery-network | Help/browser checks; research review; no five-year trend asserted |
| 27–28 | Controlled hiring and time planning | staff invitation/access APIs; hiring-plan | TC-16; admin-flow planner; provider invitation setup pending |
| 29–32 | Removal, appeals/reopening, retention, consent and audit | guarded workflows; retention scripts | TC-11, 12, 17; protected anonymous removal disabled without configuration |

NFR-01/08 load targets are not measured; NFR-10 full accessibility and NFR-11 detailed translation remain incomplete. Security/privacy/retention have local database assertions, not a hosted certification.

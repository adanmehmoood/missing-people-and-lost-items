# FindBack local execution and demonstration guide

## Prepare

Use a current Node runtime compatible with the installed Next.js package and install dependencies with `npm ci`. The existing project runs on Windows; browser test configuration currently points to installed Google Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Change that path for another machine before automated testing.

Use fictional fixtures only. Do not put real names, passwords, patient information, identity numbers or exact sensitive locations into a classroom demonstration or public repository. `.env.local` is ignored; copy variable names from `.env.example` and configure actual values privately when required.

## Start the demonstration

```powershell
npm ci
npm run demo
```

Open the localhost URL printed by the command. This mode loads built-in illustrative records and blocks live writes. It uses a separate `.next-preview` build directory. Close any other preview on the same port before starting it. The already configured working machine can use `npm run dev` for its normal runtime; localhost login pages still use the isolated preview entry.

| Purpose | Route |
|---|---|
| User entry | /login |
| User preview and complaint form | /user/preview |
| Staff entry | /staff/login |
| Admin visual overview | /admin/preview/home |
| Review examples | /admin/preview |
| Collection network | /admin/preview/collections |
| Hiring requirements / time planning | /admin/preview/team |
| Recovery steps | /admin/preview/how-we-solve |
| Help directory | /help |
| Research library | /research |

## Eight-minute live demonstration

1. **0:00–0:45 — Adan:** state the problem and scope. Explain reporting/coordination versus guaranteed recovery.
2. **0:45–1:45 — Rafia:** open `/login`, enter an email-shaped fictional value and non-empty preview password, then show four complaint categories. Switch to Lost item and show that fields change. Explain why preview submit is disabled.
3. **1:45–2:30 — Rafia:** open Hospital and Shelter help; show source links, category result headings and availability limitations.
4. **2:30–3:30 — Saman:** show architecture and core ERD. Explain frontend → route validation → authenticated database/RLS.
5. **3:30–5:00 — Zarkish:** open staff entry and admin overview. Go to Review desk, open an example, choose a reviewer and recovery-review status. Explain that preview changes reset. Show the person/item activity branches and real closure rules.
6. **5:00–6:00 — Zarkish:** open Collection network. Explain agreement, same-city receipt, ownership proof and both confirmations. Do not pretend a center is a real partner.
7. **6:00–6:45 — Adan:** show hiring requirements and choose interview date/time in PKT. Explain this is only a temporary planner and real access requires owner invitation.
8. **6:45–8:00 — Muhammad Mairaj:** show test results, public repository and known limitations. Mention hosted migration/account/provider checks remain pending; finish with one realistic future improvement.

Suggested speaking allocations are not claims about actual contribution history. Adjust them with the team before presenting.

## Verification commands

```powershell
npm test
npm run typecheck
npm run test:browser
npm run build
```

Browser tests launch a separate port 3100 preview unless FINDBACK_TEST_URL is explicitly set. The JSON evidence was recorded for this package; a future rerun may have a different timestamp. Local database tests use simulated auth/storage schemas and do not create hosted users.

## Real service setup remains separate

- Confirm hosted migrations 009/010 once after the existing 001–008. Never rerun fresh SETUP.sql over the current project.
- Supply the five real application account emails and perform protected founder mapping. GitHub emails/invitations do not create application roles.
- Configure optional server-only staff invitation/photo credentials, CAPTCHA/removal protection, email provider, maintenance scheduling, backups and monitoring.
- Test real reporter, unrelated user, assigned moderator and owner sessions against the hosted database before public launch.
- Obtain real organization agreements and verify telephone/hours/coverage before accepting physical custody or promising referrals.

## Troubleshooting

**Connection refused:** start the server and use its printed port. A GitHub repository URL is source code, not a running website.

**Port already in use:** close the earlier server or use `npm run demo -- --port 3101`. Do not kill unrelated processes.

**Any-email sign-in expected:** use the localhost preview routes. Production private data does not accept arbitrary credentials.

**No new admin notification in preview:** expected; preview does not create a live complaint. The real workflow requires authenticated submission, active staff roles and migration 010.

**No collection partner:** expected until an agreement is recorded. Do not populate a fake partner just to fill the screen.

**Draw.io file:** use the public URL links in the design/diagram index, or download the .drawio file and use File → Open From → Device.

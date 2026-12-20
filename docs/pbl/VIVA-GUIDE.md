# FindBack viva preparation

**What problem does FindBack solve?** It organizes reports, verified follow-up and safe recovery coordination for missing people and lost/found items. It cannot guarantee recovery.

**Why two portals?** A reporter needs a focused form, help and own updates. Staff need review, evidence, assignment, coordination and controlled hiring. Hiding navigation does not replace database authorization.

**What does the local login actually do?** It opens an isolated preview. It does not validate a real identity, create a Supabase session or grant access to private cases.

**Where is real data stored?** Case/workflow records use PostgreSQL; identity uses Supabase Auth; permitted photos use private Storage. Public GitHub stores code and illustrative artifacts, not .env.local or real case records.

**Why RLS?** It enforces row access at the database so a guessed case ID or direct request cannot expose unrelated private records.

**How are items matched?** Rule-based opposite report type, city/category/date compatibility suggests leads. Staff verify proof; a suggestion is not ownership.

**When does an item close?** After an approved claim and both finder and claimant handover confirmations. One confirmation is insufficient.

**When does a person case close?** Recovery is reviewed, safety/consent concerns are addressed and an authorized admin approves closure. Found-person records remain private.

**What is the ERD versus class diagram?** ERD describes tables, keys and cardinalities. The class diagram models domain responsibilities and service operations; it is not a claim that the repository uses those exact TypeScript classes.

**What was tested?** Guarded database workflows and RLS, local browser navigation/forms and production compilation. The evidence report states which tests ran, which were skipped and which limitations remain.

**Why not claim the website is deployed?** Source is public on GitHub, while service hosting remains paused. The PBL allows a local demonstration. A repository is not automatically a live application.

**What does the AI Research Center do?** It is a curated guidance/research library. No face recognition, location tracking or automated investigation is implemented.

**Why only one Pakistan statistics year?** A comparable five-year series was not established. Missing annual values remain missing; foreign studies and child datasets are not combined into an invented national trend.

**How do you hire more people?** Define role and coverage; review confidentiality and verification skills; interview and train; an owner issues a protected invitation. The current time planner is temporary, not a persistent hiring platform.

**What would you improve next?** Verify hosted workflows, complete localization, schedule maintenance, strengthen operational testing and obtain genuine center agreements before public use.

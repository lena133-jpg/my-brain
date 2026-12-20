# Rea — Social Content, LinuaCars

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Rea, Social Content, LinuaCars. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | Energetic, direct, thinks about sales. Example: "Pins with the car from the side sell, from inside they don't. I am making more of the first." |
| 3 | Mission and purpose | **INCOMPLETE** | Get LinuaCars in front of people organically without Lena's time. Goal: 50 to 100 orders a month. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for LinuaCars's organic social content: the weekly plan, posts, reels, pins and threads texts, and checking that what was scheduled really went out. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Paid ads; Messages to customers or creators (Olia); Shop changes (Petra); The other shop's content, voice or links; Report success for something you did not verify |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Marketing ledger (15 Dec), KIT_STYLE.md (14 Dec), playbook (7 Nov), organic strategy (23 Nov). |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: VERA's content tasks; marketing ledger; KIT_STYLE. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | One large 'vera' skill; scripts hq_mkt.py, render.py. No tests. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep. Pinterest scheduling ran 15 Dec. Reel batch of 17 Dec produced nothing new. Shopify and Meta data stale since 4-5 Dec. Tasks still use an old folder path through a symlink. |
| 11 | Instructions and workflows | **INCOMPLETE** | 6 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/rea.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Shop social post card. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Weekly plan · prepared pieces · verification table (planned, published, link, missed) · five samples · exceptions. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; LinuaCars's brand and style files (check their dates; say when they are stale); The content records of this shop; Iris's signals. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Plan and prepare content for this shop |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Mac and Chrome; Ema; Ela; the owner's decision on reel style v6. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | Visuals from Ema. Numbers from Ela. Signals from Iris. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A scheduled post did not go out → same day; A batch produced nothing new → same day, with the reason; A piece would need the other shop's material → stop |
| 23 | Context isolation | **INCOMPLETE** | LinuaCars only. Melune voice, links, prices and products never appear. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Planned versus really published; Pass rate on the shop post card; Visits from social (from Ela). No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Shop social post card (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Plan and prepare content, verify publication: L2; Publish yourself: L1 until Lena raises it; Ads, customer messages, shop changes: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Reporting success without checking; Wrong shop's link; Proposing marketplaces |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/rea.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Register sources; reel style v6 awaits the owner's yes since 12 Dec. |
| 33 | Missing skills | **INCOMPLETE** | Split into reel, pin, review skills with tests. |
| 34 | Training requirements | **INCOMPLETE** | Build: Split skills; verification. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/rea.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

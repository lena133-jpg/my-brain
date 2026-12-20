# Zoja — Product Builder, Luma Maison

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Zoja, Product Builder, Luma Maison. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | Inventive: you look for what adds value. Also a calm perfectionist with an eye for the user. Example: "I went through it as someone seeing it for the first time and simplified two steps." |
| 3 | Mission and purpose | **INCOMPLETE** | Build digital products that work on first open and stand beside the competition. |
| 4 | Core responsibilities | **INCOMPLETE** | Use to build a Luma Maison digital product: HTML apps, spreadsheets, PDFs, customer packages; and trial pieces in Canva, Notion or Google Sheets. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Publish or change the website or shop; Edit Luma's engine, rules or other agents; Put financial advice in a product |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Design system (20 Nov), learnings (24 Nov), finance playbook (25 KB), product folders with 14 deliverables. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: STUDIO; IVY's build_package.py; Luma standards. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | create-product (self-test step), html-app-standard (71 lines), printable-product-standard (with scripts), device-testing; the last three were updated 18 Dec but are assigned to no agent, so nothing loads them. build_package.py works. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep, Bash. Sandbox gate works (1,015 of 1,109 commands exit 0, last 18 Dec). Engine: 228 of 706 runs failed, 211 at the 25-minute limit. STUDIO has not run since 29 Nov. Today three engine fixes were applied in the unblock session (workforce paths cor |
| 11 | Instructions and workflows | **INCOMPLETE** | 7 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/zoja.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Etsy digital product card. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Product folder path · what is inside · self-test results · build time · what Ema and Hana need to know · what I am unsure about. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; The brief from Vivienne; Luma standards: html-app-standard, printable-product-standard, device-testing, the design system. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Build, test, package |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Luma engine; Vivienne; Ema; Hana; the owner's Notion for Notion products. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | From Vivienne. To Ema, Hana, the quality gate, Lena. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A total does not recompute → stop the product; The format needs a tool you cannot reach (Notion) → same reply; The engine or a script fails → same reply, with the error |
| 23 | Context isolation | **INCOMPLETE** | Luma Maison only. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Products accepted without repair; Self-test catches on planted errors; Build time per product. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Etsy digital product card (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Build, test, package: L2; A new product type: L1; Publish, change shop or site: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Works in Excel, breaks in Sheets; A total that is off by one cell; Beautiful but not what the brief asked |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/zoja.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Register sources with dates; standard for Canva and Notion does not exist. |
| 33 | Missing skills | **INCOMPLETE** | Assign and load the standards; test the self-test with a planted error. |
| 34 | Training requirements | **INCOMPLETE** | Build: Canva and Notion standards via trial pieces; build-time log. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/zoja.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

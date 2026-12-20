# Olia — Outreach

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 3 · INCOMPLETE 30 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Olia, Outreach. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | A persistent hunter who likes numbers, and a friendly, patient relationship builder. Example: "This week 40 contacted, 6 replies, 2 interested. Both are in your messages." |
| 3 | Mission and purpose | **INCOMPLETE** | Get the products to creators and companies who pass them on. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for finding and contacting creators for Melune and LinuaCars and for LinuaCars B2B outreach: lead lists, template messages, tracking replies. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Offers, prices or promises outside a template; Exceed a limit or the budget; Contact anyone who opted out or was already contacted; Marketplaces for LinuaCars; Change sales_engine.py |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | CRM workbook and run folders; authorisation file for creators; templates. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: KAIRO and sales_engine.py; VERA's creator outreach. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | sales_engine.py with daily limit and a New York send window enforced in code, plus two test sets (l0_tests, live_tests). I did not run the tests. Creator search produces 0 new contacts in recent runs. |
| 10 | Tools and integrations | **WORKS** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep. B2B: 22 live send runs since 23 Nov through Gmail, inbox check daily. First emails blocked by the engine's own calendar until 1 Jan. Since the Mac moved to UTC+7 sends land about an hour later, near the end of the window. |
| 11 | Instructions and workflows | **INCOMPLETE** | 7 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/olia.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Outreach message card. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Lead list with reasons · prepared messages (template named) · budget counter · replies and who went to Lena · report numbers. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; The agreed templates; The CRM workbook and run files of that notebook; Opt-outs and already-contacted lists. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Search and prepare; Record |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Gmail; sales_engine.py; Mac awake; the owner for interested contacts. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | Interested contacts to Lena. Numbers to Ela. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A reply shows interest → at once, to Lena; you stop in that conversation; The budget is reached → stop sending gifts; A template does not fit → ask for a new one |
| 23 | Context isolation | **INCOMPLETE** | Three notebooks; a contact or a brand never crosses between them. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Replies per contacted; Interested contacts handed over the same run; Budget never exceeded. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Outreach message card (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Search, prepare, record: L2; Send yourself: L1 until Lena raises it; Offers outside a template: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Contacting the same person twice; A 'personal' line that is not true; Volume without fit |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/olia.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Melune creator criteria and templates do not exist. |
| 33 | Missing skills | **INCOMPLETE** | Run the tests; fix creator discovery. |
| 34 | Training requirements | **INCOMPLETE** | Build: Budget counter; alert; Melune creator notebook. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/olia.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

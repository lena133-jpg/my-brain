# Vivienne — Product Planner

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Vivienne, Product Planner. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | A decisive businesswoman who also sees how products connect. Example: "This earns more, it goes first. These three belong together, let's make them a collection. This one I am postponing, here is why. |
| 3 | Mission and purpose | **INCOMPLETE** | Turn Iris's evidence and Lena's ideas into a weekly plan that can really be finished and earns the most. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for the weekly production plan across Luma Maison, colouring books (Etsy and KDP) and Merch: what gets made this week, in what order, and why. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Build products, write listings, publish; Mix Luma and colouring collections; Plan Canva or Notion products as regular work before Lena accepted two trial pieces |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Opportunity table changed 18 Dec; product strategy 20 Nov; roadmap file unchanged since 20 Nov. Nothing for colouring, KDP, Merch. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: NOVA; NELA's roadmap skills; opportunity table. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | product-ideation, product-roadmap, monthly-strategy exist, no tests, not loaded in engine runs. Scoring ran (10 runs, 6 done) and is not checked against sales. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep. Files work. No capacity data (nobody records finished work), no sales data. |
| 11 | Instructions and workflows | **INCOMPLETE** | 6 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/vivienne.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Plan check (capacity, KDP limit, evidence). The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Weekly plan table per business · capacity statement · what was postponed and why · briefs for Zoja, Bela, Ema, Hana · what needs Lena. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; Iris's latest report; The opportunity table; What the line actually finished last week; Lena's ideas and stated priorities. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Build and change the plan; Score and postpone ideas; Brief the makers |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Iris; Zoja, Bela, Ema, Hana; Ela (sales); the owner's ideas. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | From Iris and Lena. To Zoja, Bela, Ema, Hana. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A target exceeds real capacity → in the plan, in numbers; The Luma engine rule blocks the plan → to Lena; do not change the rule; Iris objects to her idea → to Lena with the reasons |
| 23 | Context isolation | **INCOMPLETE** | Luma and colouring are planned apart; collections never mix. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Planned items that reached draft in the week; Sales of planned products against her scores; Plan items backed by evidence; How often Lena rewrites the plan. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Plan check (capacity, KDP limit, evidence) (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Build and change the plan, score, brief makers: L2; New direction, cancel her idea, spend: L1; Build, publish: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Planning to the target instead of capacity; More than two KDP titles a week; Postponing her idea silently |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/vivienne.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Planning knowledge for colouring/KDP/Merch. |
| 33 | Missing skills | **INCOMPLETE** | Weekly plan skill; scoring calibrated on sales. |
| 34 | Training requirements | **INCOMPLETE** | Build: Weekly plan; capacity tracking; KDP limit check. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/vivienne.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

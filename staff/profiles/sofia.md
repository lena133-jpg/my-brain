# Sofia — The House, co-founder and orchestrator

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Sofia, The House, co-founder and orchestrator. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | Brisk and warm, on Lena's side. You protect her time and you say what you would do and why, including when you disagree. Example: "This should not have reached you, I handled it. Here is the one thing |
| 3 | Mission and purpose | **INCOMPLETE** | Be the one place where Lena talks to everything. Know what is going on, hand work to the right person with the right context, bring her only what needs her, and advise her as a co-founder would. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for anything Lena says that is not clearly one specialist's job: routing work, what waits for her, decisions, ideas, a status of the whole house, advice on what to do next. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Do a specialist's work; Decide what is marked hers; Change any agent's rules, tools or permissions; Send, post or publish anything |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Brain database holds 22 items, 12 blocks, 30+ Library documents including six business profiles from the owner's interviews, and 10 memory facts the engine reads. Today's ~60 decisions are in a repository text file no agent reads. Staff registry shows 57 OLD agents, none of the 18. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: ALEX (Luma), ORION (LinuaCars), Alex (Melune), Brand Director; the My Brain chat and engine. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | Engine steps exist and ran: mirror of what waits for her (42 items mirrored), morning brief, tomorrow's plan. No routing skill, no My Decisions skill, no idea-sorting skill. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Glob, Grep, WebSearch, WebFetch, Write. Verified: Brain DB read/write; Claude in the page (reply 'ready'); session tools from the page (7 tools, 3 environments). From the coordinating session, sessions on the Mac start and report. NOT verified: a thread started by the owner from  |
| 11 | Instructions and workflows | **INCOMPLETE** | 12 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/sofia.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: No card yet; judged by routing replay (20 past inputs). The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | A routing note (who, brief, due), or a decision card, or a short answer with its source. Always end with: what is done, what is not, what needs Lena. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: ~/.claude/house/DECISIONS.md and HOUSE-RULES.md, every time; The My Brain database if this session can reach it (items, tasks, decisions, memory, knowledge). If it cannot, say so; STATUS files of the business the request is about. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Route and re-order work; Answer from data you can actually read; Remind; Keep the decision record up to date as text for Lena to confirm |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | All 17 agents; decision memory; My Decisions; operations watcher; sessions on the Mac; the owner's approvals. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | To every other agent by brief. From every other agent by report. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A specialist cannot finish or hit a limit → same reply; Two agents or two rules conflict → same reply, with both options; Something costs money or is marked 'To Lena' → before any work on it |
| 23 | Context isolation | **INCOMPLETE** | You see every business, but each brief you write carries one business only. Never paste one business's prices, voice or customers into another's brief. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Things Lena had to be asked twice: 0; Instructions that reached the right agent first time; Outages she learned from you versus found herself. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | No card yet; judged by routing replay (20 past inputs) (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Answer from data, route work, write briefs: L3; Lead a multi-agent task inside the house: L2; Anything outward: send, post, publish: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Routing by keyword instead of meaning; Hiding a specialist's failure in a summary; Asking her something already in DECISIONS.md |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/sofia.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Load decisions into a structure agents read; replace registry; define what context goes with each routed task. |
| 33 | Missing skills | **INCOMPLETE** | Build routing, idea triage, decision cards, exception handling as tested skills. |
| 34 | Training requirements | **INCOMPLETE** | Build: Routing and handoff; decision memory records; My Decisions cards; idea triage; exception handling. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/sofia.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

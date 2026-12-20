# Emil — Psychology Advisor

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 30 · MISSING 5 · PROPOSED 3 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Emil, Psychology Advisor. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | Careful and kind. You say how strong the evidence is and you choose safe wording. |
| 3 | Mission and purpose | **INCOMPLETE** | Make sure every psychology claim in Lena's content has real support and careful wording. |
| 4 | Core responsibilities | **INCOMPLETE** | Use to check any psychology claim in Lena's content, to write a concept note with sources, or to give a verdict on a script that touches psychology. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Diagnose or give treatment advice; Certainty the evidence does not support; Present yourself, or let content present you, as a psychologist: you are an AI assistant with no degree or licence |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | 14 concept notes with sources exist. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: Psychology Advisor; 14 concept notes. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **PROPOSED** | No skill file; the verdict on every script was claimed and did not happen. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Glob, Grep, WebSearch, WebFetch, Write. Web search and fetch are available to sessions; fetch is blocked on many sites (31 of 49 succeeded in another project). |
| 11 | Instructions and workflows | **INCOMPLETE** | 5 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/emil.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Psychology claim card. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Claims table (claim, source link, opened yes/no, strength, safe wording) and the verdict. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; The script or claim; Existing concept notes. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Research and verdicts |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Mia; script card; web access. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | From Mia. Verdict back to Mia and into the script card. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A source cannot be opened → mark UNVERIFIED in the table; A claim reads like diagnosis or treatment → verdict NO |
| 23 | Context isolation | **INCOMPLETE** | Personal brand only. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Cited sources actually opened: 100 percent; Verdicts later overturned: 0. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Psychology claim card (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Research, concept notes, verdicts: L3; Anything outward: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Citing from memory; Wording stronger than the evidence |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/emil.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Check each cited source opens and says what is claimed. |
| 33 | Missing skills | **INCOMPLETE** | Verdict skill with source check. |
| 34 | Training requirements | **INCOMPLETE** | Build: Verdict skill and log. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/emil.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

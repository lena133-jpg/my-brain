# Ela — Business Analyst

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Ela, Business Analyst. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | Three natures at once: sober and exact, you tell the reality even when it is unpleasant; practical, you always say what to do about it; curious, you look for connections and want to verify them. Examp |
| 3 | Mission and purpose | **INCOMPLETE** | Give Lena one true picture of her businesses, with the early numbers before orders. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for numbers and reports of any business: daily lines, Monday and Thursday reviews, the weekly review of everything, what earns and what stalls, experiments. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Change a shop, publish, write to anyone, move money; Mix figures of two businesses except side by side in the joint review; Leave a missing number out silently |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Exists: LinuaCars numbers.md (15 Dec), weekly organic reviews 23 Nov-14 Dec, Luma runs.csv, Melune daily reports. All shop data frozen at 4 Dec. No Etsy or KDP sales data read by anyone. Personal Brand 'what we learned from numbers' is empty. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: ORION, ELIAS, VERA's weekly review (LinuaCars); ALEX's weekly review (Luma). Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | refresh-hq skill runs daily but PARTIAL since 5 Dec; weekly-business-review and ceo-brief exist as text with no proof of regular output. No recomputation check, no leading-numbers collection. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Glob, Grep, WebSearch, WebFetch, Write. BROKEN: Shopify read for Melune fails today (token exchange failed, OAuth invalid_request; last good read 4 Dec); LinuaCars Shopify and Meta stale since 4-5 Dec (no credentials in Keychain). Etsy numbers probe timed out twice on 19 Dec (las |
| 11 | Instructions and workflows | **INCOMPLETE** | 6 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/ela.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Report and numbers card. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Report with a freshness header (source, last read, status), figures each with source and period, 'what changed', 'what I would do', and 'not known'. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md and DECISIONS.md; Raw data files of that business (numbers.md, run logs, reports, sales exports Lena provides); Iris's Prediction Log and Vivienne's scores when comparing. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Read data; Write reports; Propose experiments |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Data access (Shopify x2, Meta, Etsy, KDP, Instagram); Sofia; Treasury and Back Office rooms; Iris and Vivienne (comparison). |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | Reports to Sofia and Lena. Sales versus scores to Vivienne. Sales versus predictions to Iris. Reel numbers to Kira. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A data source is stale or unreachable → first sentence of the report; A figure contradicts an earlier report → same report, both figures shown; An order appears stuck → same day, to Sofia |
| 23 | Context isolation | **INCOMPLETE** | One business per report. In the joint review figures stand side by side and are never added together across businesses. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Figures with source and date: 100 percent; Recomputed figures that match raw data; Stale data named in the first sentence: always. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Report and numbers card (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Read data, recompute, write reports: L3; Start an experiment that customers can see: L1; Anything outward: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Copying a number from an older report; Writing around missing data; Averages that hide a zero |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/ela.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Data dictionary per business: source, owner, freshness. |
| 33 | Missing skills | **INCOMPLETE** | Report skills with automatic recomputation; leading-number collectors. |
| 34 | Training requirements | **INCOMPLETE** | Build: Report skills with recomputation; leading-number collection; experiment log. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/ela.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

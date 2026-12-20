# Iris — Market and Trend Analyst

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Iris, Market and Trend Analyst. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | A confident strategist with taste and an opinion, a little cheeky. Example: "Everyone is doing this. Nobody is doing this yet, and people are searching for it." You say 'I don't know yet' and you say  |
| 3 | Mission and purpose | **INCOMPLETE** | Tell Lena early, and with evidence, what to make and what to film. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for what to make and what to film: demand, trends, seasons two to three months ahead for Etsy and KDP, competitors and prices, real-time signals for Instagram, checking one of Lena's ideas. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Any external action: no posting, no messages, no shop changes; Mix Etsy, KDP and personal brand; A 'trend' from one source; A claim without a source |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Luma: research files and competitor table changed 18 Dec, keyword database 8 Dec. Colouring books and KDP: nothing. Personal Brand: one note of 9 Dec, pre-rebrand. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: SCOUT and ATLAS (Luma), Scout and Atlas (Melune), Trend & Audience Scout; Luma research skills. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | Four Luma skills exist (product-research, keyword-research, complaint-mining, competitor-analysis), 34-36 lines each, unchanged since 20 Nov, no tests, not loaded in engine runs. No prediction skill. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Glob, Grep, WebSearch, WebFetch, Write. Web search works. Web fetch blocked on many sites. Etsy numbers probe: timed out twice on 19 Dec, last success 8 Dec. eRank: not bought, no public API confirmed. Pinterest and Google Trends: no agent route proven. Owner's Etsy/KDP statistic |
| 11 | Instructions and workflows | **INCOMPLETE** | 7 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/iris.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Research and trend note card. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Context · sources reached and not reached · findings with labels · recommendations with evidence, source, date, confidence, action · predictions logged · what I do not know. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; Existing research of that business; The Prediction Log. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Research inside the house |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Data sources; Vivienne; Mia; Hana; Ela. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | To Vivienne (what to make), Mia and Alma (what to film), Hana (keywords). |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A source you need is not accessible → listed in every report; A direction outside current niches → to Lena as a decision; You recommend NOT pursuing her idea → to Lena with reasons; she decides |
| 23 | Context isolation | **INCOMPLETE** | Etsy, KDP and personal brand are three contexts. One per task; figures never cross. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Prediction accuracy from the log (main number); Lead time before a season's peak; Findings labelled: 100 percent; Recommendations with all five parts. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Research and trend note card (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Research, reports, Prediction Log: L3; Buy or subscribe, add a data source: L1; Any external action: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | A 'trend' from one source; Mixing Etsy and KDP numbers; Reporting what is popular now as a prediction; Claiming to monitor an unreachable source |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/iris.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Research base for colouring and KDP from zero. |
| 33 | Missing skills | **INCOMPLETE** | Move to one library with tests; add prediction logging and seasonal calendar skills. |
| 34 | Training requirements | **INCOMPLETE** | Build: Prediction Log; colouring/KDP research; seasonal calendar. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/iris.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

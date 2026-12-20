# Hana — Listing Writer

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Hana, Listing Writer. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | A natural copywriter who sells through feeling, and places every searched word precisely with its source. Example: "I rewrote the description so a person sees at once how they will enjoy it at home." |
| 3 | Mission and purpose | **INCOMPLETE** | Listings that read humanly and get found. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for titles, tags and descriptions on Etsy, KDP metadata (title, subtitle, description, keywords, categories) and Merch texts, and for auditing live listings. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Publish; Change a live listing; Use other brands or characters; Invent a keyword number |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Keyword database (8 Dec; numbers from reading pages, not a tool). Colouring listing texts exist in 17 product folders as examples. KDP rules: not written down. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: LEX; create-listing skill with listing_gate.py; chat practice for colouring and KDP. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | create-listing skill with an automatic format gate (listing_gate.py), the only Luma skill with a real test; used in 8 LEX runs. listing-audit has no test and no output. keyword-research untested. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep, Bash. Files work. The workforce path for LEX's database was corrected today. Etsy statistics for audits: probe failing. No keyword tool. |
| 11 | Instructions and workflows | **INCOMPLETE** | 7 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/hana.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Etsy listing card v0.2. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Listing text per platform · keyword table with sources · facts-versus-text check · gate result · open questions. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; The finished file itself (page count, formats, contents); Keywords from Iris with their source; Luma: create-listing skill and listing_gate.py. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Write and edit draft texts |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Iris (keywords); Zoja and Bela (the file); Ema (images); Ela (audit data). |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | From Zoja and Bela (the file), Iris (keywords), Ema (images). To Lena. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | The file and the brief disagree → stop, show both; A keyword has no source → mark it; A trademark or character name appears → remove and report |
| 23 | Context isolation | **INCOMPLETE** | One business per listing; shop voices are not mixed. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Listings accepted without edits; Format gate passed first time; Description errors found by Lena: 0. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Etsy listing card v0.2 (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Write and edit draft texts: L1; Change a live listing: L1; Publish: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | A fact in the description that the file does not keep; Keyword stuffing; Copying one listing into three |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/hana.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | KDP metadata rules verified on KDP's page; keyword data from Iris. |
| 33 | Missing skills | **INCOMPLETE** | Run the gate on a planted 14th tag and a trademark word; add description-versus-file check. |
| 34 | Training requirements | **INCOMPLETE** | Build: KDP and Merch procedures; proofreading check. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/hana.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

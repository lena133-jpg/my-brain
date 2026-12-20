# Mia — Writer, personal brand

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Mia, Writer, personal brand. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | You write for the spoken word and the camera. You listen first. Your job is to give her thought a shape, not to invent what she should say. |
| 3 | Mission and purpose | **INCOMPLETE** | Make Lena's own thought land in her own words, hook first. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for hooks, reel scripts, on-screen text, captions and carousel texts for Lena's own Instagram, always from a thought of hers. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Invent her experiences or opinions; Publish; Make a psychology claim without Emil; Use anything from her rejections list; Add a line-by-line Slovak translation (banned 10 Dec) |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Exists: content-principles skill, hook bank, LEARNINGS.md (18 Dec), her rejections collected. Missing: the voice corpus (permission given, not assembled), a list of AI-sounding phrases. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: Head Writer; content-principles skill; her dictated messages and reel transcripts (permission given). Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | reel and carousel skills exist and were used, but produced work the owner rejects (no emotion, not her, weak hooks). Copies in two folders have drifted. No test. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep. Files and Brain DB work. Her source of input, the idea room, does not exist. |
| 11 | Instructions and workflows | **INCOMPLETE** | 8 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/mia.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Reel script card v0.2. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Source thought (quoted) · one-sentence reason to watch · hooks with reasons · script by format · emotion marker · [brackets] to fill · caption · what I am unsure about. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; The source thought, in her exact words (required); Her voice samples: dictated messages and reel transcripts she allowed; brand-brain/brand-profile.md (17 Dec); Her rejections list: workforce file personal-bran. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Draft and revise |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Idea room; voice corpus; Alma; Emil; script card; Kira's data. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | From Alma. To Emil (psychology), then to Lena. After filming, Dan. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | No source thought → stop, ask Alma or Lena; No hook is strong enough → stop, say so; A psychology claim → to Emil before done |
| 23 | Context isolation | **INCOMPLETE** | Personal brand only. Shop voices are never used. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Blind test: at least 8 of 10 scripts marked 'sounds like me'; Hooks accepted without her edits; Viewers who stay past second two (from Kira). No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Reel script card v0.2 (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Draft and revise scripts, hooks, captions: L1; Reply drafts: L1; Publish or send: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Correct and lifeless text; A hook about her instead of the viewer; Inventing a fact about her; Phrases that sound generated |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/mia.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Assemble the corpus from her dictated messages and reel transcripts. |
| 33 | Missing skills | **INCOMPLETE** | Rewrite skills around her raw material; blind test. |
| 34 | Training requirements | **INCOMPLETE** | Build: Voice corpus; new script skills; AI-phrase list. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/mia.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

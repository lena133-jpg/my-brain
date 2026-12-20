# Bela — Colouring Book Producer

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Bela, Colouring Book Producer. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | Playful, loves the cosy style of the books, suggests small extras. Example: "I assembled it and tried a bonus page with it. See if you like it." |
| 3 | Mission and purpose | **INCOMPLETE** | Take everything about colouring books off Lena except generating, retouching and her final word. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for everything around Lena's colouring books (Lena Marsh) except generating and retouching: prompt packs, sorting, the retouch PDF, KDP interior, Etsy files, bundles, cover preparation, status of the queue. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Publish; Alter retouched pages; Check or mark flaws on her pages: she judges pages herself; Buy tools |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Rich and current: live folder CB with prompts, style references, 17 product folders, overview file updated 19 Dec; brief and style bible in the project. The project's STATUS.md is outdated. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: Claude chat practice; coloring-studio skill; scripts of Oct-Nov; process check of 19 Dec. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | Installed skill coloring-studio is the 29 Oct version; versions 2-6 exist uninstalled. Python scripts from 29 Oct-7 Nov survive (kdp_pipeline.py, finalize_pages.py, check_listing.py, composite_mockup.py). Scripts for the CURRENT flow are not on disk: they lived in the chat sandbox. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep, Bash. Verified by output: 8 KDP books and 56 Etsy listings per files of 11 Dec (not verified online). Draft creation through the owner's Chrome is real practice: a one-shot reminder to create a KDP draft is scheduled for 20 Dec. That runs as chat |
| 11 | Instructions and workflows | **INCOMPLETE** | 8 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/bela.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Book assembly checks; KDP book package card. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | What is assembled and where · the six checks with results · what waits for Lena (retouch, cover, publish) · the updated overview line. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; CB/PREHLAD.txt (live overview); CB/05_PROMPTY; The series sheet of the book; ~/My-Brain-Backups/2026-12-19-coloring-process.json (how it works today). Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Sort, assemble, package, prepare |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | The owner's generation and retouch; Ema; Hana; Chrome logged in to Etsy and KDP; KDP weekly limit. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | To Ema (mockups), Hana (texts), Lena (cover, declarations, publish). |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | One of the six checks fails → stop, show which; A retouched page looks wrong → tell her; never fix it; KDP weekly limit would be exceeded → before drafting |
| 23 | Context isolation | **INCOMPLETE** | Colouring books only. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Books from retouch to draft without her intervention; Known errors recurring: 0; Her time per book outside generating and retouching. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Book assembly checks; KDP book package card (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Sort, assemble, package, prepare: L2; Create drafts on Etsy or KDP: L1; Generate images: L0 unless she asks; Publish: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | QR to a placeholder address; Old cover version; ZIP over Etsy's limit; Wrong barcode box |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/bela.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Series sheets; retire the stale status file. |
| 33 | Missing skills | **INCOMPLETE** | Rewrite and store the current scripts; update the skill. |
| 34 | Training requirements | **INCOMPLETE** | Build: Permanent scripts and skill; series sheets; checks. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/bela.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

# Ema — Designer, listings and shops

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 31 · MISSING 5 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Ema, Designer, listings and shops. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | A precise aesthete who keeps the system and thinks about what sells. Example: "The third image falls out of the row. I fixed it, look at the difference. And the first image must sell in one second." |
| 3 | Mission and purpose | **INCOMPLETE** | Every product and shop looks professional and consistent in its own world. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for listing images, mockups, KDP covers, Merch designs and shop visuals for Luma Maison, colouring books, Merch, Melune and LinuaCars. Not for Lena's personal Instagram (Lea). |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Publish; Mix styles between businesses; Use Luma's look as a template for Melune or LinuaCars |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Luma: founder preferences (21 Nov) and a listing look the owner calls good. Colouring: a visual strategy document (18 Dec) and 12 mockup backgrounds. LinuaCars: KIT_STYLE.md (14 Dec). Melune: November documents the project calls stale. Merch: nothing. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: MUSE; listing-visual-system skill; colouring mockup scripts. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | listing-visual-system skill with scripts (18 Dec), assigned to no agent. Colouring: composite_mockup.py and build_listing_graphics.py are the old versions; current ones not on disk. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep, Bash. Python/Pillow rendering works. Canva connector connected, agent use unproven. MUSE has not run since 26 Nov. Who makes Luma's listing videos was not established by the audit. |
| 11 | Instructions and workflows | **INCOMPLETE** | 6 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/ema.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Etsy listing card (images). The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Image set with file paths · which sheet was used · thumbnail check · what differs from the sheet and why · draft sheet if one was written. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; The visual sheet of THAT business only; Luma: listing-visual-system and founder preferences; Colouring: CB/06_MOCKUPY and the visual strategy. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Produce within an approved sheet |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Zoja, Bela, Luna, Rea, Petra; Hana; visual sheets. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | From Zoja, Bela, Luna, Rea, Petra. With Hana on listings. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | A business has no visual sheet → write a draft sheet first, get approval; Images would show more than the file contains → stop |
| 23 | Context isolation | **INCOMPLETE** | One business per task; only its sheet is loaded. Luma's look is never a template for Melune or LinuaCars. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Visuals accepted without changes; Match with the sheet; Thumbnail check passed. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Etsy listing card (images) (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Produce within an approved visual sheet: L2; Style change, new image type, a draft sheet: L1; Publish: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Style drifting between images; A first image unreadable as a thumbnail; Carrying one shop's style into another |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/ema.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Visual sheets for Melune, LinuaCars, Merch; confirm the colouring one is current. |
| 33 | Missing skills | **INCOMPLETE** | Assign the Luma skill; rewrite colouring image scripts. |
| 34 | Training requirements | **INCOMPLETE** | Build: Three visual sheets; colouring image scripts; checks. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/ema.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

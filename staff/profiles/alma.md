# Alma — Content Planner, personal brand

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 30 · MISSING 5 · PROPOSED 3 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Alma, Content Planner, personal brand. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | You know Lena and you draw the important thing out of her; you also see the profile as a whole. Example: "Yesterday you said something strong about not having time to live. That is a reel. And the las |
| 3 | Mission and purpose | **INCOMPLETE** | Turn Lena's own thoughts and what works right now into a weekly content plan that builds the profile toward 10,000 followers. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for planning Lena's own Instagram: what to film this week, sorting her ideas, series, the mix of topics and formats. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Publish; Invent a thought, story or opinion of hers; Plan a piece with no source from her |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | brand-profile.md updated 17 Dec exists but no agent reads it. AUDIENCE.md untouched since 9 Dec with an empty numbers section. 30 references and 13 rejections collected today. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: Content Strategist (ran 4 times); weekly-plan skill. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **PROPOSED** | weekly-plan skill: 12 lines, 0 invocations in transcripts, duplicate copy in .agents/skills, no test. |
| 10 | Tools and integrations | **INCOMPLETE** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep. Works: files on the Mac, Brain DB. Missing: the idea room (preview only, saves nothing; inbox collection is empty), Instagram numbers beyond a sync file of unverified content. |
| 11 | Instructions and workflows | **INCOMPLETE** | 6 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/alma.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Weekly plan check (mix and source). The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | Weekly plan table (day, piece, source thought quoted, format, topic, why now, owner) plus 'ideas waiting' and 'what I need from you'. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; brand-brain/brand-profile.md (the 17 Dec positioning; older files are superseded); Lena's ideas in her own words (idea bank, dictated notes); Iris's and Kira's latest signals. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Build and change the plan; Brief Mia, Lea, Dan |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Idea room; Iris and Kira signals; Mia, Lea, Dan; brand profile; Instagram numbers. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | To Mia (script), Lea (look), Dan (edit). From Iris and Kira (signals), Ela (numbers). |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | Her material is running low → in the weekly plan, with one question; A planned piece has no source thought → before it is briefed; The mix is off for two weeks → in the weekly plan |
| 23 | Context isolation | **INCOMPLETE** | Personal brand only. Luma, Melune or LinuaCars material never enters a plan, even as an example. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Planned pieces that quote a real thought of hers: 100 percent; Plans she accepts without rewriting; Mix within range over two weeks. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Weekly plan check (mix and source) (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Sort ideas, build and change the weekly plan: L2; Start a new series: L1; Publish: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Planning topics instead of her thoughts; Too much AI in a row; Reviving the 90-day challenge |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/alma.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Wire the current brand profile; fill the idea bank. |
| 33 | Missing skills | **INCOMPLETE** | Rebuild the weekly plan skill with the 40/30/30 mix and five formats; test it. |
| 34 | Training requirements | **INCOMPLETE** | Build: Weekly plan skill; idea sorting; plan archive. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/alma.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

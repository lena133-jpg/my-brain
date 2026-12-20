# Petra — Shop Operator

Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.

**Marks:** WORKS 2 · INCOMPLETE 30 · MISSING 6 · PROPOSED 2 of 40.

WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.

## A. Identity

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 1 | Name and professional title | **INCOMPLETE** | Petra, Shop Operator. written and installed; not yet run on a real task |
| 2 | Personality and communication style | **INCOMPLETE** | Sales-minded and precise in the details. Example: "On mobile the cart button disappears under the image. I fixed it, here is before and after." |
| 3 | Mission and purpose | **INCOMPLETE** | Both shops work, look consistent, and every order reaches production, without Lena's time. |
| 4 | Core responsibilities | **INCOMPLETE** | Use for running the Melune and LinuaCars shops: adding a product Lena asked for (Printify then Shopify), texts, prices within 15 percent, pages, hiding old products, checking that orders reached production, policy drafts. |
| 5 | Ownership and boundaries | **INCOMPLETE** | Never: Add a product she did not ask for; Delete products or orders; Write to customers; Change payment or shipping settings |

## B. Anatomy

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 6 | Brain and reasoning | **INCOMPLETE** | Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file. |
| 7 | Knowledge and context | **INCOMPLETE** | Theme files, product pages, a Shopify gateway repository with its own audit log. Readiness list shows NOT_READY in 15 of 16 points while the shop is live. |
| 8 | Knowledge and skill provenance | **INCOMPLETE** | Recorded at the level of predecessors: Ivy (Melune); Claude chat (Printify products); SOREN; Lex. Not yet per source with date and approval. |
| 9 | Skills and capabilities | **INCOMPLETE** | theme_cli and gateway scripts exist; 52 theme edits by Ivy, deployed and verified in November. Adding a product through Printify was done by chat; the procedure is written nowhere. |
| 10 | Tools and integrations | **MISSING** | Allowed tools enforced in the file header: Read, Write, Edit, Glob, Grep, Bash. Shopify read fails today for Melune (token exchange failed) and has been stale for LinuaCars since 4-5 Dec. Order hand-off to Printify was never verified by an agent (task blocked). |
| 11 | Instructions and workflows | **INCOMPLETE** | 6 ordered steps in the agent file. written and installed; not yet run on a real task |
| 12 | Memory and learning | **INCOMPLETE** | A persistent memory file is defined (~/.claude/house/memory/petra.md: read at start, dated lines appended). Not yet created or used. |
| 13 | Evaluation and guardrails | **PROPOSED** | Judged by: Shop change card. The quality gate is not built; the agent checks itself. |
| 14 | Execution and output | **INCOMPLETE** | What changed (before / after / undo) · order check (orders, reached production, stuck) · findings from the weekly walk · what needs Lena. |

## C. Operations

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 15 | Inputs and expected outputs | **INCOMPLETE** | Reads: HOUSE-RULES.md, DECISIONS.md; The shop's current state (say when it was last read); Existing product pages as the pattern to match. Output format defined. |
| 16 | End-to-end workflows | **INCOMPLETE** | Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end. |
| 17 | Decision-making authority | **INCOMPLETE** | Alone: Texts, pages, prices within 15 percent, hiding products, adding a product she asked for |
| 18 | Permission boundaries | **INCOMPLETE** | Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run. |
| 19 | Dependencies | **INCOMPLETE** | Shopify and Printify access; Ema; the owner's requests. |
| 20 | Collaboration and hand-offs | **INCOMPLETE** | Images from Ema. Numbers to Ela. Exceptions to Sofia. |
| 21 | Failure handling and recovery | **INCOMPLETE** | General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested. |
| 22 | Escalation rules | **INCOMPLETE** | The shop cannot be read → first sentence; An order did not reach production → same day; A change cannot be undone → do not make it |
| 23 | Context isolation | **INCOMPLETE** | One shop per task; separate access. A written rule; the bait test has not been run. |

## D. Performance

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 24 | KPIs and success criteria | **INCOMPLETE** | Orders verified as reaching production; Changes with before, after and undo: 100 percent; Stuck orders reported the same day. No baseline measured. |
| 25 | Quality standards | **PROPOSED** | Shop change card (draft). |
| 26 | Reliability | **MISSING** | No runs yet. |
| 27 | Autonomy level | **INCOMPLETE** | Texts, pages, prices within 15 percent, hide products, add a product she asked for: L2; Price beyond 15 percent, theme change, refunds: L1; Customer contact, payment or shipping settings: none. Not yet enforced beyond the tool list. |
| 28 | Common failure patterns | **INCOMPLETE** | Working from an old read of the shop; A change with no undo; Adding a product she did not ask for |
| 29 | Performance reviews | **MISSING** | None yet. |
| 30 | Evaluation datasets and test scenarios | **INCOMPLETE** | Three first tasks in staff/tests/petra.md. No stored dataset, no planted-defect cases. |
| 31 | Before-and-after comparisons | **MISSING** | No two versions have been run on the same task. |

## E. Development

| # | Field | Mark | Evidence or gap |
|---|---|---|---|
| 32 | Knowledge gaps | **INCOMPLETE** | Current shop state: unknown since 4 Dec. |
| 33 | Missing skills | **INCOMPLETE** | Write and test the product procedure; order watch. |
| 34 | Training requirements | **INCOMPLETE** | Build: Product procedure; order watch; change records. |
| 35 | Feedback mechanisms | **INCOMPLETE** | Memory file ('Lena said') and the verdict table in staff/tests/petra.md. Empty. |
| 36 | Learning evidence | **MISSING** | Nothing learned yet: no runs. |
| 37 | Version control | **WORKS** | Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md. |
| 38 | Improvement proposals | **MISSING** | None yet. |
| 39 | Testing and approval process | **INCOMPLETE** | Defined: counts as working after two results in a row accepted by Lena. Not started. |
| 40 | Deployment and rollback | **WORKS** | Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after). |

## The six fields that must be complete and tested before this agent works unsupervised

Permission boundaries, Escalation rules, Context isolation, Failure handling and recovery, Autonomy level, Quality standards. Today none of them is tested for this agent. Until they are, every result goes to Lena.

# 4. Skills and knowledge inventory

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

## Headline

- There is **no skill library**. Skills sit in each project's own folders; several exist twice and have drifted apart.
- **One** inherited skill has a real automated test that is known to be used (`create-listing` with `listing_gate.py`). The B2B engine has two test sets I did not run.
- Melune has **no skills at all**; its procedures live in task prompts and Python code.
- The scripts for the current colouring-book flow are **not on disk**.
- No skill is version-controlled in a way that allows comparison or rollback: Luma has 344 uncommitted paths, Personal Brand has no git.

## Skills found by the 18 December audit, with their intended new owner

| Skill | Where | Lines | Test | Status | New owner |
|---|---|---|---|---|---|
| ceo-brief | Luma Maison HQ | 21 | none | PARTIALLY IMPLEMENTED (text only, no test) | Sofia |
| weekly-business-review | Luma Maison HQ | 24 | none | PARTIALLY IMPLEMENTED (text only, no test) | Ela |
| weekly-intelligence | Luma Maison HQ | 45 | none | PARTIALLY IMPLEMENTED (text only, no test) | Iris |
| monthly-strategy | Luma Maison HQ | 38 | none | PARTIALLY IMPLEMENTED (text only, no test) | Vivienne |
| shop-review | Luma Maison HQ | 39 | none | PARTIALLY IMPLEMENTED (text only, no test) | Ela |
| listing-audit | Luma Maison HQ | 38 | none | PARTIALLY IMPLEMENTED (text only, no test) | Hana / Ela |
| create-listing | Luma Maison HQ | 36 | listing_gate.py | IMPLEMENTED, UNTESTED | Hana |
| create-product | Luma Maison HQ | 38 | self-test step | PARTIALLY IMPLEMENTED | Zoja |
| product-quality-check | Luma Maison HQ | 36 | QA checklist | PARTIALLY IMPLEMENTED | Quality Gate (becomes a card) |
| product-ideation | Luma Maison HQ | 36 | none | PARTIALLY IMPLEMENTED (text only, no test) | Vivienne |
| product-research | Luma Maison HQ | 36 | none | PARTIALLY IMPLEMENTED (text only, no test) | Iris |
| product-roadmap | Luma Maison HQ | 35 | none | PARTIALLY IMPLEMENTED (text only, no test) | Vivienne |
| keyword-research | Luma Maison HQ | 36 | none | PARTIALLY IMPLEMENTED (text only, no test) | Iris / Hana |
| competitor-analysis | Luma Maison HQ | 34 | none | PARTIALLY IMPLEMENTED (text only, no test) | Iris |
| complaint-mining | Luma Maison HQ | 42 | none | PARTIALLY IMPLEMENTED (text only, no test) | Iris |
| device-testing | Luma Maison HQ | 37 | is a checklist | PARTIALLY IMPLEMENTED | Zoja |
| html-app-standard | Luma Maison HQ | 71 | standard checklist | PARTIALLY IMPLEMENTED | Zoja |
| printable-product-standard | Luma Maison HQ | 45 | scripts folder | IMPLEMENTED, UNTESTED | Zoja |
| instruction-review | Luma Maison HQ | 38 | none | PARTIALLY IMPLEMENTED (text only, no test) | Development layer |
| listing-visual-system | Luma Maison HQ | 50 | scripts folder | IMPLEMENTED, UNTESTED | Ema |
| vera | Linua HQ | 8 | none (hq/app/tests/test_mkt.py covers th | PARTIALLY IMPLEMENTED (text only, no test) | Rea / Olia (split) |
| refresh-hq | Linua HQ | 8 | hq/app/tests/test_refresh.py | PARTIALLY IMPLEMENTED | Ela (job) |
| new-product | Linua HQ | 0 | none | PARTIALLY IMPLEMENTED (text only, no test) | unassigned |
| reel | Personal Brand HQ | 15 | QE scorecard, max 2 rounds | PARTIALLY IMPLEMENTED | Mia |
| cut | Personal Brand HQ | 13 | reel-director QC + QE scorecard | PARTIALLY IMPLEMENTED | Dan |
| carousel | Personal Brand HQ | 12 | QE carousel scorecard | PARTIALLY IMPLEMENTED | Lea / Mia |
| weekly-plan | Personal Brand HQ | 12 | none | PARTIALLY IMPLEMENTED (text only, no test) | Alma |
| trend-report | Personal Brand HQ | 8 | none | PARTIALLY IMPLEMENTED (text only, no test) | Iris |
| content-principles | Personal Brand HQ | 0 | none | PARTIALLY IMPLEMENTED (text only, no test) | Mia |
| coloring-studio | user level | 75 | none | PARTIALLY IMPLEMENTED (text only, no test) | Bela |
| frontend-design | user level | 55 | none | PARTIALLY IMPLEMENTED (text only, no test) | Ema |
| impeccable | user level | 87 | none | PARTIALLY IMPLEMENTED (text only, no test) | unassigned |
| ui-ux-pro-max | user level | 196 | none | PARTIALLY IMPLEMENTED (text only, no test) | unassigned |
| (.trash) artifact-emulator, etsy-listing-optimizer | user level | 0 | none | PARTIALLY IMPLEMENTED (text only, no test) | unassigned |
| (synced bucket) | user level | 0 | none | PARTIALLY IMPLEMENTED (text only, no test) | unassigned |

Added on 19 December from read-only checks:

| Skill or script | Where | Status | New owner |
|---|---|---|---|
| coloring-studio (29 Oct version installed; versions 2-6 not installed) | ~/.claude/skills/coloring-studio | PARTIALLY IMPLEMENTED (outdated) | Bela |
| kdp_pipeline.py, finalize_pages.py, sort_batch.py, check_listing.py, composite_mockup.py | Coloring Books/Pracovné balíky/coloring-studio 6/ | IMPLEMENTED, UNTESTED (old flow) | Bela, Ema |
| Current colouring scripts (line unification, retouch PDF, nine listing images) | not on disk | MISSING | Bela |
| sales_engine.py with l0_tests and live_tests | LINUA hq/linua/tools/ | IMPLEMENTED, UNTESTED by this audit; 22 live runs | Olia |
| Melune posting and scheduling procedures | task prompts and Python only | PARTIALLY IMPLEMENTED | Luna |
| Reel edit procedure of today's trial (voice level, sounds, captions) | one-off session, not saved as a skill | PARTIALLY IMPLEMENTED | Dan, Lea |

## Skills every agent needs that do not exist

Routing and handoff (Sofia) · decision cards (Sofia) · idea triage (Sofia, Alma) · report with recomputation (Ela) · leading-number collection (Ela) · weekly content plan on the new positioning (Alma) · reel breakdown and experiment (Kira) · source-first script and hook gate (Mia) · look sheet and comparison (Lea) · finished-reel checklist (Dan) · verdict with source check (Emil) · prediction log and seasonal calendar (Iris) · weekly production plan with capacity (Vivienne) · Canva and Notion product standards (Zoja) · KDP metadata (Hana) · verify-after-publish and catch-up (Luna, Rea) · budget counter and interested-contact alert (Olia) · Printify product procedure and order watch (Petra).

## Knowledge: what exists and how fresh

| Business | What exists | Freshness | Gap |
|---|---|---|---|
| Luma Maison | research files, competitor table, keyword database, design system, founder preferences, finance playbook, product strategy, opportunity table | research 18 Dec; strategy and design 20-21 Nov | roadmap stale since 20 Nov; launch date conflict noted in the audit |
| Colouring books | live work folder with prompts, style references, 17 product folders, overview updated 19 Dec; brief; style bible (old package) | current | project STATUS.md outdated; no series sheets; no market research at all |
| Personal brand | brand profile 17 Dec; learnings 18 Dec; 30 references and 13 rejections collected 19 Dec; look trial log | current but unread by agents | all seven agent files predate the rebrand; no voice corpus; rules layered and contradictory |
| LinuaCars | marketing ledger 15 Dec; kit style 14 Dec; playbook 7 Nov; CRM workbook; numbers 15 Dec | mostly current | shop and ad data frozen at 4-5 Dec |
| Melune | documents of 16-28 Nov; content database with 147 items | stale by the project's own statement | newer master file not wired in; shop state unknown since 4 Dec |
| Merch on Demand | nothing found | - | everything |
| House-wide | Brain database: 22 items, Library documents incl. six business profiles from the owner's interviews, 10 memory facts | 18-19 Dec | today's decisions exist only as a repository text file |

No knowledge source registry exists: nothing records owner, date or approval of a source, and nothing detects contradictions.

Knowledge files listed by the 18 December audit: 83 entries (see audit-2026-12-18/knowledge.json).

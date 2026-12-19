# 7. Capability traceability report

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

## Result

- All **182** inherited capabilities are still traceable: every row has a destination, a dropped mark with the owner's decision, or an open question.
- Status: 20 kept unchanged, 143 to be proven by a replacement that is not built, 15 dropped, 4 open.
- The matrix was written before the roster got its names and before three roles were split. This report re-maps every row to the 18.
- **16 rows need attention** after the re-mapping (listed below): the destination was split, renamed, or no longer has an owner.
- Evidence that a replacement can do the inherited work: **0 of 143**. None can exist before the replacements are built.

## Rows per new destination

| Destination | Rows |
|---|---|
| Quality Gate | 18 |
| none | 17 |
| Iris | 16 |
| Ela | 15 |
| Sofia | 12 |
| Existing task or file, unchanged | 12 |
| Scheduled job | 8 |
| Petra | 8 |
| Skill library (does not exist yet) | 7 |
| Zoja | 6 |
| Mia | 5 |
| Lea | 5 |
| Dan | 5 |
| Emil | 5 |
| Luna | 5 |
| Hana | 4 |
| Vivienne | 4 |
| Olia | 4 |
| Alma | 4 |
| Luna or Rea do not cover Luma: unowned | 3 |
| Ema | 3 |
| Knowledge (context pack) | 3 |
| Rea | 3 |
| Operations Watcher | 1 |
| Workflow: Iris, Vivienne, Zoja, Ema, Hana, gate | 1 |
| Imported as the first regression set for outreach | 1 |
| Rea and Olia (split skills) | 1 |
| Mia and Quality Gate | 1 |
| Development layer module | 1 |
| Dan and Quality Gate | 1 |
| Ema (visual) and Luna (content line) | 1 |
| Petra (adds products on request) / owner decides | 1 |
| Policy drafting skill, on request, run by the Shop Operator; owner approves | 1 |

## Rows that need attention

| Id | Original agent | Capability | Old destination | Now | Why |
|---|---|---|---|---|---|
| CAP-009 | MAYA | Weekly Instagram packages | Shop Content Producer, at the passive minimum | Luna or Rea do not cover Luma: unowned | Luma's passive social minimum has no agent in the roster of 18 |
| CAP-010 | MAYA | Captions | Shop Content Producer | Luna or Rea do not cover Luma: unowned | Luma's passive social minimum has no agent in the roster of 18 |
| CAP-013 | MAYA | Pinterest pins | Shop Content Producer and the publishing queue | Luna or Rea do not cover Luma: unowned | Luma's passive social minimum has no agent in the roster of 18 |
| CAP-016 | MAYA | Skill brand-voice (Luma) | Skill library, Luma context pack | Skill library (does not exist yet) | depends on a library that does not exist |
| CAP-039 | STUDIO | Skills html-app-standard, printable-product-standard | Skill library | Skill library (does not exist yet) | depends on a library that does not exist |
| CAP-043 | MUSE | Skill listing-visual-system | Skill library | Skill library (does not exist yet) | depends on a library that does not exist |
| CAP-047 | NOVA | Skill product-ideation | Skill library | Skill library (does not exist yet) | depends on a library that does not exist |
| CAP-051 | SCOUT | Skills product-research, keyword-research, complaint-mining | Skill library (keyword-research: the copy shar | Skill library (does not exist yet) | depends on a library that does not exist |
| CAP-055 | ATLAS | Skill competitor-analysis | Skill library | Skill library (does not exist yet) | depends on a library that does not exist |
| CAP-082 | KAIRO | Engine tests (l0_tests, live_tests) | Imported as the first regression set for outre | Imported as the first regression set for outreach | role split or renamed; confirm owner |
| CAP-106 | Brand Director (main session) | Write dashboard posts, references, B-roll notes | Personal Brand Writer (posts), Video Editor (r | Mia | role split or renamed; confirm owner |
| CAP-110 | Brand Director (main session) | Website deploys of the personal brand site | Shop Operator, each deploy approved by the own | Petra | role split or renamed; confirm owner |
| CAP-112 | Brand Director (main session) | Skills reel, cut, carousel, weekly-plan, trend-report, content-princip | Skill library, rewritten after the 17 Dec rebr | Skill library (does not exist yet) | depends on a library that does not exist |
| CAP-165 | Muse (Melune) | Creative direction | Designer for the look; Shop Content Producer f | Ema (visual) and Luna (content line) | role split or renamed; confirm owner |
| CAP-175 | Nova (Melune) | Product ideas and catalogue decisions | The owner adds products herself; ideas may arr | Petra (adds products on request) / owner decides | owner corrected this on 19 Dec: products are added by the agent on her request |
| CAP-176 | Lex (Melune) | Policy and terms drafts | Policy drafting skill, on request, run by the  | Policy drafting skill, on request, run by the Shop Operator; | role split or renamed; confirm owner |

## Gaps found

1. **Luma Maison's social minimum has no owner.** 3 rows send Luma's pins and passive Instagram posts to a 'Shop Content Producer'. The roster has Luna (Melune) and Rea (LinuaCars) only. Decide: Rea or Luna takes Luma as a third context, the existing Luma task keeps doing it, or it is dropped.
2. **Correction not yet applied to the matrix:** Nova (Melune) 'product ideas and catalogue decisions' is marked dropped because 'the owner adds products'. On 19 December she said the agent adds them on her request. The row should point to Petra.
3. **Card 11 of the evaluation standards** still lists 'adds a product' as a hard fail; it should read 'adds a product she did not ask for'.
4. **New roles with no inherited capability:** Kira (growth) and the colouring work of Bela come from no original agent; they are outside the 182 and need their own acceptance tests.
5. **Four open rows** still wait for the owner: Luma campaign runner, Luma site check, LinuaCars paid campaigns, owner of the personal brand website.

Full re-mapped table: capability-traceability-remapped.json in this folder.

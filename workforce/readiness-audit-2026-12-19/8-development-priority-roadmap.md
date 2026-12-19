# 8. Development priority roadmap

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

Ordered by what unblocks the most, not by team. Nothing here is approved for building.

## Priority 0. Restore access and stop silent failure (mostly the owner's clicks)

| Item | Why first | Who |
|---|---|---|
| Shopify sign-in for Melune and LinuaCars | Petra, Ela and both shops' numbers are blind without it | owner |
| Threads sign-in (Melune) | 16 approved posts wait; nothing is scheduled after 18 Dec | owner |
| Unattended permission for the backup task | No backups 16-18 Dec | owner |
| Etsy numbers probe | Iris, Hana, Ela need it; failing since at least 19 Dec | repair session, with her approval |
| Luma: decision on the engine rule 'Etsy only if ordered' and which postponed tasks return | The 16-listing goal has no task in the queue | owner |
| Connect the Melune, Coloring Books and Merch folders to Remote Control | Agents cannot be reached in their own folders | owner |
| Operations watcher, first version | Makes every later stage trustworthy | build |

## Priority 1. Shared ground

Decision memory as records every agent reads; the registry replaced with the 18; a first skill library location in the repository; a rule and a tested way for sessions on the Mac to read the Brain. Without this each agent is built as an island again.

## Priority 2. Capture what already works before it is lost

- Bela: write the current colouring scripts and skill to disk.
- Dan and Lea: save today's reel procedure and the look sheet as a skill and a signature document.
- Hana: extend the one tested listing skill to KDP.
- Olia: keep the B2B engine as it is; run its tests.

## Priority 3. The personal brand team (the owner's main project)

Voice corpus, idea room, Mia's source-first skills, Alma's weekly plan, the script card calibrated on about twenty of her verdicts; Kira only after the route to Instagram data is decided.

## Priority 4. The Etsy and KDP line

Prediction Log and colouring/KDP research for Iris; weekly plan and capacity for Vivienne; visual sheets for Ema; Zoja after one confirmed engine run.

## Priority 5. The shops

Verification and catch-up for Luna and Rea; Petra's product procedure and order watch; Ela's reports once data flows.

## Priority 6. Evaluation and development layers

The gate's first three cards with automatic checks; versions and rollback for agent definitions; tests stored and runnable. Learning engine and performance monitoring only when weeks of runs exist.

## What should not be built

- An orchestration framework or a second database.
- A learning engine before there is anything to learn from.
- Fourteen evaluation cards at once.
- Paid tools before a month of free sources shows the gap.
- Agent judgement for things a plain check can do (see the list in document 1).
- New versions of the B2B engine.

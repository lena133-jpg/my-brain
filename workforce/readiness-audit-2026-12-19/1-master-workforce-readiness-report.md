# 1. Master workforce readiness report

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

## The answer in one paragraph

None of the eighteen agents exists. What exists is an approved design for each, a set of older agents and scheduled tasks that do parts of the same work with uneven reliability, and a My Brain application whose chat, database and hourly engine work. Four agents could start controlled testing after a short, specific piece of work because a real working process already stands behind them (Dan, Bela, Hana, Olia's B2B half). The rest need substantial building, and several are blocked by things only the owner can restore: sign-ins to Shopify and Threads, access to sales statistics, and decisions.

## The numbers you asked for

| Question | Answer |
|---|---|
| Agents with all seven layers implemented | **0 of 18** |
| Agents that exist as an implemented agent (definition, wiring, runtime) | **0 of 18** |
| Agents with working and tested skills of their own | **0 of 18** |
| Agents that inherit at least one skill with a real test | **2**: Hana (listing format gate), Olia (B2B engine tests, not run by this audit) |
| Agents with an actual, current knowledge base covering their whole scope | **0 of 18**. Partial for 17: usually one business out of several, or current but unread by agents |
| Agents with functional tools verified working | **2**: Dan (editing tools, today) and Olia (B2B sending). Partly working for 14; missing for 2 (Kira, Petra) |
| Agents with persistent memory that is more than files left behind | **0 of 18**. Sofia has ten memory facts the engine reads; nobody has feedback records, learning history, versions or rollback |
| Agents with a tested workflow | **0 of 18**. Inherited workflows that run today: B2B sending, Melune Instagram posting, LinuaCars pins, Luma listing package, colouring assembly (by chat) |
| Agents that can reliably complete their assigned work today | **0 of 18** |

## Readiness verdicts

| Verdict | Count | Agents |
|---|---|---|
| Ready for controlled testing | 0 | - |
| Needs targeted development | 9 | Lea, Dan, Emil, Zoja, Bela, Hana, Luna, Rea, Olia |
| Needs substantial development | 8 | Sofia, Ela, Alma, Mia, Iris, Vivienne, Ema, Petra |
| Not yet technically defined | 1 | Kira |

Quality Gate and Operations Watcher: both documented only.

## Technical existence versus operational capability

| | Exists technically | Works operationally |
|---|---|---|
| The app | Eight rooms, database, chat, session tools | Verified loading and saving; the owner has not yet started a single thread or mission from it |
| The engine | Hourly cloud task with a full prompt | Mirror, brief and plan verified; job processing never exercised |
| Old agents | 39 definitions | 22 active; many idle for weeks; one HQ's team has not run since 28 Nov |
| Scheduled tasks | 21 enabled on the Mac | Several report success while doing nothing (Threads, missed Instagram days, backups) |
| Skills | 34 files | One with a used automated test |
| Integrations | Many connected | Shopify (both shops), Threads, Etsy probe, Meta: not working today |
| The 18 | 18 approved profiles | Nothing runs under those names |

## The biggest weaknesses across the workforce

1. **Silent failure.** Tasks record success when nothing happened. Without a check of reality, more automation means more undetected gaps.
2. **Access.** Two shops unreadable for two weeks, no sales statistics, no Instagram Insights, one social account signed out. Five agents cannot be meaningfully built until this is restored.
3. **Everything hangs on one laptop.** Mac awake, app open, Chrome signed in. Skipped runs on at least five days in December.
4. **Limits are sentences.** Outside the B2B engine and two allow lists, permissions are not enforced.
5. **No shared ground.** Agents on the Mac cannot see the registry, the Library, memory or today's decisions.
6. **Knowledge is stale or unread.** All Personal Brand agent files predate the rebrand; Melune runs on November documents; the current brand profile is read by no agent.
7. **No tests anywhere it matters.** Nothing the owner cares about (voice, look, prediction, listings that sell) has a test set.
8. **Work done in chat disappears.** The colouring scripts and the reel procedure of today exist only in conversations.
9. **A click per step.** Sessions on the Mac wait for the owner's approval of commands; this is safe and makes unattended orchestration impossible as configured.

## Architectural risks

- **Overlaps to settle:** who decides what is filmed (Alma, Kira, Iris all feed it: Alma decides, the other two advise); covers and thumbnails (Lea for the personal brand, Ema elsewhere); listing texts inside the colouring flow (Hana writes, Bela calls her); Vivienne's plan versus the Luma engine's own planning rule 'Etsy only if the CEO orders it'.
- **Missing ownership:** Luma's passive social posts; the personal brand website; Luma's site check; Merch on Demand designs have an owner (Ema) but no knowledge at all.
- **Agents that depend on unavailable tools:** Petra, Ela, Kira; partly Iris, Luna, Hana.
- **Claims that cannot be executed today:** Iris 'reads your Etsy and KDP statistics'; Kira 'sees where viewers leave'; Ela 'daily numbers'; Luna 'Threads'; Petra 'order watch'.
- **Single points of failure:** the Mac; the owner's Claude usage allowance; her logged-in browser sessions; the Luma engine; the one database behind the app.
- **Should be deterministic jobs, not agent judgement:** order watch, verify-after-publish, backups, data refresh, KDP two-titles limit, gift budget counter, Etsy format gate, loudness and caption checks, freshness stamps.
- **Possibly unnecessary separation:** Luna and Rea (same craft, different context); Emil (could be a checked skill used by Mia and the gate). Both were kept by the owner's choice and cost little to merge later.
- **Possibly too wide:** Ema across five businesses with a standard written for one.
- **Dependency that could block everything:** routed work on the Mac needs the owner's click; until stored approvals or a suitable mode are set per job, Sofia cannot run a team.

## Documents in this audit

1. Master readiness report (this file) · 2. Individual agent audit cards · 3. Seven-layer coverage matrix · 4. Skills and knowledge inventory · 5. Tools and integration inventory · 6. Shared infrastructure audit · 7. Capability traceability report · 8. Development priority roadmap · 9. Stage One readiness assessment.

## What was not verified, and what it would take

- Whether live Etsy, KDP, Instagram and Threads match the records: needs the owner's logged-in browser or her own look.
- Whether the B2B engine tests pass today: needs running them on the Mac (read-only, with her approval).
- Whether a STUDIO run completes after today's engine fixes: needs one queued task.
- Whether a session can be started from the My Brain page by the owner: needs her to start one.
- Whether an ordinary Claude chat can write an idea into the Brain: needs one test write.
- Whether eRank permits automated reading: needs their terms.
- Predecessor facts not re-read today carry the date of the 18 December audit.

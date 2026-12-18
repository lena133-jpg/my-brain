# My Brain: House of Her (functional build)

Artifact: https://claude.ai/artifact/U4UjH3NNM9fGyV8buFqXfU (private, capability `db`, its own database).

The approved House of Her design wired to real data. Every room reads and writes through `Store` (`src/d.store.html`). With no database (signed out, tests) it runs an in-memory sample week and saves nothing.

- `src/CONTRACT.md`: rules for every part and the collection shapes.
- `build.sh`: concatenates `src/` into `my-brain-house.html`, the file that is published (with `capabilities: {db: {}, sample: {}}`).
- The old app (`app/`, artifact QV1td6TYvmxY8Pc79FGPdX) is untouched. Its items and blocks were copied into this artifact's database on 2026-12-18; nothing was changed in the old one.

## Schema additions on top of core schema v1 (all additive)

- New collections: `habits`, `habitlog/<day>` ({done:{habitId:bool}, sleep, energy}), `ledger` ({day, amount, what, business, category}), `content` ({title, business, channel, stage, when}).
- New fields: `archived` on any document; `items.milestones`, `items.order`, `items.type = trip` (day, plan, pack); `blocks.item`; `knowledge.kind = journal|wish|document`, `knowledge.pinned/day/done/month`; `missions.plan` as strings, `at`, `t0`, `t1`, `fx`, `room`, `saved`, `result`; `policies.note/order`; `meta/money` ({goal, budgets}); `meta/planner.weekCap`.
- Nested maps are merged by the database on update, so a removed key is written as `null` and stripped on read.

## Not connected yet

The engine that performs house jobs, automatic briefs and plans, imports from stores or banks, the HQ `waiting` list of the old app, notifications.

## Engine (since 2026-12-18)

A scheduled cloud task "My Brain engine" (hourly, 6:00 to 22:00 Asia/Makassar) works through the database only:
mirrors the HQ `waiting` list from the old app's database and forwards `replies` back, performs queued `missions`
(research, planning and drafting; result in `knowledge/k-<mission id>`), writes `knowledge/brief-<day>` each morning
and `knowledge/plan-<day>` each evening, and stamps `meta/engine`. It takes no external action: no email, posting,
purchases or git. The prompt lives in the scheduled task itself.

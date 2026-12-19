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

## Live threads (since 2026-12-18)

`src/g.threads.html`: a job can run as a real Claude Code session that the page creates, watches and messages through the
`mcp` capability (server "Claude Code Remote": list_environments, create_session, get_session, list_events, send_message,
interrupt_session, archive_session). Publish with `capabilities: {db: {}, sample: {}, mcp: {servers: [...]}}`.
Open question: a reply sent from the page may reach the session as a peer message rather than as the owner's own;
the opening prompt tells the session to accept lines starting with `MY BRAIN REPLY <code>`. Not yet verified in her viewer.

## Staff, conversation history (since 2026-12-18)

- `src/r-staff.html`: room "Staff". Profiles live in `agents` (see CONTRACT-style shape in the file header); the first 38 were written from read-only inventories of the Luma Maison, Linua and Personal Brand HQ folders. Profiles describe the agents; the real definitions stay in the HQ folders.
- Conversations with the in-page Claude are saved in `chats`; threads stay as `missions` with `session`.
- Each conversation and thread shows who she is talking to: kind, model, what it was given, what it can do.

## Open UX issues (owner feedback, to fix after the agent work)
- 19 Dec: Library documents (and anything else that opens) must not open in a narrow side panel. Opening an item needs its own full page, and long documents need real structure: headings, sections, tables, contents list. Plain-text bodies shown as one column of paragraphs are not acceptable.

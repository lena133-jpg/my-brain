# 6. Shared infrastructure audit

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

| Component | Status | What exists | What is missing | Reference |
|---|---|---|---|---|
| **Agent Registry** | PARTIALLY IMPLEMENTED | Staff room in the app with 57 records and agent pages; loads without errors on desktop and phone sizes. | All 57 records are the OLD inventory; none of the 18 exists; no state, stage, version or profile link. | Brain DB collection agents (57 docs, read 19 Dec) |
| **Skill Library** | MISSING | An inventory file of 34 skills. | No single location, duplicates drifted, no tests, no way for an agent to load a shared skill. | audit-2026-12-18/skills.json |
| **Knowledge Management** | PARTIALLY IMPLEMENTED | Library room and knowledge collection; six business profiles; documents are searchable. | No source registry, no freshness dates, no conflict detection; agents on the Mac do not read it. | Brain DB collection knowledge |
| **Memory and Decision Memory** | PARTIALLY IMPLEMENTED | meta/memory with 10 facts, read by the engine on every run and by the chat. | About sixty decisions of 19 December live only in a repository text file. No agent on the Mac reads either. | Brain DB meta/memory v6; workforce/profiles/DECISIONS-2026-12-19.txt |
| **Agent Orchestration** | PARTIALLY IMPLEMENTED | Hourly engine (verified); threads can start sessions on the Mac (verified from the coordinating session). | Mission queue never used (0 missions). No owner-started thread exists (0 chats). No routing between agents. | Brain DB missions = 0, chats = 0 (19 Dec) |
| **Handoff System** | MISSING | Each HQ has its own task tables. | Nothing carries work from one of the 18 to another; no standard brief or result format. | - |
| **Permission Management** | PARTIALLY IMPLEMENTED | Allow lists and code limits in three places (see document 5). | No per-agent enforcement for the 18; most limits are sentences. | OS/engine.py; melune/chat.py; sales_engine.py |
| **Evaluation Framework** | DOCUMENTED ONLY | Fourteen cards as text, three refined with the owner. | Everything executable. | workforce/review-2026-12-19/evaluation-standards.txt |
| **Quality Gate** | DOCUMENTED ONLY | See component card. | See component card. | workforce/profiles/evaluation-layer.approved-2026-12-19.txt |
| **Version Control** | PARTIALLY IMPLEMENTED | The my-brain repository holds the app source and all workforce documents with history. | Agent and skill files live in project folders: Luma has 344 uncommitted paths, Personal Brand has no git, colouring scripts are not on disk. | branch claude/house-of-her |
| **Test Framework** | MISSING | App screenshots tests exist only in an ephemeral scratch folder; B2B engine tests; one listing gate. | No test sets for any of the 18; no place to store and run them. | - |
| **Performance Monitoring** | MISSING | Raw material: Luma runs.csv (706 runs), LinuaCars run folders, Melune database events. | Nothing collects or shows it. | - |
| **Learning Engine** | DOCUMENTED ONLY | Design text. | Everything. | workforce/blueprint-2026-12-19/development-layer-architecture.txt |
| **Rollback and Recovery** | PARTIALLY IMPLEMENTED | Dated manual backups from Step 0 with undo commands; a manual export of both databases verified document by document on 19 Dec; a written recovery procedure. | The scheduled backup is broken; a full restore into an empty database was never performed; no rollback for agent definitions. | ~/My-Brain-Backups/2026-12-19-step0/ |
| **Operations Watcher** | DOCUMENTED ONLY | See component card. | See component card. | workforce/profiles/DECISIONS-2026-12-19.txt |

Fifteen components: partially implemented 7, missing 4, documented only 4. None is verified working as a whole.

## Can the agents actually use the shared infrastructure?

No. Agents run in project folders on the Mac. The shared things (registry, memory, Library, decisions) live in the My Brain database. Today only the cloud engine and the chat inside the page read that database. Sessions on the Mac can read and write it through a connector (the backup session read both databases today), but no agent definition tells them to, and nothing requires it.

The consequence: an agent built today would not know today's decisions, would not see the registry, and could not be handed work by Sofia except through a session started with a long prompt.

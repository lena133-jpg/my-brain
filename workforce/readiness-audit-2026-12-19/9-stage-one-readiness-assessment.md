# 9. Stage One readiness assessment

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

Stage One as proposed: decision memory, the idea room, My Decisions, the Staff room updated to the 18, full-page documents, and the operations watcher on tasks that already run.

## If we started today: what we build ON

| Existing foundation | State | Evidence |
|---|---|---|
| My Brain app, eight rooms, one build | Works | Loaded without errors at desktop and phone sizes; the owner's task persisted |
| Its database | Works | 187 documents; reads and writes verified 18-19 Dec |
| Source of the app in the repository | Complete | house/src, identical to the published version 6 |
| Chat in the page with the owner's memory | Works | Connection check 18 Dec; 10 memory facts |
| Hourly cloud engine | Works for mirror, brief, plan | Last run 19 Dec 13:10 UTC |
| Staff room | Works as a page | Shows 57 old records |
| Collections for inbox, decisions, missions, chats | Exist, empty | 0 documents each (inbox, missions, chats) |
| Idea room | Preview only | Separate artifact; saves nothing |
| Approved content to load | Complete as text | 18 profiles, decision log, rules |
| A manual backup of both databases | Verified | 19 Dec, compared document by document |

## What Stage One is still missing

| Missing | Consequence if we start without it |
|---|---|
| A working scheduled backup | Stage One changes the owner's live app; today there is no automatic backup. A fresh manual export must be taken first, and the task repaired soon after |
| A tested restore | Recovery after a mistake is a written procedure, never performed in full |
| The owner's first real use of threads from the page | The riskiest link (page to Mac) is unproven from her side |
| A way for Mac sessions to read decisions and the registry | Stage One would build a memory only the page and the engine can see |
| Any watcher target that can be checked from the cloud | The watcher can only see what tasks write into the Brain; several failing tasks write nothing there |
| Full-page view for documents and ideas | Design not yet agreed beyond the preview |
| The room's final name and look | Owner said later; fine to proceed with the working name |
| Decisions on four open capability rows and Luma's social owner | Registry would carry gaps; acceptable if marked |

## What Stage One does NOT give

After Stage One there is still no working agent. Stage One produces the place where agents are registered, decided about and handed ideas, plus a first alarm for silent failures. The eighteen remain designs until Priority 2 onward.

## Preconditions I recommend before starting

1. A fresh manual export of the database on the day, verified, and the app's current version noted for rollback.
2. Stage One built in a copy first (as the idea room preview was) and shown to the owner before it replaces her working app.
3. The owner starts one thread from her page, so the page-to-Mac link is proven by her, not only by me.
4. The four owner sign-ins and permissions of Priority 0 at least scheduled, because the watcher's first job is to report exactly those.
5. Agreement that the registry shows each of the 18 as 'designed, not built' until it has passed a test.

## Clear answer

Starting Stage One today means building on a working application, database, chat and engine, and on complete written designs. It does not build on any working agent, skill library, shared memory for Mac sessions, test framework, enforced permissions, or reliable data access, because none of those exist yet. Stage One is safe to build as an addition to the app; it should not be described as activating the workforce.

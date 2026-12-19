# 5. Tools and integration inventory

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

| Tool or integration | State today | Evidence | Last verified | Needed by |
|---|---|---|---|---|
| Claude sessions on the Mac (four connected folders) | VERIFIED WORKING, with a limit | Sessions start and report; every write and many reads stop at a permission prompt, and routed requests are treated as peer messages needing the owner's yes | 19 Dec | all |
| Mac folders for Melune, Coloring Books, Merch, Far Found, CapCut Kit | MISSING from the Remote Control list | Reached today only through the Linua folder or a no-folder session | 19 Dec | Luna, Petra, Bela, Ema |
| My Brain database (read and write) | VERIFIED WORKING | Reads today; writes on 18-19 Dec | 19 Dec | Sofia, all |
| Claude inside the My Brain page | VERIFIED WORKING | Connection check: reply 'ready' | 18 Dec | Sofia |
| Session tools inside the page | IMPLEMENTED, UNTESTED by the owner | 7 tools, 3 environments visible; no chat or mission ever created from the page | 18 Dec; 0 chats on 19 Dec | Sofia |
| Cloud engine (hourly) | VERIFIED WORKING for mirror, brief, plan | Last run 19 Dec 13:10 UTC, succeeded in 34 s. Mission processing and reply forwarding never exercised. Runs on Bali time while the owner is at UTC+7 | 19 Dec | Sofia, watcher |
| Web search | VERIFIED WORKING | Used today | 19 Dec | Iris, Emil, Kira |
| Web fetch of arbitrary pages | PARTIALLY IMPLEMENTED | Many sites block it (31 of 49 succeeded in Melune) | 18 Dec | Iris, Emil |
| Owner's logged-in Chrome | PARTIALLY IMPLEMENTED | Works when the Mac is awake and signed in; Instagram posts missed on 9, 12, 16 Dec when disconnected | 19 Dec | Luna, Rea, Bela, Olia, Kira, Iris |
| Instagram posting (Melune) | PARTIALLY IMPLEMENTED | 7 of 10 published with links | 19 Dec | Luna |
| Threads (Melune) | MISSING (signed out) | Since about 8 Dec; 16 approved posts unscheduled | 19 Dec | Luna |
| Pinterest | PARTIALLY IMPLEMENTED | LinuaCars scheduling ran 15 Dec; Melune has no proof of a pin after 29 Nov | 19 Dec | Rea, Luna |
| Shopify, Melune | MISSING (broken) | Token exchange failed today; last good read 4 Dec | 19 Dec | Petra, Ela |
| Shopify and Meta, LinuaCars | MISSING (broken) | No credentials in the Keychain since 4-5 Dec | 18 Dec | Petra, Ela, Rea |
| Printify hand-off | UNVERIFIED | Never checked by an agent; the owner's own test order went fine | - | Petra |
| Gmail and B2B engine | VERIFIED WORKING | 22 live send runs since 23 Nov | 18 Dec | Olia |
| Etsy numbers probe (Luma) | MISSING (failing) | Timed out twice on 19 Dec; last success 8 Dec | 19 Dec | Iris, Hana, Ela |
| Etsy and KDP sales statistics | MISSING | No access set up | - | Ela, Vivienne, Iris |
| Etsy and KDP draft creation through Chrome | IMPLEMENTED as chat practice, UNTESTED as agent work | Drafts exist; a one-shot reminder for a KDP draft is scheduled for 20 Dec | 19 Dec | Bela |
| Luma engine | PARTIALLY IMPLEMENTED | 228 of 706 runs failed; three fixes applied 19 Dec; no Etsy production task queued | 19 Dec | Zoja, Hana, Ema, Iris, Vivienne |
| ffmpeg, mlx-whisper, Remotion, studio scripts | VERIFIED WORKING | Previews rendered 18 and 19 Dec | 19 Dec | Dan, Lea |
| Carousel rendering (Playwright) | VERIFIED WORKING outside the sandbox | Outputs 15 Dec | 18 Dec | Lea |
| Canva connector | UNVERIFIED | Connected; no proof an agent used it | 18 Dec | Lea, Ema, Zoja |
| Notion | MISSING for agents | Luma tasks wait because the product must be built in the owner's Notion | 19 Dec | Zoja |
| Instagram Insights (personal brand) | MISSING | A sync file exists, contents unverified; retention data only in the app | 18 Dec | Kira, Alma, Ela |
| eRank | MISSING | Not bought; no public API confirmed | 19 Dec | Iris |
| Pinterest Trends, Google Trends | UNVERIFIED | No agent route proven | - | Iris |
| Backups of the Brain | PARTIALLY IMPLEMENTED | Scheduled task stalls on a permission prompt; no backup 16-18 Dec; manual export 19 Dec verified against both live databases | 19 Dec | all |

## Permissions: what is technically enforced

- **Enforced in code:** B2B send limit and window (sales_engine.py); Luma engine allow list (no deploy, no publish, no browser); Melune chat tool list with write denials.
- **Written rule only:** 'never publishes' for five of seven Personal Brand agents (no tool restriction); VERA's 'prepare only'; the creator budget of 150 a month; every limit in the 18 new profiles.
- **One list for everything:** LinuaCars uses a single allow list of 169 entries for every run.
- **Fixed today:** the morning Etsy task now saves drafts only. Rule RL-04 in Luma still says an agent publishes; the edit waits for the owner.

## Limits of the runtime

- Everything that uses the owner's accounts depends on her Mac being awake, the Claude app open and Chrome signed in. Tasks were skipped on 12-13 and 15-17 Dec for that reason.
- Sessions draw on one Claude usage allowance; today's sessions already carried a seven-day usage warning.
- Unattended work on the Mac needs either stored approvals or a more permissive mode per task; the backup task has neither and silently fails.

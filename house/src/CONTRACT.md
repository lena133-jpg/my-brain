# Making House of Her functional: contract for every part

Goal: every room reads and writes real data through `Store` (d.store.html). No hardcoded sample content in room files any more. The same code must work in two modes:
- `Store.mode==="live"`: the artifact database; may be EMPTY (first run) or hold her real data. Real clock (`Store.now()`), real week.
- `Store.mode==="sample"`: in-memory sample week (today = Tue 15 Dec 2026, 9:41), seeded by `Store.sample(put=>{...})` blocks. Headless tests always run in this mode.

## Rules
1. Read with Store selectors (`all/get/blocksOn/workMin/queue/signal/income/habits/...`), write with `Store.add/set/remove/setDone/schedule/realize/toggleHabit/decide/fixClash`. Never keep a private copy of data; UI-only state (current tab, filters, open row) lives on `MB.ui.<room>`.
2. Re-render on change: `ROOM.x.refresh()` is called after every Store change (coalesced). Do not rebuild a focused input: if `document.activeElement` is an input/textarea inside your room, skip or patch around it.
3. Everything she sees must be creatable and editable: add, edit, done, archive, with `KForm.open({...})` in the side door (see e.form.html) or inline inputs. Removal uses `Store.remove` (archives; nothing is hard-deleted).
4. Empty states: with zero documents every section shows a clear `.k-empty` block that says what belongs here and offers the add button. No fake numbers, no sample text in live mode. Derived sentences (hero titles, subs, stats) are computed from data and must read sensibly at zero.
5. Dates: never hardcode December 2026. Use `Store.today()`, `Store.weekOf()`, `Store.dayLabel()`, `Store.DN/MN/MNL`. Times are minutes since midnight in data; `Store.hm(min)`, `Store.dur(min)`, `Store.eur(n)`.
6. Your sample content goes in a `Store.sample(put=>{ put(collection,id,data) })` block at the top of your room's script, in schema shape, so sample mode looks as rich as the approved prototype and stays consistent with the core seed in d.store.html (ids there: businesses luma/linua/melune/farfound/brand/coloring/merch/capcut; projects her-blueprint/new-planner/melune-daily/weekly-pins/site-upkeep; trip vienna; tasks t1..t16; blocks b1..b17; missions j1..j6; decision d1; habits h1..h5).
7. Honesty: things that need the engine (house jobs actually running, automatic briefs, price checks) are shown from `missions`/`decisions` data and labelled `.k-badge` "planned" where the engine is not connected: creating a mission really saves a queued mission document; nothing may pretend to progress on a timer in live mode. In sample mode say "sample".
8. Values from the database are untrusted text: always `MB.esc()` before putting them in HTML strings.
9. Keep the approved look: same layout, shapes, type, animation. This is a wiring job, not a redesign.
10. Keep to your own files. Scoped CSS (`.rm-<room>`), own data attributes, unique keyframe names. English UI. No emoji, no em dashes.

## Collections (schema v1 plus additive fields; all docs also carry created/updated/by)
- items: {title,type:business|project|idea|goal|trip,status,mode:focus|maintain|frozen,parent,hue,order,summary,next,milestones:[{t,day,done}]; trip: day,plan:[{at,t,note}],pack:[{t,done}]}
- tasks: {title,item(items id of business or project),due,day,est(minutes),done,doneAt,role:deep|short|keep,after:[task ids],status:open|cancelled}
- blocks: {day,start,dur,title,kind:work|life|rest,role,fixed,done,doneAt,skipped,src:{t:task|routine|trip,id},item,with,place,note,allDay}
- routines: {title,days:[1..7],start,dur,kind,off}  (shown as virtual blocks by Store.blocksOn; `Store.realize(b,patch)` makes one real)
- habits: {title,order,off}; habitlog/<YYYY-MM-DD>: {done:{habitId:true}}
- ledger: {day,amount (signed euros: income positive, spending negative),what,business|null,category|null}; meta/money: {goal,budgets:{category:amount}}
- content: {title,business,channel,stage:idea|drafted|scheduled|published,when(day)|null}
- inbox: {text,kind,status:new|processed|discarded,results}
- knowledge: {title,kind:note|reference|sop|fact|brand|output|lesson|journal|document,body,business,project,mission,tags,pinned,day}
- decisions: {title,why,mission,options:[{key,label,consequence}],recommended,status:pending|approved|rejected,answer}
- missions: {title,goal,business,status:queued|planned|running|review|waiting_decision|done|stopped,plan:[step strings],at(step index),t0,t1(minutes today),fx(what it feeds),room,decision,saved(minutes),started,finished}
- policies: {title,note,class,allow:auto|ask|never,off}
- meta/planner {start,end,cap,gap,weekCap} minutes; meta/prefs

## Shell API (window.MB), stable
`ROOM, $, $$, esc, ic, rhero, toast, go, peekHTML, closePeek, reduce, drawBar, roomRefresh, ui, Store, form (=KForm.open), ask`

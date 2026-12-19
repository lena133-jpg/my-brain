# 2. Individual agent audit cards

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

## Sofia — The House, central orchestrator and co-founder

### A. Identity

- **Team:** At her side
- **Mission:** One place where the owner talks to everything; routes work, keeps decisions, brings her only what needs her, advises as a co-founder.
- **Responsibilities:** Routing; idea capture; My Decisions; decision memory; morning brief and plan; exceptions; reads the operations watcher.
- **Business context:** All businesses; one context per routed task.
- **Autonomy level (designed, not enforced):** Internal routing and answering: acts alone. Outward: none granted.
- **Predecessors:** ALEX (Luma), ORION (LinuaCars), Alex (Melune), Brand Director (Personal Brand); the My Brain chat and the cloud engine.

### B. Seven-layer audit

**L1 Brain and reasoning: PARTIALLY IMPLEMENTED**

- Evidence: A real-time Claude chat exists in the app with a system prompt, tools over the Brain data and the owner's memory; the hourly cloud engine has a full written prompt and ran successfully today (34 s). Neither is 'Sofia': no co-founder instructions, no routing logic to 18 agents, no conflict rules.
- Reference: house/src/f.chat.html; scheduled task trig_01LnbWbxUqJKR8yZyftf36hp; workforce/profiles/sofia-the-house.approved-2026-12-19.txt
- Last verified: engine run 19 Dec 13:10 UTC; chat connection check 18 Dec
- Remains: Write her instructions: routing table, what is hers to decide, escalation, co-founder advice rules, uncertainty handling.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Brain database holds 22 items, 12 blocks, 30+ Library documents including six business profiles from the owner's interviews, and 10 memory facts the engine reads. Today's ~60 decisions are in a repository text file no agent reads. Staff registry shows 57 OLD agents, none of the 18.
- Reference: Brain DB collections items, knowledge, meta/memory (version 6); workforce/profiles/DECISIONS-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Load decisions into a structure agents read; replace registry; define what context goes with each routed task.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: Engine steps exist and ran: mirror of what waits for her (42 items mirrored), morning brief, tomorrow's plan. No routing skill, no My Decisions skill, no idea-sorting skill.
- Reference: engine prompt steps A, C, D; knowledge/brief-2026-12-19, plan-2026-12-20
- Last verified: 19 Dec
- Remains: Build routing, idea triage, decision cards, exception handling as tested skills.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Verified: Brain DB read/write; Claude in the page (reply 'ready'); session tools from the page (7 tools, 3 environments). From the coordinating session, sessions on the Mac start and report. NOT verified: a thread started by the owner from the page (chats collection is empty, missions collection is empty). Sessions on the Mac stop at permission prompts and treat routed work as a peer message needing her yes.
- Reference: Brain DB meta/diag (18 Dec); chats = 0 docs, missions = 0 docs (read 19 Dec)
- Last verified: 19 Dec
- Remains: Prove a routed task end to end from the page; decide how routed work is authorised without a click per command.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: Approved profile only. The engine prompt is a complete workflow for the engine, not for Sofia. Handoffs to the other 17 are not defined anywhere executable.
- Reference: workforce/profiles/sofia-the-house.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: System prompt; handoff formats; what requires owner approval encoded per agent.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Persistent: meta/memory (10 facts, read by the engine each run; the '90-day challenge is off' fact is honoured). Decisions collection exists. No learning history, no versioning of her instructions, no feedback record.
- Reference: Brain DB meta/memory v6; decisions collection
- Last verified: 19 Dec
- Remains: Decision memory as records with date, scope, source; version her instructions; record corrections.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: Success criteria written in the profile (things asked twice, age of decisions, outages reported). No tests. Engine mission processing and reply forwarding have never been exercised (0 missions).
- Reference: workforce/profiles/sofia-the-house.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Test set of 20 real past inputs; replay; measure routing accuracy.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Partly: chat in the page works; nothing arrives from other agents. |
| Can it understand and process them? | Partly: answers from Brain data; no routing. |
| Can it access required knowledge? | Partly: Brain data yes, today's decisions no. |
| Can it use its tools? | Partly: DB and session tools verified; owner-side threads unproven. |
| Can it execute the workflow? | No: routing workflow not built. |
| Can it verify the result? | No. |
| Can it report completion? | Partly: brief and plan are written daily. |
| Can it recover from failures? | No: no exception handling. |

### D. Dependencies

All 17 agents; decision memory; My Decisions; operations watcher; sessions on the Mac; the owner's approvals.

### E. Development requirements

- **Build:** Routing and handoff; decision memory records; My Decisions cards; idea triage; exception handling.
- **Repair:** Engine time zone (set to Bali, owner is at UTC+7); stale 57-agent registry.
- **Test:** Owner-started thread; mission queue; reply forwarding; routing replay.
- **Improve:** Merge chat and engine prompts into one identity.
- **Do not build:** A separate orchestration framework: sessions plus the Brain database are enough.

### F. Readiness verdict: Needs substantial development

The chat and the engine work, but orchestration, which is her whole job, does not exist, and routed work on the Mac still stops for a click.

---

## Ela — Business Analyst

### A. Identity

- **Team:** At her side
- **Mission:** One true picture of all businesses, with leading numbers before orders.
- **Responsibilities:** Daily lines (Melune, LinuaCars); Monday and Thursday reviews; weekly all-business review; Etsy and KDP sales against scores and predictions; one experiment at a time; monthly cash view.
- **Business context:** All, never mixed; side by side only in the joint review.
- **Autonomy level (designed, not enforced):** Reads and reports alone. No outward action.
- **Predecessors:** ORION and ELIAS (LinuaCars), ALEX weekly review (Luma), VERA weekly organic review (LinuaCars), Content Strategist's numbers (Personal Brand), Melune daily snapshot.

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. ORION's role card is from 21 Nov and outdated; ELIAS has no instructions at all.
- Reference: workforce/profiles/ela-business-analyst.approved-2026-12-19.txt; hq/linua/ORION-ROLE-CARD.md
- Last verified: audit 18 Dec
- Remains: Instructions including the rule 'stale data is the first sentence'.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Exists: LinuaCars numbers.md (15 Dec), weekly organic reviews 23 Nov-14 Dec, Luma runs.csv, Melune daily reports. All shop data frozen at 4 Dec. No Etsy or KDP sales data read by anyone. Personal Brand 'what we learned from numbers' is empty.
- Reference: hq/linua/numbers.md; Melune docs/reports; brand-brain/AUDIENCE.md
- Last verified: 19 Dec
- Remains: Data dictionary per business: source, owner, freshness.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: refresh-hq skill runs daily but PARTIAL since 5 Dec; weekly-business-review and ceo-brief exist as text with no proof of regular output. No recomputation check, no leading-numbers collection.
- Reference: Linua refresh-hq; Luma .claude/skills/weekly-business-review, ceo-brief
- Last verified: audit 18 Dec
- Remains: Report skills with automatic recomputation; leading-number collectors.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: BROKEN: Shopify read for Melune fails today (token exchange failed, OAuth invalid_request; last good read 4 Dec); LinuaCars Shopify and Meta stale since 4-5 Dec (no credentials in Keychain). Etsy numbers probe timed out twice on 19 Dec (last success 8 Dec). KDP and Etsy sales: no access set up. Instagram: a sync file exists, contents unverified. WORKS: file reads on the Mac, Brain DB.
- Reference: Melune records check 19 Dec; Luma unblock session 19 Dec; audit 18 Dec
- Last verified: 19 Dec
- Remains: Repair every data source before building her. This layer decides her value.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: No executable report workflow under her name. Existing reports were written from stale data without saying so.
- Reference: workforce/profiles/ela-business-analyst.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Standard report formats; freshness header; handoff to Sofia.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: numbers.md and report files persist. No record of experiments, no history of corrections.
- Reference: hq/linua/numbers.md
- Last verified: audit 18 Dec
- Remains: Experiment log; report archive in the Brain.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: Report evaluation card drafted (no figure without source). No test cases. No past report was ever recomputed.
- Reference: workforce/review-2026-12-19/evaluation-standards.txt, card 12
- Last verified: 19 Dec
- Remains: Recompute four past reports as the first test set.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | No. |
| Can it understand and process them? | Not built. |
| Can it access required knowledge? | Partly, and stale. |
| Can it use its tools? | No: most sources broken or absent. |
| Can it execute the workflow? | No. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | No. |

### D. Dependencies

Data access (Shopify x2, Meta, Etsy, KDP, Instagram); Sofia; Treasury and Back Office rooms; Iris and Vivienne (comparison).

### E. Development requirements

- **Build:** Report skills with recomputation; leading-number collection; experiment log.
- **Repair:** Shopify sign-in for both shops; Meta; Etsy probe; LinuaCars daily refresh.
- **Test:** Recompute past reports; a day with missing data must be named.
- **Improve:** One joint weekly review instead of four partial ones.
- **Do not build:** Payment reconciliation to the cent in version 1.

### F. Readiness verdict: Needs substantial development

Almost every data source she needs is broken or was never connected; without them she can only reword old numbers.

---

## Alma — Content Planner, personal brand

### A. Identity

- **Team:** Personal brand
- **Mission:** Turn the owner's own thoughts and current signals into the weekly content plan.
- **Responsibilities:** Idea bank sorting; weekly plan of reels and daily stories; topic and format mix; series; weekly look at numbers.
- **Business context:** Personal brand only.
- **Autonomy level (designed, not enforced):** Plans and briefs alone. Never publishes.
- **Predecessors:** Content Strategist (ran 4 times).

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. Predecessor definition (9 Dec) is built on the 90-day series and four old pillars, both retired.
- Reference: .claude/agents/content-strategist.md; workforce/profiles/DECISIONS-2026-12-19.txt
- Last verified: audit 18 Dec
- Remains: New instructions on the post-17-Dec positioning.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: brand-profile.md updated 17 Dec exists but no agent reads it. AUDIENCE.md untouched since 9 Dec with an empty numbers section. 30 references and 13 rejections collected today.
- Reference: brand-brain/brand-profile.md; refs-collected-2026-12-19.json; workforce/profiles/personal-brand-references-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Wire the current brand profile; fill the idea bank.

**L3 Skills and capabilities: DOCUMENTED ONLY**

- Evidence: weekly-plan skill: 12 lines, 0 invocations in transcripts, duplicate copy in .agents/skills, no test.
- Reference: Personal Brand .claude/skills/weekly-plan
- Last verified: audit 18 Dec
- Remains: Rebuild the weekly plan skill with the 40/30/30 mix and five formats; test it.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Works: files on the Mac, Brain DB. Missing: the idea room (preview only, saves nothing; inbox collection is empty), Instagram numbers beyond a sync file of unverified content.
- Reference: Brain DB inbox = 0 docs; prototype/ideas-room
- Last verified: 19 Dec
- Remains: Build the idea room; define what she reads from Instagram.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: No executable workflow; no trigger ever existed for the weekly rhythm.
- Reference: audit 18 Dec
- Last verified: audit 18 Dec
- Remains: Workflow and schedule; handoffs to Mia, Lea, Dan.

**L6 Memory, learning and improvement: MISSING**

- Evidence: Nothing persists: no plan archive, no record of what was planned versus posted.
- Reference: -
- Last verified: audit 18 Dec
- Remains: Plan history in the Brain.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: No success criteria tested; no test cases.
- Reference: -
- Last verified: 19 Dec
- Remains: Two weekly plans judged by the owner as the first test.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | No. |
| Can it understand and process them? | Not built. |
| Can it access required knowledge? | Partly. |
| Can it use its tools? | Partly. |
| Can it execute the workflow? | No. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | No. |

### D. Dependencies

Idea room; Iris and Kira signals; Mia, Lea, Dan; brand profile; Instagram numbers.

### E. Development requirements

- **Build:** Weekly plan skill; idea sorting; plan archive.
- **Repair:** Agents do not read the current brand profile.
- **Test:** Two plans accepted by the owner.
- **Improve:** -
- **Do not build:** Automatic scheduling of posts: she publishes herself.

### F. Readiness verdict: Needs substantial development

Her predecessor never produced a regular plan and her main input, the idea bank, does not exist yet.

---

## Kira — Growth Strategist, Instagram

### A. Identity

- **Team:** Personal brand
- **Mission:** Take the profile toward 10,000 followers and show weekly what works.
- **Responsibilities:** Entry audit; breakdown of each reel; one experiment at a time; daily spreading list; profile optimisation; collaboration list; weekly review.
- **Business context:** Personal brand only.
- **Autonomy level (designed, not enforced):** Analyses and prepares alone. Never acts in the owner's name.
- **Predecessors:** None.

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only; no predecessor of any kind.
- Reference: workforce/profiles/kira-growth-strategist.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Instructions; growth method written down.

**L2 Knowledge and context: MISSING**

- Evidence: No growth knowledge base. Content lessons from three reference reels are being extracted in the look trial, not finished. No breakdown of her own reels exists.
- Reference: studio/look-trial-2026-12-19/CONTENT-LESSONS.md (requested, not confirmed written)
- Last verified: 19 Dec
- Remains: Reel-by-reel history of the account; lessons file.

**L3 Skills and capabilities: MISSING**

- Evidence: No skill exists.
- Reference: -
- Last verified: 19 Dec
- Remains: Audit, reel breakdown, experiment, spreading-list skills.

**L4 Tools and integrations: MISSING**

- Evidence: Retention and reach data live only inside the Instagram app. No agent has a logged-in route to Insights; a sync file exists with unverified content. Route (logged-in browser on the Mac, or screenshots from the owner) is undecided.
- Reference: instagram-stav.json (contents unverified)
- Last verified: audit 18 Dec
- Remains: Decide and prove the data route. Until then she must not claim to see Insights.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: No workflow.
- Reference: -
- Last verified: 19 Dec
- Remains: Workflows and handoff of findings to Alma and Mia.

**L6 Memory, learning and improvement: MISSING**

- Evidence: Nothing.
- Reference: -
- Last verified: 19 Dec
- Remains: Experiment log; weekly review archive.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: KPIs named in the profile. No tests, no baseline: starting follower count not yet read.
- Reference: -
- Last verified: 19 Dec
- Remains: Baseline numbers; first audit judged by the owner.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | No. |
| Can it understand and process them? | Not built. |
| Can it access required knowledge? | No. |
| Can it use its tools? | No. |
| Can it execute the workflow? | No. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | No. |

### D. Dependencies

Instagram Insights access; Ela; Alma; Mia; the owner's 30-45 minutes a day.

### E. Development requirements

- **Build:** Everything.
- **Repair:** -
- **Test:** Data route; first audit.
- **Improve:** -
- **Do not build:** A paid growth tool.

### F. Readiness verdict: Not yet technically defined

No predecessor, no skill, and the way she would read the data she depends on is not decided.

---

## Mia — Writer, personal brand

### A. Identity

- **Team:** Personal brand
- **Mission:** Give the owner's thought a shape in her own words, hook first.
- **Responsibilities:** Hooks; scripts by format; on-screen text and captions; carousel texts; reply drafts on request.
- **Business context:** Personal brand only.
- **Autonomy level (designed, not enforced):** Drafts only. Never publishes.
- **Predecessors:** Head Writer.

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. Predecessor definition predates the rebrand and still demands a Slovak line under each English one, banned by the owner on 10 Dec.
- Reference: .claude/agents/head-writer.md
- Last verified: audit 18 Dec
- Remains: New instructions: source-first, hook gate, formats.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Exists: content-principles skill, hook bank, LEARNINGS.md (18 Dec), her rejections collected. Missing: the voice corpus (permission given, not assembled), a list of AI-sounding phrases.
- Reference: brand-brain/LEARNINGS.md; workforce/profiles/personal-brand-references-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Assemble the corpus from her dictated messages and reel transcripts.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: reel and carousel skills exist and were used, but produced work the owner rejects (no emotion, not her, weak hooks). Copies in two folders have drifted. No test.
- Reference: Personal Brand .claude/skills/reel, carousel, content-principles
- Last verified: audit 18 Dec
- Remains: Rewrite skills around her raw material; blind test.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Files and Brain DB work. Her source of input, the idea room, does not exist.
- Reference: -
- Last verified: 19 Dec
- Remains: Idea room.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: No workflow for the new method (source, hooks, one-sentence reason, emotion marker).
- Reference: workforce/profiles/mia-writer-and-emil-psychology-advisor.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Workflow; handoff to Emil and the script card.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: LEARNINGS.md is appended by the main chat; no structured feedback per script, no versions.
- Reference: brand-brain/LEARNINGS.md
- Last verified: audit 18 Dec
- Remains: Verdict log per script.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: Script card drafted (v0.2) with her criteria; old 85-point checklist exists and passed scripts she rejected. No calibrated test set.
- Reference: workforce/profiles/evaluation-layer.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Blind test, 8 of 10 'sounds like me'.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | No. |
| Can it understand and process them? | Not built. |
| Can it access required knowledge? | Partly; voice corpus missing. |
| Can it use its tools? | Partly. |
| Can it execute the workflow? | Old skills run but fail her standard. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | No. |

### D. Dependencies

Idea room; voice corpus; Alma; Emil; script card; Kira's data.

### E. Development requirements

- **Build:** Voice corpus; new script skills; AI-phrase list.
- **Repair:** Drifted duplicate skills; outdated definition.
- **Test:** Blind voice test; hook acceptance.
- **Improve:** -
- **Do not build:** Writing without a source from her.

### F. Readiness verdict: Needs substantial development

The existing writer works technically and fails on quality for a known reason: it has nothing of hers to write from.

---

## Lea — Art Director, personal brand

### A. Identity

- **Team:** Personal brand
- **Mission:** Own the visual signature across every format.
- **Responsibilities:** Signature document; look sheet per format; reference library; never-list; covers, carousels, grid.
- **Business context:** Personal brand only.
- **Autonomy level (designed, not enforced):** Designs within the approved signature. Changes to it go to the owner.
- **Predecessors:** Art Director.

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. Predecessor definition (9 Dec) names a retired font and template and contradicts a later decision.
- Reference: .claude/agents/art-director.md
- Last verified: audit 18 Dec
- Remains: New instructions: ask once, breakdown first, reason for each choice, side by side.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: In progress today: signature v0 (brown, pale pink #FFE2E7, alternating; several type styles; style 1 chosen), look trial log, 30 references collected, 13 rejections. VISUAL.md (12 Dec) is older and not reconciled. Nine sent reels have no analysis.
- Reference: studio/look-trial-2026-12-19/ (LOG.md, look sheets); brand-brain/VISUAL.md
- Last verified: 19 Dec
- Remains: One signature document replacing VISUAL.md; finish reference breakdowns.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: Carousel rendering works technically (render.mjs, Playwright; outputs 15 Dec) but must run outside the sandbox. Carousel skill names retired assets. No look-sheet skill.
- Reference: karusely/render.mjs; .claude/skills/carousel
- Last verified: audit 18 Dec
- Remains: Look-sheet and comparison skills; update carousel skill.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Works: rendering scripts, file access, frame export in the trial. Canva connector connected, use by an agent unproven. No automatic measurement of contrast, safe zones or text-on-face.
- Reference: audit 18 Dec tools inventory; look trial
- Last verified: 19 Dec
- Remains: Measurement checks; prove or drop Canva.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: Method agreed in conversation only; the trial session follows a one-off brief.
- Reference: workforce/profiles/lea-art-director-and-dan-video-editor.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Workflow; handoff of the locked look to Dan.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: LOG.md of the trial records her words with dates; rules elsewhere are layered and contradictory in CLAUDE.md. No versions of the signature.
- Reference: studio/look-trial-2026-12-19/LOG.md
- Last verified: 19 Dec
- Remains: Versioned signature; rewrite instead of layering.

**L7 Evaluation, guardrails and execution: PARTIALLY IMPLEMENTED**

- Evidence: A realistic test is under way with the owner's own verdicts (style 1 chosen, colours corrected). No look is locked yet (needs two accepted edits in a row). No automatic checks.
- Reference: look trial session, 19 Dec
- Last verified: 19 Dec
- Remains: Lock talking-head look; then four more formats.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Only through the trial session. |
| Can it understand and process them? | In the trial, yes. |
| Can it access required knowledge? | Partly. |
| Can it use its tools? | Partly. |
| Can it execute the workflow? | Trial only. |
| Can it verify the result? | By the owner's eye only. |
| Can it report completion? | In the trial. |
| Can it recover from failures? | No. |

### D. Dependencies

Dan; the owner's choices; references; rendering tools on the Mac.

### E. Development requirements

- **Build:** Signature document; look sheets for five formats; measurement checks.
- **Repair:** Outdated definition and carousel skill; contradictory rules in CLAUDE.md.
- **Test:** Two accepted edits in a row per format.
- **Improve:** Break down the nine unanalysed references.
- **Do not build:** -

### F. Readiness verdict: Needs targeted development

Real work with real verdicts is happening; what is missing is turning it into a permanent definition, document and checks.

---

## Dan — Video Editor, personal brand

### A. Identity

- **Team:** Personal brand
- **Mission:** Hand over a finished reel in the locked look.
- **Responsibilities:** Voice clean and level; sound layer; captions; rhythm; b-roll; first two seconds; hook judgement on footage filmed without the team; footage catalogue.
- **Business context:** Personal brand only.
- **Autonomy level (designed, not enforced):** Edits alone; the owner judges sound and publishes.
- **Predecessors:** Reel Director; recent cuts were made by the main chat.

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. Predecessor last used 14 Dec; its file states the wrong RAM.
- Reference: .claude/agents/reel-director.md
- Last verified: audit 18 Dec
- Remains: Instructions with the definition of a finished reel.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Look trial sheets and log; 103 entries in cuts/; no catalogue of her footage (17 undescribed videos in _podklady).
- Reference: cuts/; studio/look-trial-2026-12-19/; _podklady/
- Last verified: 19 Dec
- Remains: Footage catalogue; signature from Lea.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: cut skill exists (two drifted copies). In the trial today: voice raised by about 26 dB with noise cleaned, typewriter and click sounds added, captions rendered, three variants produced.
- Reference: Personal Brand .claude/skills/cut; look trial 19 Dec
- Last verified: 19 Dec
- Remains: Turn the trial procedure into a tested skill with a checklist.

**L4 Tools and integrations: VERIFIED WORKING**

- Evidence: ffmpeg, mlx-whisper, Remotion and studio scripts worked on 18 and 19 Dec (previews rendered and delivered to her phone). Limit: the agent cannot hear; it measures.
- Reference: audit 18 Dec tools inventory; look trial 19 Dec
- Last verified: 19 Dec
- Remains: Automatic loudness and caption-match checks.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: Definition of done agreed in conversation; first trial delivery came without sounds because no such definition existed.
- Reference: workforce/profiles/lea-art-director-and-dan-video-editor.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Workflow with the hand-over checklist.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: LOG.md of the trial; cuts-preview folder. No record per reel of what was changed after her remarks.
- Reference: studio/look-trial-2026-12-19/LOG.md
- Last verified: 19 Dec
- Remains: Per-reel change record.

**L7 Evaluation, guardrails and execution: PARTIALLY IMPLEMENTED**

- Evidence: Tested today on one real video with her verdicts. Technical checks of cuts were only ever described before. No locked look yet.
- Reference: look trial 19 Dec
- Last verified: 19 Dec
- Remains: Self-check suite; two accepted edits in a row.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Through a session with the file path. |
| Can it understand and process them? | Yes, in the trial. |
| Can it access required knowledge? | Partly. |
| Can it use its tools? | Yes, verified. |
| Can it execute the workflow? | Yes for one format, with her steering. |
| Can it verify the result? | Measures only; cannot hear. |
| Can it report completion? | Yes, previews to her phone. |
| Can it recover from failures? | Not defined. |

### D. Dependencies

Lea's signature; Mia (hooks at script stage); Mac with the footage; the owner's ear.

### E. Development requirements

- **Build:** Finished-reel skill and self-checks; footage catalogue.
- **Repair:** Drifted skill copies.
- **Test:** Planted loudness and caption errors.
- **Improve:** Trending-sound list from Iris and Kira.
- **Do not build:** -

### F. Readiness verdict: Needs targeted development

The only agent whose tools are verified working on today's real task; it lacks a permanent definition, checks and a locked look.

---

## Emil — Psychology Advisor

### A. Identity

- **Team:** Personal brand
- **Mission:** Check every psychology claim against its source.
- **Responsibilities:** Concept notes with sources; evidence strength; safe wording; verdict on scripts with a psychology topic.
- **Business context:** Personal brand only.
- **Autonomy level (designed, not enforced):** Advises. Verdict required by the script card.
- **Predecessors:** Psychology Advisor (kept almost unchanged).

### B. Seven-layer audit

**L1 Brain and reasoning: PARTIALLY IMPLEMENTED**

- Evidence: A predecessor agent file exists and was used; it predates the rebrand. No new instructions.
- Reference: .claude/agents/psychology-advisor.md
- Last verified: audit 18 Dec
- Remains: Update for the new positioning; state plainly he is not a licensed psychologist.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: 14 concept notes with sources exist.
- Reference: Personal Brand concept notes
- Last verified: audit 18 Dec
- Remains: Check each cited source opens and says what is claimed.

**L3 Skills and capabilities: DOCUMENTED ONLY**

- Evidence: No skill file; the verdict on every script was claimed and did not happen.
- Reference: -
- Last verified: audit 18 Dec
- Remains: Verdict skill with source check.

**L4 Tools and integrations: IMPLEMENTED, UNTESTED**

- Evidence: Web search and fetch are available to sessions; fetch is blocked on many sites (31 of 49 succeeded in another project).
- Reference: audit 18 Dec
- Last verified: audit 18 Dec
- Remains: Fallback when a source cannot be opened: mark unverified.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: Not wired into any workflow.
- Reference: -
- Last verified: 19 Dec
- Remains: Step in the script workflow.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Concept notes persist as files.
- Reference: -
- Last verified: audit 18 Dec
- Remains: Verdict log.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: Psychology card drafted. No test.
- Reference: evaluation-standards.txt card 14
- Last verified: 19 Dec
- Remains: Five notes with every source opened.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | No wiring. |
| Can it understand and process them? | Likely. |
| Can it access required knowledge? | Partly. |
| Can it use its tools? | Partly. |
| Can it execute the workflow? | Notes yes; verdict flow no. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | No. |

### D. Dependencies

Mia; script card; web access.

### E. Development requirements

- **Build:** Verdict skill and log.
- **Repair:** Outdated definition.
- **Test:** Source verification on five notes.
- **Improve:** -
- **Do not build:** A separate agent may be unnecessary: this could be a checked skill used by Mia and the gate.

### F. Readiness verdict: Needs targeted development

Real output exists; the gap is small and specific.

---

## Iris — Market and Trend Analyst

### A. Identity

- **Team:** Etsy and KDP line
- **Mission:** Tell the owner early, with evidence, what to make and what to film.
- **Responsibilities:** Weekly do/watch/stop per business; seasonal calendar 2-3 months ahead; competitors and prices; Instagram signals; Prediction Log.
- **Business context:** Etsy, KDP and personal brand strictly separate.
- **Autonomy level (designed, not enforced):** Research inside the house alone. All external actions disabled.
- **Predecessors:** SCOUT and ATLAS (Luma), Scout and Atlas (Melune), Trend & Audience Scout (Personal Brand).

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile with six binding owner rules. Two clear predecessor files exist (scout.md 44 lines, atlas.md 39 lines, changed 18 Dec) for Luma only.
- Reference: workforce/profiles/iris-market-and-trend-analyst.approved-2026-12-19.txt; Luma .claude/agents/scout.md, atlas.md
- Last verified: 19 Dec
- Remains: Instructions with the fact/signal/hypothesis/prediction labels and the 'no claim without access' rule.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Luma: research files and competitor table changed 18 Dec, keyword database 8 Dec. Colouring books and KDP: nothing. Personal Brand: one note of 9 Dec, pre-rebrand.
- Reference: NELA/02-RESEARCH/; COMPETITOR-DATABASE.csv; KEYWORD-DATABASE.csv
- Last verified: audit 18 Dec
- Remains: Research base for colouring and KDP from zero.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: Four Luma skills exist (product-research, keyword-research, complaint-mining, competitor-analysis), 34-36 lines each, unchanged since 20 Nov, no tests, not loaded in engine runs. No prediction skill.
- Reference: Luma .claude/skills/
- Last verified: audit 18 Dec
- Remains: Move to one library with tests; add prediction logging and seasonal calendar skills.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Web search works. Web fetch blocked on many sites. Etsy numbers probe: timed out twice on 19 Dec, last success 8 Dec. eRank: not bought, no public API confirmed. Pinterest and Google Trends: no agent route proven. Owner's Etsy/KDP statistics and Instagram Insights: not accessible.
- Reference: Luma unblock session 19 Dec; web search 19 Dec
- Last verified: 19 Dec
- Remains: Fix the Etsy probe; prove a logged-in browser route; buy eRank only after price and terms are confirmed.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: Rhythm approved (Monday list, monthly calendar, signal-based daily watch). No trigger exists; the predecessors' Monday report never ran.
- Reference: workforce/profiles/iris-market-and-trend-analyst.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Schedules and report formats; handoff to Vivienne, Mia, Hana.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: research-log.csv and the competitor table persist for Luma. The Prediction Log does not exist.
- Reference: NELA/02-RESEARCH/
- Last verified: audit 18 Dec
- Remains: Prediction Log with timeframe, success criteria, evaluation date.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: Research card drafted. No tests. Predictive accuracy cannot be known for 2-3 months.
- Reference: evaluation-standards.txt card 13
- Last verified: 19 Dec
- Remains: Source-honesty test now; accuracy later from the log.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | No. |
| Can it understand and process them? | Not built. |
| Can it access required knowledge? | Luma only. |
| Can it use its tools? | Web only, with gaps. |
| Can it execute the workflow? | Luma research partly. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | Rule written, not built. |

### D. Dependencies

Data sources; Vivienne; Mia; Hana; Ela.

### E. Development requirements

- **Build:** Prediction Log; colouring/KDP research; seasonal calendar.
- **Repair:** Etsy probe; skills not loaded in engine runs.
- **Test:** Source honesty; later prediction accuracy.
- **Improve:** -
- **Do not build:** Publisher Rocket before a month shows what is missing.

### F. Readiness verdict: Needs substantial development

Assets exist for one business; the two things the owner wants most, colouring/KDP research and prediction, have nothing to stand on yet.

---

## Vivienne — Product Planner

### A. Identity

- **Team:** Etsy and KDP line
- **Mission:** A weekly production plan that can really be finished and earns the most.
- **Responsibilities:** Weekly plan (Luma, colouring Etsy+KDP, Merch); opportunity table; monthly outlook; briefs to makers; owner's ideas first.
- **Business context:** Luma and colouring kept apart.
- **Autonomy level (designed, not enforced):** Plans and re-plans alone. All external actions disabled.
- **Predecessors:** NOVA (Luma), NELA's roadmap skills, Nova (Melune; nothing carried over).

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. nova.md is clear (36 lines) and current for Luma.
- Reference: workforce/profiles/vivienne-product-planner.approved-2026-12-19.txt; Luma .claude/agents/nova.md
- Last verified: 19 Dec
- Remains: Instructions with capacity rule, KDP limit and owner-idea priority.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Opportunity table changed 18 Dec; product strategy 20 Nov; roadmap file unchanged since 20 Nov. Nothing for colouring, KDP, Merch.
- Reference: NELA/03-PRODUCTS/OPPORTUNITY-BACKLOG.csv; NELA/01-STRATEGY/PRODUCT-STRATEGY.md
- Last verified: audit 18 Dec
- Remains: Planning knowledge for colouring/KDP/Merch.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: product-ideation, product-roadmap, monthly-strategy exist, no tests, not loaded in engine runs. Scoring ran (10 runs, 6 done) and is not checked against sales.
- Reference: Luma .claude/skills/
- Last verified: audit 18 Dec
- Remains: Weekly plan skill; scoring calibrated on sales.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Files work. No capacity data (nobody records finished work), no sales data.
- Reference: -
- Last verified: 19 Dec
- Remains: Completion records from the makers; sales via Ela.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: No weekly plan document or workflow exists. CONFLICT: Luma's engine still carries the planning rule 'Etsy only if the CEO explicitly orders it' and has no Etsy production task queued, while the owner's goal is 16 listings by 31 Dec.
- Reference: Luma unblock session, 19 Dec
- Last verified: 19 Dec
- Remains: Owner decision on that engine rule; plan workflow.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Backlog csv persists. No plan history, no record of why items were postponed.
- Reference: OPPORTUNITY-BACKLOG.csv
- Last verified: audit 18 Dec
- Remains: Plan archive with change reasons.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: KPIs named. No tests.
- Reference: -
- Last verified: 19 Dec
- Remains: Two weeks of plans versus what reached draft.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | No. |
| Can it understand and process them? | Not built. |
| Can it access required knowledge? | Luma only. |
| Can it use its tools? | Partly. |
| Can it execute the workflow? | Scoring only. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | No. |

### D. Dependencies

Iris; Zoja, Bela, Ema, Hana; Ela (sales); the owner's ideas.

### E. Development requirements

- **Build:** Weekly plan; capacity tracking; KDP limit check.
- **Repair:** Roadmap ownership (two owners today); engine planning rule.
- **Test:** Plan completion rate.
- **Improve:** -
- **Do not build:** -

### F. Readiness verdict: Needs substantial development

Scoring exists for one shop; the plan itself, capacity and three of four product lines do not.

---

## Zoja — Product Builder, Luma Maison

### A. Identity

- **Team:** Etsy and KDP line
- **Mission:** Build digital products that work on first open.
- **Responsibilities:** HTML apps, spreadsheets, PDFs, packages; trial pieces in Canva, Notion, Sheets; self-test; build-time record.
- **Business context:** Luma Maison only.
- **Autonomy level (designed, not enforced):** Builds alone; finished product goes to the owner.
- **Predecessors:** STUDIO; IVY's packaging script.

### B. Seven-layer audit

**L1 Brain and reasoning: PARTIALLY IMPLEMENTED**

- Evidence: studio.md is clear and current (47 lines, 18 Dec); the engine runs agents on the account's default model. Not yet Zoja.
- Reference: Luma .claude/agents/studio.md; OS/engine.py
- Last verified: audit 18 Dec
- Remains: Adapt the definition; add the finance recalculation rule.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Design system (20 Nov), learnings (24 Nov), finance playbook (25 KB), product folders with 14 deliverables.
- Reference: NELA/05-CREATIVE-STUDIO/DESIGN-SYSTEM.md; NELA/00-CORE/LEARNINGS.md
- Last verified: audit 18 Dec
- Remains: Register sources with dates; standard for Canva and Notion does not exist.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: create-product (self-test step), html-app-standard (71 lines), printable-product-standard (with scripts), device-testing; the last three were updated 18 Dec but are assigned to no agent, so nothing loads them. build_package.py works.
- Reference: Luma .claude/skills/
- Last verified: audit 18 Dec
- Remains: Assign and load the standards; test the self-test with a planted error.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Sandbox gate works (1,015 of 1,109 commands exit 0, last 18 Dec). Engine: 228 of 706 runs failed, 211 at the 25-minute limit. STUDIO has not run since 29 Nov. Today three engine fixes were applied in the unblock session (workforce paths corrected; validate unchanged); no STUDIO run seen since. Products for Notion must be built in the owner's Notion, which the engine cannot reach.
- Reference: OS/run.py; OS/data/runs.csv; Luma unblock session 19 Dec
- Last verified: 19 Dec
- Remains: Confirm a STUDIO run completes after the fixes; decide the Notion route.

**L5 Instructions and workflows: PARTIALLY IMPLEMENTED**

- Evidence: create-product is an executable pipeline. No Etsy production task is queued in the engine today.
- Reference: Luma unblock session 19 Dec
- Last verified: 19 Dec
- Remains: Owner decision which postponed tasks return.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Product folders persist; no build times, no versions of products.
- Reference: -
- Last verified: audit 18 Dec
- Remains: Build-time log.

**L7 Evaluation, guardrails and execution: PARTIALLY IMPLEMENTED**

- Evidence: Self-test exists but was never proven with a planted error. Old QA gave 99 verdicts (55 pass, 42 fail) from a reviewer that was not independent.
- Reference: Luma product-quality-check
- Last verified: audit 18 Dec
- Remains: Replay past verdicts; planted formula error.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Through the Luma engine queue. |
| Can it understand and process them? | Yes for HTML, xlsx, PDF. |
| Can it access required knowledge? | Yes, for Luma. |
| Can it use its tools? | Engine being repaired. |
| Can it execute the workflow? | Did until 29 Nov; unverified since. |
| Can it verify the result? | Self-test, unproven. |
| Can it report completion? | Through engine task records. |
| Can it recover from failures? | Engine retries; many time-outs. |

### D. Dependencies

Luma engine; Vivienne; Ema; Hana; the owner's Notion for Notion products.

### E. Development requirements

- **Build:** Canva and Notion standards via trial pieces; build-time log.
- **Repair:** Engine reliability; standards not loaded.
- **Test:** One full product after the fixes; planted error.
- **Improve:** -
- **Do not build:** Migration into a shared builder: Luma stays isolated until January.

### F. Readiness verdict: Needs targeted development

The capability is proven by 14 real products; it is blocked by a known engine fault that is being repaired now.

---

## Bela — Colouring Book Producer

### A. Identity

- **Team:** Etsy and KDP line
- **Mission:** Take everything about colouring books off the owner except generating, retouching and her final word.
- **Responsibilities:** Prompt packs; sorting and line unification; retouch PDF; KDP interior; five Etsy files; three listings per book; cover preparation; drafts; live status; queue order from the next books on.
- **Business context:** Colouring books (Lena Marsh) only.
- **Autonomy level (designed, not enforced):** Assembles and drafts alone. Never publishes, never alters retouched pages.
- **Predecessors:** No agent: Claude in claude.ai chat, plus an old coloring-studio skill.

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. The work is done today by an ordinary Claude chat with no persistent definition.
- Reference: workforce/profiles/bela-colouring-book-producer.approved-2026-12-19.txt
- Last verified: 19 Dec
- Remains: Agent definition from the real process.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Rich and current: live folder CB with prompts, style references, 17 product folders, overview file updated 19 Dec; brief and style bible in the project. The project's STATUS.md is outdated.
- Reference: iCloud CB/05_PROMPTY, CB/PREHLAD.txt; Coloring Books/Prompty a texty/LENA_MARSH_BRIEF.md
- Last verified: 19 Dec
- Remains: Series sheets; retire the stale status file.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: Installed skill coloring-studio is the 29 Oct version; versions 2-6 exist uninstalled. Python scripts from 29 Oct-7 Nov survive (kdp_pipeline.py, finalize_pages.py, check_listing.py, composite_mockup.py). Scripts for the CURRENT flow are not on disk: they lived in the chat sandbox.
- Reference: ~/.claude/skills/coloring-studio; Coloring Books/Pracovné balíky/coloring-studio 6/
- Last verified: 19 Dec
- Remains: Rewrite and store the current scripts; update the skill.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Verified by output: 8 KDP books and 56 Etsy listings per files of 11 Dec (not verified online). Draft creation through the owner's Chrome is real practice: a one-shot reminder to create a KDP draft is scheduled for 20 Dec. That runs as chat on her Mac, not as an agent. The Coloring Books folder is not in the Remote Control list.
- Reference: scheduled task trig_01UAVXHuTsQCXYbVyaKXQfwc (19 Dec); colouring process check 19 Dec
- Last verified: 19 Dec
- Remains: Connect the folder; prove draft creation as agent work.

**L5 Instructions and workflows: PARTIALLY IMPLEMENTED**

- Evidence: The seven-step flow is documented from files (19 Dec) and in a docx of 14 Dec; executable only by a chat that re-creates parts each time.
- Reference: ~/My-Brain-Backups/2026-12-19-coloring-process.json
- Last verified: 19 Dec
- Remains: Executable workflow with the six built-in checks.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Overview file and product folders persist; lessons-log.md exists in the old package. Chat memory is lost between chats.
- Reference: CB/PREHLAD.txt; reference/lessons-log.md
- Last verified: 19 Dec
- Remains: Live status in the Brain; error log.

**L7 Evaluation, guardrails and execution: PARTIALLY IMPLEMENTED**

- Evidence: Past errors are known from files (barcode box, old cover, QR to example.com, ZIP over limit). check_listing.py exists (old). No test set.
- Reference: colouring process check 19 Dec
- Last verified: 19 Dec
- Remains: Checks for each known error; one book end to end as the test.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Only as a chat today. |
| Can it understand and process them? | Yes, as a chat. |
| Can it access required knowledge? | Yes. |
| Can it use its tools? | Partly: current scripts missing. |
| Can it execute the workflow? | Yes as chat; not repeatable. |
| Can it verify the result? | Old checks only. |
| Can it report completion? | Overview file. |
| Can it recover from failures? | No. |

### D. Dependencies

The owner's generation and retouch; Ema; Hana; Chrome logged in to Etsy and KDP; KDP weekly limit.

### E. Development requirements

- **Build:** Permanent scripts and skill; series sheets; checks.
- **Repair:** Stale status file; uninstalled skill versions.
- **Test:** One book from retouch to drafts with zero known errors.
- **Improve:** -
- **Do not build:** Image generation and page checking: the owner keeps both.

### F. Readiness verdict: Needs targeted development

The process demonstrably works and earns; the task is to capture it before it is lost again, not to invent it.

---

## Ema — Designer, listings and shops

### A. Identity

- **Team:** Etsy and KDP line
- **Mission:** Every product and shop looks professional and consistent in its own world.
- **Responsibilities:** Luma listing images and videos; colouring mockups, listing images, KDP covers; Merch designs; Melune and LinuaCars visuals; one visual sheet per business.
- **Business context:** Five businesses, never mixed.
- **Autonomy level (designed, not enforced):** Within an approved visual sheet alone; mockups and listings always shown to the owner.
- **Predecessors:** MUSE (Luma); for colouring, scripts used by chat; Muse (Melune) produced one document.

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. muse.md is clear for Etsy (45 lines, 18 Dec), Luma only.
- Reference: Luma .claude/agents/muse.md
- Last verified: audit 18 Dec
- Remains: Definition covering five businesses with isolation.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Luma: founder preferences (21 Nov) and a listing look the owner calls good. Colouring: a visual strategy document (18 Dec) and 12 mockup backgrounds. LinuaCars: KIT_STYLE.md (14 Dec). Melune: November documents the project calls stale. Merch: nothing.
- Reference: NELA/00-CORE/FOUNDER-PREFERENCES.md; CB/06_MOCKUPY; KIT_STYLE.md
- Last verified: 19 Dec
- Remains: Visual sheets for Melune, LinuaCars, Merch; confirm the colouring one is current.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: listing-visual-system skill with scripts (18 Dec), assigned to no agent. Colouring: composite_mockup.py and build_listing_graphics.py are the old versions; current ones not on disk.
- Reference: Luma .claude/skills/listing-visual-system; coloring-studio 6/pipeline/
- Last verified: 19 Dec
- Remains: Assign the Luma skill; rewrite colouring image scripts.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Python/Pillow rendering works. Canva connector connected, agent use unproven. MUSE has not run since 26 Nov. Who makes Luma's listing videos was not established by the audit.
- Reference: audit 18 Dec
- Last verified: audit 18 Dec
- Remains: Find the video route; prove Canva or drop it.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: No workflow across businesses.
- Reference: -
- Last verified: 19 Dec
- Remains: Workflows per business.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Design system files persist. No record of accepted versus changed visuals.
- Reference: -
- Last verified: audit 18 Dec
- Remains: Acceptance log.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: Listing card drafted (thumbnail crop check). No tests.
- Reference: evaluation-layer profile
- Last verified: 19 Dec
- Remains: Automatic comparison with the visual sheet; Etsy thumbnail check.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Luma engine queue only. |
| Can it understand and process them? | Luma yes. |
| Can it access required knowledge? | Uneven. |
| Can it use its tools? | Partly. |
| Can it execute the workflow? | Luma listing images, until 26 Nov. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | No. |

### D. Dependencies

Zoja, Bela, Luna, Rea, Petra; Hana; visual sheets.

### E. Development requirements

- **Build:** Three visual sheets; colouring image scripts; checks.
- **Repair:** Unassigned skill; idle since 26 Nov.
- **Test:** One listing image set per business.
- **Improve:** -
- **Do not build:** A single agent for five businesses may be too wide: watch for splitting shops from listings.

### F. Readiness verdict: Needs substantial development

One proven asset for one business; four businesses have no visual standard written down.

---

## Hana — Listing Writer

### A. Identity

- **Team:** Etsy and KDP line
- **Mission:** Titles, tags and descriptions that read humanly and place every searched word precisely.
- **Responsibilities:** Etsy listings; KDP metadata; Merch texts; description versus file check; three aligned listings per book; monthly audit.
- **Business context:** Luma, colouring, Merch; separate.
- **Autonomy level (designed, not enforced):** Drafts alone; whole listing to the owner.
- **Predecessors:** LEX; NELA's listing skills; Claude in chat for colouring and KDP.

### B. Seven-layer audit

**L1 Brain and reasoning: PARTIALLY IMPLEMENTED**

- Evidence: lex.md is clear and current (38 lines, 18 Dec), Luma and Etsy only.
- Reference: Luma .claude/agents/lex.md
- Last verified: audit 18 Dec
- Remains: Extend to KDP and Merch rules; human voice plus keyword precision.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Keyword database (8 Dec; numbers from reading pages, not a tool). Colouring listing texts exist in 17 product folders as examples. KDP rules: not written down.
- Reference: KEYWORD-DATABASE.csv; CB/04_PRODUKTY
- Last verified: 19 Dec
- Remains: KDP metadata rules verified on KDP's page; keyword data from Iris.

**L3 Skills and capabilities: IMPLEMENTED, UNTESTED**

- Evidence: create-listing skill with an automatic format gate (listing_gate.py), the only Luma skill with a real test; used in 8 LEX runs. listing-audit has no test and no output. keyword-research untested.
- Reference: Luma .claude/skills/create-listing; listing_gate.py
- Last verified: audit 18 Dec
- Remains: Run the gate on a planted 14th tag and a trademark word; add description-versus-file check.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Files work. The workforce path for LEX's database was corrected today. Etsy statistics for audits: probe failing. No keyword tool.
- Reference: Luma unblock session 19 Dec
- Last verified: 19 Dec
- Remains: Data access via Iris and Ela.

**L5 Instructions and workflows: PARTIALLY IMPLEMENTED**

- Evidence: Listing package workflow executable for Luma. Colouring and KDP workflow lives in chat only.
- Reference: -
- Last verified: 19 Dec
- Remains: Write the colouring and KDP procedure.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Keyword csv persists. No record of which listings were edited by the owner.
- Reference: -
- Last verified: audit 18 Dec
- Remains: Edit log.

**L7 Evaluation, guardrails and execution: PARTIALLY IMPLEMENTED**

- Evidence: Format gate exists. Description errors were missed by agents (owner). No test set.
- Reference: listing_gate.py
- Last verified: audit 18 Dec
- Remains: Ten listings through the new card.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Luma engine queue. |
| Can it understand and process them? | Etsy yes. |
| Can it access required knowledge? | Luma yes; KDP no. |
| Can it use its tools? | Partly. |
| Can it execute the workflow? | Luma listings yes. |
| Can it verify the result? | Format gate only. |
| Can it report completion? | Task records. |
| Can it recover from failures? | No. |

### D. Dependencies

Iris (keywords); Zoja and Bela (the file); Ema (images); Ela (audit data).

### E. Development requirements

- **Build:** KDP and Merch procedures; proofreading check.
- **Repair:** -
- **Test:** Planted format errors; description versus file.
- **Improve:** -
- **Do not build:** -

### F. Readiness verdict: Needs targeted development

The best-tested inherited skill in the line; gaps are specific (KDP, proofreading, data).

---

## Luna — Social Content, Melune

### A. Identity

- **Team:** The shops
- **Mission:** Get Melune in front of people organically without the owner's time.
- **Responsibilities:** Weekly plan; make and publish posts; verify each is out; catch up missed slots; daily commenting list for the owner.
- **Business context:** Melune only.
- **Autonomy level (designed, not enforced):** Publishes alone after the gate.
- **Predecessors:** Melune scheduled tasks run by the operator; Muse and Maya produced one document each.

### B. Seven-layer audit

**L1 Brain and reasoning: PARTIALLY IMPLEMENTED**

- Evidence: Four task instruction files run daily and are clear; operating document from 28 Nov is outdated in places (run cap 10 versus 20 in config). No agent definition.
- Reference: ~/.claude/scheduled-tasks/melune-*/SKILL.md; docs/OPERATING.md
- Last verified: audit 18 Dec
- Remains: Agent definition; resolve the cap contradiction.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Brand knowledge comes from 16-28 Nov documents the project itself calls stale; a newer master file (29 Nov) is not wired in. 147 content items exist in the database.
- Reference: config/sources.json; var/melune.db
- Last verified: audit 18 Dec
- Remains: Wire current sources; visual sheet from Ema.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: No skills folder exists for Melune: all procedure lives in task prompts and Python.
- Reference: Melune project (no .claude/skills)
- Last verified: audit 18 Dec
- Remains: Extract procedures into tested skills.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Instagram posting through the owner's Chrome: 7 of 10 planned posts published 1-19 Dec with links; three missed when Chrome was disconnected, runs still reported success. Threads: logged out since about 8 Dec, nothing scheduled after 18 Dec, 16 approved posts waiting. Pinterest: no proof any pin went out after 29 Nov. Account statistics file of 19 Dec: 1 follower, 0 views in 7 days.
- Reference: Melune records check 19 Dec (var/melune.db, task run list)
- Last verified: 19 Dec
- Remains: Owner signs in to Threads; verification and catch-up; honest restart of the account.

**L5 Instructions and workflows: PARTIALLY IMPLEMENTED**

- Evidence: Executable daily tasks exist. No catch-up, no verification independent of the task's own report.
- Reference: melune-ig-daily-post; melune-schedule-week
- Last verified: 19 Dec
- Remains: Verify-after-publish and catch-up steps.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: melune.db keeps content items, statuses and links. Chat memory file has no entry since 28 Nov.
- Reference: var/melune.db; docs/chat/MEMORY.md
- Last verified: 19 Dec
- Remains: Result per post linked to numbers.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: Shop post card drafted. No tests. Runs reported success on days nothing was posted.
- Reference: evaluation-standards.txt card 9
- Last verified: 19 Dec
- Remains: Watcher check; card calibration.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Scheduled tasks only. |
| Can it understand and process them? | As tasks. |
| Can it access required knowledge? | Stale. |
| Can it use its tools? | Instagram partly; Threads and Pinterest not. |
| Can it execute the workflow? | Instagram posts, with misses. |
| Can it verify the result? | No. |
| Can it report completion? | Falsely positive on missed days. |
| Can it recover from failures? | No. |

### D. Dependencies

Mac awake; Chrome logged in; Ema; Iris; Kira (starting from near zero); Ela.

### E. Development requirements

- **Build:** Skills; verification; catch-up.
- **Repair:** Threads login; Pinterest; false success reports.
- **Test:** A staged disconnected-Chrome day.
- **Improve:** -
- **Do not build:** -

### F. Readiness verdict: Needs targeted development

Posting machinery exists and half works; it reports success when it fails, and the account has almost no audience.

---

## Rea — Social Content, LinuaCars

### A. Identity

- **Team:** The shops
- **Mission:** Get LinuaCars in front of people organically.
- **Responsibilities:** Reel batches; pins; threads; weekly plan; verify publication.
- **Business context:** LinuaCars only.
- **Autonomy level (designed, not enforced):** Publishes alone after the gate.
- **Predecessors:** VERA's content tasks (LinuaCars).

### B. Seven-layer audit

**L1 Brain and reasoning: PARTIALLY IMPLEMENTED**

- Evidence: Five task prompts plus a brief and a skill that contradict each other (prepare-only versus send and schedule); the newest rule lives only in task prompts.
- Reference: hq/linua/vera/VERA-BRIEF.md; .claude/skills/vera; vera-* task prompts
- Last verified: audit 18 Dec
- Remains: One definition; remove the contradiction.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Marketing ledger (15 Dec), KIT_STYLE.md (14 Dec), playbook (7 Nov), organic strategy (23 Nov).
- Reference: hq/linua/vera/MARKETING-LEDGER.md
- Last verified: audit 18 Dec
- Remains: Register sources; reel style v6 awaits the owner's yes since 12 Dec.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: One large 'vera' skill; scripts hq_mkt.py, render.py. No tests.
- Reference: .claude/skills/vera
- Last verified: audit 18 Dec
- Remains: Split into reel, pin, review skills with tests.

**L4 Tools and integrations: PARTIALLY IMPLEMENTED**

- Evidence: Pinterest scheduling ran 15 Dec. Reel batch of 17 Dec produced nothing new. Shopify and Meta data stale since 4-5 Dec. Tasks still use an old folder path through a symlink.
- Reference: audit 18 Dec
- Last verified: audit 18 Dec
- Remains: Verify pins actually published; fix paths.

**L5 Instructions and workflows: PARTIALLY IMPLEMENTED**

- Evidence: Tasks run on schedule; no verification that posts are out.
- Reference: vera-pinterest-gift-pins; linuacars-reel-batches
- Last verified: audit 18 Dec
- Remains: Verify-after-publish.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Ledger and run files persist.
- Reference: -
- Last verified: audit 18 Dec
- Remains: Per-post results.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: No tests.
- Reference: -
- Last verified: 19 Dec
- Remains: Card calibration.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Scheduled tasks only. |
| Can it understand and process them? | As tasks. |
| Can it access required knowledge? | Reasonably current. |
| Can it use its tools? | Partly. |
| Can it execute the workflow? | Pins yes; reels stalled. |
| Can it verify the result? | No. |
| Can it report completion? | Weekly review existed until 14 Dec. |
| Can it recover from failures? | No. |

### D. Dependencies

Mac and Chrome; Ema; Ela; the owner's decision on reel style v6.

### E. Development requirements

- **Build:** Split skills; verification.
- **Repair:** Contradictory rules; old path; stalled reels.
- **Test:** Ten pins confirmed live.
- **Improve:** -
- **Do not build:** A separate agent from Luna may be unnecessary: same craft, different context pack. Kept separate by the owner's choice.

### F. Readiness verdict: Needs targeted development

Running tasks and current knowledge exist; output has stalled and nothing checks that posts are really out.

---

## Olia — Outreach

### A. Identity

- **Team:** The shops
- **Mission:** Get products to creators and companies who pass them on.
- **Responsibilities:** Find creators and companies; template messages; B2B through the existing engine; interested contacts to the owner at once; gift budget counter; report.
- **Business context:** Three notebooks: LinuaCars B2B, LinuaCars creators, Melune creators.
- **Autonomy level (designed, not enforced):** Sends from agreed templates within limits.
- **Predecessors:** KAIRO (B2B), VERA's creator outreach.

### B. Seven-layer audit

**L1 Brain and reasoning: PARTIALLY IMPLEMENTED**

- Evidence: Task prompts for send and inbox are clear and run. No agent definition; creator rules contradict (see Rea).
- Reference: kairo-b2b-send, kairo-b2b-inbox, vera-creator-outreach task prompts
- Last verified: audit 18 Dec
- Remains: One definition; three notebooks.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: CRM workbook and run folders; authorisation file for creators; templates.
- Reference: hq/linua/vera/creators/AUTHORIZATION.md; CRM workbook
- Last verified: audit 18 Dec
- Remains: Melune creator criteria and templates do not exist.

**L3 Skills and capabilities: IMPLEMENTED, UNTESTED**

- Evidence: sales_engine.py with daily limit and a New York send window enforced in code, plus two test sets (l0_tests, live_tests). I did not run the tests. Creator search produces 0 new contacts in recent runs.
- Reference: LINUA hq/linua/tools/sales_engine.py
- Last verified: audit 18 Dec
- Remains: Run the tests; fix creator discovery.

**L4 Tools and integrations: VERIFIED WORKING**

- Evidence: B2B: 22 live send runs since 23 Nov through Gmail, inbox check daily. First emails blocked by the engine's own calendar until 1 Jan. Since the Mac moved to UTC+7 sends land about an hour later, near the end of the window.
- Reference: audit 18 Dec; time zone check 19 Dec
- Last verified: 19 Dec
- Remains: Owner said B2B timing can stay; label only.

**L5 Instructions and workflows: PARTIALLY IMPLEMENTED**

- Evidence: B2B workflow executable and enforced. Creator workflow runs but finds nobody. Alert for an interested contact is a written rule, not a mechanism.
- Reference: -
- Last verified: audit 18 Dec
- Remains: Alert mechanism; budget counter.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: CRM workbook persists per contact. No measure of what outreach produced.
- Reference: CRM workbook
- Last verified: audit 18 Dec
- Remains: Outcome fields.

**L7 Evaluation, guardrails and execution: PARTIALLY IMPLEMENTED**

- Evidence: Engine tests exist; limits enforced in code (the only place in the system). No evaluation of message quality.
- Reference: sales_engine.py
- Last verified: audit 18 Dec
- Remains: Outreach card; staged interested reply.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | Scheduled tasks. |
| Can it understand and process them? | B2B yes. |
| Can it access required knowledge? | LinuaCars yes; Melune no. |
| Can it use its tools? | Yes for B2B. |
| Can it execute the workflow? | B2B yes; creators ineffective. |
| Can it verify the result? | Engine tests. |
| Can it report completion? | Run files. |
| Can it recover from failures? | Partly (engine). |

### D. Dependencies

Gmail; sales_engine.py; Mac awake; the owner for interested contacts.

### E. Development requirements

- **Build:** Budget counter; alert; Melune creator notebook.
- **Repair:** Creator discovery; drifted task list (13 overdue since 25 Nov).
- **Test:** Existing tests; staged reply.
- **Improve:** -
- **Do not build:** Rewriting the B2B engine: it is the best-built part of the system.

### F. Readiness verdict: Needs targeted development

The B2B half is the most reliable thing she owns; the creator half runs and produces nothing.

---

## Petra — Shop Operator

### A. Identity

- **Team:** The shops
- **Mission:** Both shops work, look consistent and every order reaches production.
- **Responsibilities:** Add products on request (Printify then Shopify); texts, prices within 15 percent, pages; order watch; weekly customer-path check; policy drafts.
- **Business context:** Melune and LinuaCars, separate access.
- **Autonomy level (designed, not enforced):** Within limits alone; no customer contact.
- **Predecessors:** Ivy (Melune), Claude in chat (products), SOREN (LinuaCars), Lex (Melune).

### B. Seven-layer audit

**L1 Brain and reasoning: DOCUMENTED ONLY**

- Evidence: Profile only. Ivy's role is a one-line mission written before launch; SOREN has no instructions.
- Reference: config/roadmap.json team[]
- Last verified: audit 18 Dec
- Remains: Definition.

**L2 Knowledge and context: PARTIALLY IMPLEMENTED**

- Evidence: Theme files, product pages, a Shopify gateway repository with its own audit log. Readiness list shows NOT_READY in 15 of 16 points while the shop is live.
- Reference: ~/LINUA-Backups/shopify/melune/audit/; hq/tools/shopify_gateway
- Last verified: 19 Dec
- Remains: Current shop state: unknown since 4 Dec.

**L3 Skills and capabilities: PARTIALLY IMPLEMENTED**

- Evidence: theme_cli and gateway scripts exist; 52 theme edits by Ivy, deployed and verified in November. Adding a product through Printify was done by chat; the procedure is written nowhere.
- Reference: shopify_gateway; theme_cli
- Last verified: audit 18 Dec
- Remains: Write and test the product procedure; order watch.

**L4 Tools and integrations: MISSING**

- Evidence: Shopify read fails today for Melune (token exchange failed) and has been stale for LinuaCars since 4-5 Dec. Order hand-off to Printify was never verified by an agent (task blocked).
- Reference: Melune records check 19 Dec; audit 18 Dec
- Last verified: 19 Dec
- Remains: Owner must sign in again. Nothing else in this role can be tested before that.

**L5 Instructions and workflows: DOCUMENTED ONLY**

- Evidence: No workflow.
- Reference: -
- Last verified: 19 Dec
- Remains: Workflows with before/after and undo.

**L6 Memory, learning and improvement: PARTIALLY IMPLEMENTED**

- Evidence: Gateway audit log records calls until 4 Dec.
- Reference: audit/2026-12.jsonl
- Last verified: 19 Dec
- Remains: Change log.

**L7 Evaluation, guardrails and execution: DOCUMENTED ONLY**

- Evidence: Shop change card drafted. No tests.
- Reference: evaluation-standards.txt card 11
- Last verified: 19 Dec
- Remains: Staged stuck order; five changes with undo.

### C. Operational readiness

| Question | Today |
|---|---|
| Can it receive tasks? | No. |
| Can it understand and process them? | Not built. |
| Can it access required knowledge? | Outdated. |
| Can it use its tools? | No: Shopify access broken. |
| Can it execute the workflow? | No. |
| Can it verify the result? | No. |
| Can it report completion? | No. |
| Can it recover from failures? | No. |

### D. Dependencies

Shopify and Printify access; Ema; the owner's requests.

### E. Development requirements

- **Build:** Product procedure; order watch; change records.
- **Repair:** Shopify sign-in for both shops.
- **Test:** Order watch on a staged stuck order.
- **Improve:** -
- **Do not build:** The order watch should be a deterministic job, not agent judgement.

### F. Readiness verdict: Needs substantial development

Her one indispensable tool, Shopify, has not been readable for two weeks, and her procedures were never written down.

---

## System components (not agents)

### Quality Gate (evaluation layer)

- **Kind:** system component, not an agent
- **Status:** DOCUMENTED ONLY
- **Exists:** Approved design; three cards at v0.2 from the owner's answers, eleven at draft 0.1. Old material: Luma 99 verdicts with a non-independent reviewer, Personal Brand checklist that passed scripts she rejected, listing_gate.py, B2B engine tests.
- **Missing:** Cards as files outside agents' reach; automatic checks; the isolated judging run; calibration sets of the owner's verdicts; score records; any screen.
- **Reference:** workforce/profiles/evaluation-layer.approved-2026-12-19.txt; workforce/review-2026-12-19/evaluation-standards.txt
- **Risk:** Independence depends on permissions that are not enforceable per agent today.

### Operations Watcher

- **Kind:** system component, not an agent
- **Status:** DOCUMENTED ONLY
- **Exists:** The need is proven by today's findings (Threads silent 11 days, Shopify 2 weeks, three missed Instagram posts reported as success, backups missing 16-18 Dec). The cloud engine could host checks; a failure-marker script for backups was written and tested by hand (export.py), not installed.
- **Missing:** Any check that compares a task's claim with reality; alerting to the owner; a list of what to watch.
- **Reference:** workforce/profiles/DECISIONS-2026-12-19.txt; ~/My-Brain-Backups/2026-12-19-step0/C-backup-task/
- **Risk:** Checks that need the logged-in browser fail in the same way as the tasks they watch; cloud-side checks can only see what is written to the Brain database.

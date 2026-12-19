#!/usr/bin/env python3
"""Builds the nine readiness-audit documents from data_agents.py and the 18 Dec audit files. Read-only inputs."""
import json, os, collections
from data_agents import AGENTS, COMPONENTS
H = os.path.dirname(os.path.abspath(__file__)); W = os.path.dirname(H)
AUD = os.path.join(W, "audit-2026-12-18")
NAME = {"VW":"VERIFIED WORKING","IU":"IMPLEMENTED, UNTESTED","PI":"PARTIALLY IMPLEMENTED","DO":"DOCUMENTED ONLY","MI":"MISSING","NA":"NOT APPLICABLE"}
LAY = ["Brain and reasoning","Knowledge and context","Skills and capabilities","Tools and integrations","Instructions and workflows","Memory, learning and improvement","Evaluation, guardrails and execution"]
def w(fn, lines): open(os.path.join(H, fn), "w").write("\n".join(lines).rstrip() + "\n")
HEAD = ["> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.",
        "> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.", ""]

# ---------- 3 matrix ----------
cnt = collections.Counter(); per_layer = [collections.Counter() for _ in LAY]
for a in AGENTS:
    for i, l in enumerate(a["layers"]): cnt[l["status"]] += 1; per_layer[i][l["status"]] += 1
m = ["# 3. Seven-layer coverage matrix", ""] + HEAD
m += ["| Agent | " + " | ".join(f"L{i+1}" for i in range(7)) + " | Verdict |", "|---|" + "---|"*8]
for a in AGENTS:
    m.append(f"| **{a['name']}** ({a['role'].split(',')[0]}) | " + " | ".join(l["status"] for l in a["layers"]) + f" | {a['verdict']} |")
m += ["", "Legend: VW verified working · IU implemented, untested · PI partially implemented · DO documented only · MI missing.", "",
      "Layers: " + "; ".join(f"L{i+1} {n}" for i, n in enumerate(LAY)) + ".", "", "## Count per layer (18 agents)", "",
      "| Layer | VW | IU | PI | DO | MI |", "|---|---|---|---|---|---|"]
for i, n in enumerate(LAY):
    c = per_layer[i]; m.append(f"| L{i+1} {n} | {c['VW']} | {c['IU']} | {c['PI']} | {c['DO']} | {c['MI']} |")
tot = sum(cnt.values())
m += ["", f"All 126 cells: verified working {cnt['VW']}, implemented untested {cnt['IU']}, partially implemented {cnt['PI']}, documented only {cnt['DO']}, missing {cnt['MI']}.", "",
      "The two verified-working cells are both tools: Dan's editing tools (proved on a real video today) and Olia's B2B sending (22 live runs). No agent has a verified-working reasoning design, skill set, workflow, memory or evaluation."]
w("3-seven-layer-coverage-matrix.md", m)
json.dump([{ "agent":a["name"], "role":a["role"], "verdict":a["verdict"], "layers":[{"layer":LAY[i], **l} for i,l in enumerate(a["layers"])]} for a in AGENTS],
          open(os.path.join(H,"seven-layer-matrix.json"),"w"), ensure_ascii=False, indent=1)

# ---------- 2 cards ----------
c = ["# 2. Individual agent audit cards", ""] + HEAD
for a in AGENTS:
    c += [f"## {a['name']} — {a['role']}", "", "### A. Identity", "",
          f"- **Team:** {a['team']}", f"- **Mission:** {a['mission']}", f"- **Responsibilities:** {a['resp']}", f"- **Business context:** {a['context']}",
          f"- **Autonomy level (designed, not enforced):** {a['autonomy']}", f"- **Predecessors:** {a['pred']}", "", "### B. Seven-layer audit", ""]
    for i, l in enumerate(a["layers"]):
        c += [f"**L{i+1} {LAY[i]}: {NAME[l['status']]}**", "", f"- Evidence: {l['evidence']}", f"- Reference: {l['ref']}", f"- Last verified: {l['verified']}", f"- Remains: {l['remaining']}", ""]
    r = a["ready"]
    c += ["### C. Operational readiness", "", "| Question | Today |", "|---|---|",
          f"| Can it receive tasks? | {r['receive']} |", f"| Can it understand and process them? | {r['understand']} |", f"| Can it access required knowledge? | {r['knowledge']} |",
          f"| Can it use its tools? | {r['tools']} |", f"| Can it execute the workflow? | {r['execute']} |", f"| Can it verify the result? | {r['verify']} |",
          f"| Can it report completion? | {r['report']} |", f"| Can it recover from failures? | {r['recover']} |", "",
          "### D. Dependencies", "", a["deps"], "", "### E. Development requirements", "",
          f"- **Build:** {a['build']}", f"- **Repair:** {a['repair']}", f"- **Test:** {a['test']}", f"- **Improve:** {a['improve']}", f"- **Do not build:** {a['skip']}", "",
          f"### F. Readiness verdict: {a['verdict']}", "", a["why"], "", "---", ""]
c += ["## System components (not agents)", ""]
for k in COMPONENTS:
    c += [f"### {k['name']}", "", f"- **Kind:** {k['kind']}", f"- **Status:** {k['status']}", f"- **Exists:** {k['exists']}", f"- **Missing:** {k['missing']}", f"- **Reference:** {k['ref']}", f"- **Risk:** {k['risk']}", ""]
w("2-individual-agent-audit-cards.md", c)

# ---------- 4 skills & knowledge ----------
skills = json.load(open(os.path.join(AUD, "skills.json"))); know = json.load(open(os.path.join(AUD, "knowledge.json")))
OWN = {"weekly-intelligence":"Iris","monthly-strategy":"Vivienne","listing-audit":"Hana / Ela","shop-review":"Ela","create-listing":"Hana","create-product":"Zoja","product-quality-check":"Quality Gate (becomes a card)","product-ideation":"Vivienne","product-research":"Iris","product-roadmap":"Vivienne","keyword-research":"Iris / Hana","competitor-analysis":"Iris","complaint-mining":"Iris","device-testing":"Zoja","html-app-standard":"Zoja","printable-product-standard":"Zoja","listing-visual-system":"Ema","ceo-brief":"Sofia","weekly-business-review":"Ela","instruction-review":"Development layer","reel":"Mia","cut":"Dan","carousel":"Lea / Mia","weekly-plan":"Alma","trend-report":"Iris","content-principles":"Mia","vera":"Rea / Olia (split)","refresh-hq":"Ela (job)","coloring-studio":"Bela","frontend-design":"Ema"}
def sk_list(x):
    if isinstance(x, dict):
        out = []
        for v in x.values():
            if isinstance(v, list): out += [i for i in v if isinstance(i, dict)]
        return out
    return [i for i in x if isinstance(i, dict)]
SK = sk_list(skills)
s = ["# 4. Skills and knowledge inventory", ""] + HEAD
s += ["## Headline", "", "- There is **no skill library**. Skills sit in each project's own folders; several exist twice and have drifted apart.",
      "- **One** inherited skill has a real automated test that is known to be used (`create-listing` with `listing_gate.py`). The B2B engine has two test sets I did not run.",
      "- Melune has **no skills at all**; its procedures live in task prompts and Python code.",
      "- The scripts for the current colouring-book flow are **not on disk**.",
      "- No skill is version-controlled in a way that allows comparison or rollback: Luma has 344 uncommitted paths, Personal Brand has no git.", "",
      "## Skills found by the 18 December audit, with their intended new owner", "", "| Skill | Where | Lines | Test | Status | New owner |", "|---|---|---|---|---|---|"]
def g(d,*ks):
    for k in ks:
        if k in d and d[k] not in (None,""): return d[k]
    return ""
seen=set()
for x in SK:
    n = str(g(x,"name","skill"));
    if not n or n in seen: continue
    seen.add(n)
    test = str(g(x,"tests","test")); t = test.lower()
    st = "IMPLEMENTED, UNTESTED" if ("gate" in t or "script" in t) else ("PARTIALLY IMPLEMENTED" if "check" in t or "self" in t else "IMPLEMENTED, UNTESTED" if n in("create-listing",) else "PARTIALLY IMPLEMENTED")
    if "none" in t or not t: st = "PARTIALLY IMPLEMENTED (text only, no test)"
    s.append(f"| {n} | {str(g(x,'hq','scope','location','where'))[:40]} | {g(x,'lines')} | {test[:40] or 'none'} | {st} | {OWN.get(n,'unassigned')} |")
s += ["", "Added on 19 December from read-only checks:", "",
      "| Skill or script | Where | Status | New owner |", "|---|---|---|---|",
      "| coloring-studio (29 Oct version installed; versions 2-6 not installed) | ~/.claude/skills/coloring-studio | PARTIALLY IMPLEMENTED (outdated) | Bela |",
      "| kdp_pipeline.py, finalize_pages.py, sort_batch.py, check_listing.py, composite_mockup.py | Coloring Books/Pracovné balíky/coloring-studio 6/ | IMPLEMENTED, UNTESTED (old flow) | Bela, Ema |",
      "| Current colouring scripts (line unification, retouch PDF, nine listing images) | not on disk | MISSING | Bela |",
      "| sales_engine.py with l0_tests and live_tests | LINUA hq/linua/tools/ | IMPLEMENTED, UNTESTED by this audit; 22 live runs | Olia |",
      "| Melune posting and scheduling procedures | task prompts and Python only | PARTIALLY IMPLEMENTED | Luna |",
      "| Reel edit procedure of today's trial (voice level, sounds, captions) | one-off session, not saved as a skill | PARTIALLY IMPLEMENTED | Dan, Lea |", "",
      "## Skills every agent needs that do not exist", "",
      "Routing and handoff (Sofia) · decision cards (Sofia) · idea triage (Sofia, Alma) · report with recomputation (Ela) · leading-number collection (Ela) · weekly content plan on the new positioning (Alma) · reel breakdown and experiment (Kira) · source-first script and hook gate (Mia) · look sheet and comparison (Lea) · finished-reel checklist (Dan) · verdict with source check (Emil) · prediction log and seasonal calendar (Iris) · weekly production plan with capacity (Vivienne) · Canva and Notion product standards (Zoja) · KDP metadata (Hana) · verify-after-publish and catch-up (Luna, Rea) · budget counter and interested-contact alert (Olia) · Printify product procedure and order watch (Petra).", "",
      "## Knowledge: what exists and how fresh", "", "| Business | What exists | Freshness | Gap |", "|---|---|---|---|",
      "| Luma Maison | research files, competitor table, keyword database, design system, founder preferences, finance playbook, product strategy, opportunity table | research 18 Dec; strategy and design 20-21 Nov | roadmap stale since 20 Nov; launch date conflict noted in the audit |",
      "| Colouring books | live work folder with prompts, style references, 17 product folders, overview updated 19 Dec; brief; style bible (old package) | current | project STATUS.md outdated; no series sheets; no market research at all |",
      "| Personal brand | brand profile 17 Dec; learnings 18 Dec; 30 references and 13 rejections collected 19 Dec; look trial log | current but unread by agents | all seven agent files predate the rebrand; no voice corpus; rules layered and contradictory |",
      "| LinuaCars | marketing ledger 15 Dec; kit style 14 Dec; playbook 7 Nov; CRM workbook; numbers 15 Dec | mostly current | shop and ad data frozen at 4-5 Dec |",
      "| Melune | documents of 16-28 Nov; content database with 147 items | stale by the project's own statement | newer master file not wired in; shop state unknown since 4 Dec |",
      "| Merch on Demand | nothing found | - | everything |",
      "| House-wide | Brain database: 22 items, Library documents incl. six business profiles from the owner's interviews, 10 memory facts | 18-19 Dec | today's decisions exist only as a repository text file |", "",
      "No knowledge source registry exists: nothing records owner, date or approval of a source, and nothing detects contradictions.", "",
      f"Knowledge files listed by the 18 December audit: {len(know) if isinstance(know,list) else sum(len(v) for v in know.values() if isinstance(v,list))} entries (see audit-2026-12-18/knowledge.json)."]
w("4-skills-and-knowledge-inventory.md", s)

# ---------- 5 tools ----------
t = ["# 5. Tools and integration inventory", ""] + HEAD
t += ["| Tool or integration | State today | Evidence | Last verified | Needed by |", "|---|---|---|---|---|",
 "| Claude sessions on the Mac (four connected folders) | VERIFIED WORKING, with a limit | Sessions start and report; every write and many reads stop at a permission prompt, and routed requests are treated as peer messages needing the owner's yes | 19 Dec | all |",
 "| Mac folders for Melune, Coloring Books, Merch, Far Found, CapCut Kit | MISSING from the Remote Control list | Reached today only through the Linua folder or a no-folder session | 19 Dec | Luna, Petra, Bela, Ema |",
 "| My Brain database (read and write) | VERIFIED WORKING | Reads today; writes on 18-19 Dec | 19 Dec | Sofia, all |",
 "| Claude inside the My Brain page | VERIFIED WORKING | Connection check: reply 'ready' | 18 Dec | Sofia |",
 "| Session tools inside the page | IMPLEMENTED, UNTESTED by the owner | 7 tools, 3 environments visible; no chat or mission ever created from the page | 18 Dec; 0 chats on 19 Dec | Sofia |",
 "| Cloud engine (hourly) | VERIFIED WORKING for mirror, brief, plan | Last run 19 Dec 13:10 UTC, succeeded in 34 s. Mission processing and reply forwarding never exercised. Runs on Bali time while the owner is at UTC+7 | 19 Dec | Sofia, watcher |",
 "| Web search | VERIFIED WORKING | Used today | 19 Dec | Iris, Emil, Kira |",
 "| Web fetch of arbitrary pages | PARTIALLY IMPLEMENTED | Many sites block it (31 of 49 succeeded in Melune) | 18 Dec | Iris, Emil |",
 "| Owner's logged-in Chrome | PARTIALLY IMPLEMENTED | Works when the Mac is awake and signed in; Instagram posts missed on 9, 12, 16 Dec when disconnected | 19 Dec | Luna, Rea, Bela, Olia, Kira, Iris |",
 "| Instagram posting (Melune) | PARTIALLY IMPLEMENTED | 7 of 10 published with links | 19 Dec | Luna |",
 "| Threads (Melune) | MISSING (signed out) | Since about 8 Dec; 16 approved posts unscheduled | 19 Dec | Luna |",
 "| Pinterest | PARTIALLY IMPLEMENTED | LinuaCars scheduling ran 15 Dec; Melune has no proof of a pin after 29 Nov | 19 Dec | Rea, Luna |",
 "| Shopify, Melune | MISSING (broken) | Token exchange failed today; last good read 4 Dec | 19 Dec | Petra, Ela |",
 "| Shopify and Meta, LinuaCars | MISSING (broken) | No credentials in the Keychain since 4-5 Dec | 18 Dec | Petra, Ela, Rea |",
 "| Printify hand-off | UNVERIFIED | Never checked by an agent; the owner's own test order went fine | - | Petra |",
 "| Gmail and B2B engine | VERIFIED WORKING | 22 live send runs since 23 Nov | 18 Dec | Olia |",
 "| Etsy numbers probe (Luma) | MISSING (failing) | Timed out twice on 19 Dec; last success 8 Dec | 19 Dec | Iris, Hana, Ela |",
 "| Etsy and KDP sales statistics | MISSING | No access set up | - | Ela, Vivienne, Iris |",
 "| Etsy and KDP draft creation through Chrome | IMPLEMENTED as chat practice, UNTESTED as agent work | Drafts exist; a one-shot reminder for a KDP draft is scheduled for 20 Dec | 19 Dec | Bela |",
 "| Luma engine | PARTIALLY IMPLEMENTED | 228 of 706 runs failed; three fixes applied 19 Dec; no Etsy production task queued | 19 Dec | Zoja, Hana, Ema, Iris, Vivienne |",
 "| ffmpeg, mlx-whisper, Remotion, studio scripts | VERIFIED WORKING | Previews rendered 18 and 19 Dec | 19 Dec | Dan, Lea |",
 "| Carousel rendering (Playwright) | VERIFIED WORKING outside the sandbox | Outputs 15 Dec | 18 Dec | Lea |",
 "| Canva connector | UNVERIFIED | Connected; no proof an agent used it | 18 Dec | Lea, Ema, Zoja |",
 "| Notion | MISSING for agents | Luma tasks wait because the product must be built in the owner's Notion | 19 Dec | Zoja |",
 "| Instagram Insights (personal brand) | MISSING | A sync file exists, contents unverified; retention data only in the app | 18 Dec | Kira, Alma, Ela |",
 "| eRank | MISSING | Not bought; no public API confirmed | 19 Dec | Iris |",
 "| Pinterest Trends, Google Trends | UNVERIFIED | No agent route proven | - | Iris |",
 "| Backups of the Brain | PARTIALLY IMPLEMENTED | Scheduled task stalls on a permission prompt; no backup 16-18 Dec; manual export 19 Dec verified against both live databases | 19 Dec | all |",
 "", "## Permissions: what is technically enforced", "",
 "- **Enforced in code:** B2B send limit and window (sales_engine.py); Luma engine allow list (no deploy, no publish, no browser); Melune chat tool list with write denials.",
 "- **Written rule only:** 'never publishes' for five of seven Personal Brand agents (no tool restriction); VERA's 'prepare only'; the creator budget of 150 a month; every limit in the 18 new profiles.",
 "- **One list for everything:** LinuaCars uses a single allow list of 169 entries for every run.",
 "- **Fixed today:** the morning Etsy task now saves drafts only. Rule RL-04 in Luma still says an agent publishes; the edit waits for the owner.", "",
 "## Limits of the runtime", "",
 "- Everything that uses the owner's accounts depends on her Mac being awake, the Claude app open and Chrome signed in. Tasks were skipped on 12-13 and 15-17 Dec for that reason.",
 "- Sessions draw on one Claude usage allowance; today's sessions already carried a seven-day usage warning.",
 "- Unattended work on the Mac needs either stored approvals or a more permissive mode per task; the backup task has neither and silently fails."]
w("5-tools-and-integration-inventory.md", t)

# ---------- 6 shared infra ----------
INFRA = [
 ("Agent Registry","PARTIALLY IMPLEMENTED","Staff room in the app with 57 records and agent pages; loads without errors on desktop and phone sizes.","All 57 records are the OLD inventory; none of the 18 exists; no state, stage, version or profile link.","Brain DB collection agents (57 docs, read 19 Dec)"),
 ("Skill Library","MISSING","An inventory file of 34 skills.","No single location, duplicates drifted, no tests, no way for an agent to load a shared skill.","audit-2026-12-18/skills.json"),
 ("Knowledge Management","PARTIALLY IMPLEMENTED","Library room and knowledge collection; six business profiles; documents are searchable.","No source registry, no freshness dates, no conflict detection; agents on the Mac do not read it.","Brain DB collection knowledge"),
 ("Memory and Decision Memory","PARTIALLY IMPLEMENTED","meta/memory with 10 facts, read by the engine on every run and by the chat.","About sixty decisions of 19 December live only in a repository text file. No agent on the Mac reads either.","Brain DB meta/memory v6; workforce/profiles/DECISIONS-2026-12-19.txt"),
 ("Agent Orchestration","PARTIALLY IMPLEMENTED","Hourly engine (verified); threads can start sessions on the Mac (verified from the coordinating session).","Mission queue never used (0 missions). No owner-started thread exists (0 chats). No routing between agents.","Brain DB missions = 0, chats = 0 (19 Dec)"),
 ("Handoff System","MISSING","Each HQ has its own task tables.","Nothing carries work from one of the 18 to another; no standard brief or result format.","-"),
 ("Permission Management","PARTIALLY IMPLEMENTED","Allow lists and code limits in three places (see document 5).","No per-agent enforcement for the 18; most limits are sentences.","OS/engine.py; melune/chat.py; sales_engine.py"),
 ("Evaluation Framework","DOCUMENTED ONLY","Fourteen cards as text, three refined with the owner.","Everything executable.","workforce/review-2026-12-19/evaluation-standards.txt"),
 ("Quality Gate","DOCUMENTED ONLY","See component card.","See component card.","workforce/profiles/evaluation-layer.approved-2026-12-19.txt"),
 ("Version Control","PARTIALLY IMPLEMENTED","The my-brain repository holds the app source and all workforce documents with history.","Agent and skill files live in project folders: Luma has 344 uncommitted paths, Personal Brand has no git, colouring scripts are not on disk.","branch claude/house-of-her"),
 ("Test Framework","MISSING","App screenshots tests exist only in an ephemeral scratch folder; B2B engine tests; one listing gate.","No test sets for any of the 18; no place to store and run them.","-"),
 ("Performance Monitoring","MISSING","Raw material: Luma runs.csv (706 runs), LinuaCars run folders, Melune database events.","Nothing collects or shows it.","-"),
 ("Learning Engine","DOCUMENTED ONLY","Design text.","Everything.","workforce/blueprint-2026-12-19/development-layer-architecture.txt"),
 ("Rollback and Recovery","PARTIALLY IMPLEMENTED","Dated manual backups from Step 0 with undo commands; a manual export of both databases verified document by document on 19 Dec; a written recovery procedure.","The scheduled backup is broken; a full restore into an empty database was never performed; no rollback for agent definitions.","~/My-Brain-Backups/2026-12-19-step0/"),
 ("Operations Watcher","DOCUMENTED ONLY","See component card.","See component card.","workforce/profiles/DECISIONS-2026-12-19.txt"),
]
f = ["# 6. Shared infrastructure audit", ""] + HEAD + ["| Component | Status | What exists | What is missing | Reference |", "|---|---|---|---|---|"]
for r in INFRA: f.append("| **%s** | %s | %s | %s | %s |" % r)
ic = collections.Counter(r[1] for r in INFRA)
f += ["", "Fifteen components: " + ", ".join(f"{k.lower()} {v}" for k, v in ic.items()) + ". None is verified working as a whole.", "",
      "## Can the agents actually use the shared infrastructure?", "",
      "No. Agents run in project folders on the Mac. The shared things (registry, memory, Library, decisions) live in the My Brain database. Today only the cloud engine and the chat inside the page read that database. Sessions on the Mac can read and write it through a connector (the backup session read both databases today), but no agent definition tells them to, and nothing requires it.", "",
      "The consequence: an agent built today would not know today's decisions, would not see the registry, and could not be handed work by Sofia except through a session started with a long prompt."]
w("6-shared-infrastructure-audit.md", f)

# ---------- 7 traceability ----------
T = json.load(open(os.path.join(W, "review-2026-12-19", "capability-traceability.json")))
def remap(r):
    d, hq, ag, cap = r["destination"], r["hq"], r["agent"], r["capability"].lower()
    if r["status"] == "DROPPED" or d.startswith(("Not carried","No destination","No owner","Nothing")):
        if "product ideas and catalogue" in cap: return "Petra (adds products on request) / owner decides", True
        return "none", False
    amb = False
    if d.startswith(("The House","Run health")): n = "Sofia" if "Run health" not in d else "Operations Watcher"
    elif d.startswith("Business Analyst"): n = "Ela"
    elif d.startswith("Market and Trend"): n = "Iris"
    elif d.startswith("Product Planner"): n = "Vivienne"
    elif d.startswith("Product Builder"): n = "Zoja"
    elif d.startswith("Listing Writer"): n = "Hana"
    elif d.startswith("Designer"):
        n = "Lea" if "Personal" in hq else "Ema"
        if "Melune" in hq: n, amb = "Ema (visual) and Luna (content line)", True
    elif d.startswith("Shop Content Producer"): n = "Luna" if "Melune" in hq else ("Rea" if "Linua" in hq else "Luna or Rea do not cover Luma: unowned"); amb = "Luma" in hq
    elif d.startswith("Outreach"): n = "Olia"
    elif d.startswith("Shop Operator"): n = "Petra"; amb = "Personal" in hq
    elif d.startswith("Personal Brand Writer"): n = "Mia"; amb = "dashboard" in cap or "(posts)" in d
    elif d.startswith("Video Editor"): n = "Dan"
    elif d.startswith("Psychology"): n = "Emil"
    elif d.startswith(("Evaluation layer","Becomes the Etsy","Criterion","Hard-fail","One-off","Structural","Automatic checks","Field 'not","Consistency","The layer")): n = "Quality Gate"
    elif d.startswith(("Weekly plan skill",)): n = "Alma"
    elif d.startswith("Skill library"): n = "Skill library (does not exist yet)"; amb = True
    elif d.startswith(("Daily brief","Data refresh","Daily Instagram","Daily numbers","Backup job","Order check","Existing job","My Brain engine")): n = "Scheduled job";
    elif "unchanged" in d or d.startswith(("luma-etsy","linua-","kairo-","melune-","sales_engine","Kept")): n = "Existing task or file, unchanged"
    elif d.startswith("Etsy line"): n = "Workflow: Iris, Vivienne, Zoja, Ema, Hana, gate"
    elif d.startswith(("Performance Intelligence","Improvement proposals")): n = "Development layer module"
    elif d.startswith("Luma context") or d.startswith(("Melune context","Personal Brand context")): n = "Knowledge (context pack)"
    elif d.startswith("The owner") or d.startswith("Split into"): n = "Owner" if d.startswith("The owner") else "Rea and Olia (split skills)"
    elif d.startswith("Writer rule"): n = "Mia and Quality Gate"
    elif d.startswith("Self-check"): n = "Dan and Quality Gate"
    elif d.startswith(("Psychology Advisor verdict",)): n = "Emil"
    elif d.startswith("Rea and"): n = d
    else: n, amb = d, True
    return n, bool(amb)
rows = []; by = collections.Counter(); flags = []
for r in T:
    n, amb = remap(r); rows.append((r, n, amb)); by[n] += 1
    if amb: flags.append((r, n))
MI_ROLE = [x for x in T if "Shop Content Producer" in x["destination"] and "Luma" in x["hq"] and x["status"] != "DROPPED"]
tr = ["# 7. Capability traceability report", ""] + HEAD
tr += ["## Result", "", f"- All **{len(T)}** inherited capabilities are still traceable: every row has a destination, a dropped mark with the owner's decision, or an open question.",
       f"- Status: {collections.Counter(x['status'] for x in T)['KEPT']} kept unchanged, {collections.Counter(x['status'] for x in T)['TO PROVE']} to be proven by a replacement that is not built, {collections.Counter(x['status'] for x in T)['DROPPED']} dropped, {collections.Counter(x['status'] for x in T)['OPEN']} open.",
       "- The matrix was written before the roster got its names and before three roles were split. This report re-maps every row to the 18.",
       f"- **{len(flags)} rows need attention** after the re-mapping (listed below): the destination was split, renamed, or no longer has an owner.",
       "- Evidence that a replacement can do the inherited work: **0 of 143**. None can exist before the replacements are built.", "",
       "## Rows per new destination", "", "| Destination | Rows |", "|---|---|"]
for k, v in by.most_common(): tr.append(f"| {k} | {v} |")
tr += ["", "## Rows that need attention", "", "| Id | Original agent | Capability | Old destination | Now | Why |", "|---|---|---|---|---|---|"]
for r, n in flags:
    why = "role split or renamed; confirm owner"
    if "Skill library" in n: why = "depends on a library that does not exist"
    if "unowned" in n: why = "Luma's passive social minimum has no agent in the roster of 18"
    if "Petra (adds" in n: why = "owner corrected this on 19 Dec: products are added by the agent on her request"
    tr.append(f"| {r['id']} | {r['agent']} | {r['capability'][:70]} | {r['destination'][:46]} | {n[:60]} | {why} |")
tr += ["", "## Gaps found", "",
       f"1. **Luma Maison's social minimum has no owner.** {len(MI_ROLE)} rows send Luma's pins and passive Instagram posts to a 'Shop Content Producer'. The roster has Luna (Melune) and Rea (LinuaCars) only. Decide: Rea or Luna takes Luma as a third context, the existing Luma task keeps doing it, or it is dropped.",
       "2. **Correction not yet applied to the matrix:** Nova (Melune) 'product ideas and catalogue decisions' is marked dropped because 'the owner adds products'. On 19 December she said the agent adds them on her request. The row should point to Petra.",
       "3. **Card 11 of the evaluation standards** still lists 'adds a product' as a hard fail; it should read 'adds a product she did not ask for'.",
       "4. **New roles with no inherited capability:** Kira (growth) and the colouring work of Bela come from no original agent; they are outside the 182 and need their own acceptance tests.",
       "5. **Four open rows** still wait for the owner: Luma campaign runner, Luma site check, LinuaCars paid campaigns, owner of the personal brand website.", "",
       "Full re-mapped table: capability-traceability-remapped.json in this folder."]
w("7-capability-traceability-report.md", tr)
json.dump([dict(r, new_destination=n, needs_attention=a) for r, n, a in rows], open(os.path.join(H, "capability-traceability-remapped.json"), "w"), ensure_ascii=False, indent=1)

# ---------- 1 master ----------
vd = collections.Counter(a["verdict"] for a in AGENTS)
def has(i, ok): return [a["name"] for a in AGENTS if a["layers"][i]["status"] in ok]
allseven = [a["name"] for a in AGENTS if all(l["status"] in ("VW","IU") for l in a["layers"])]
M = ["# 1. Master workforce readiness report", ""] + HEAD
M += ["## The answer in one paragraph", "",
 "None of the eighteen agents exists. What exists is an approved design for each, a set of older agents and scheduled tasks that do parts of the same work with uneven reliability, and a My Brain application whose chat, database and hourly engine work. Four agents could start controlled testing after a short, specific piece of work because a real working process already stands behind them (Dan, Bela, Hana, Olia's B2B half). The rest need substantial building, and several are blocked by things only the owner can restore: sign-ins to Shopify and Threads, access to sales statistics, and decisions.", "",
 "## The numbers you asked for", "", "| Question | Answer |", "|---|---|",
 f"| Agents with all seven layers implemented | **{len(allseven)} of 18** |",
 "| Agents that exist as an implemented agent (definition, wiring, runtime) | **0 of 18** |",
 "| Agents with working and tested skills of their own | **0 of 18** |",
 "| Agents that inherit at least one skill with a real test | **2**: Hana (listing format gate), Olia (B2B engine tests, not run by this audit) |",
 f"| Agents with an actual, current knowledge base covering their whole scope | **0 of 18**. Partial for {len(has(1,('PI','IU','VW')))}: usually one business out of several, or current but unread by agents |",
 f"| Agents with functional tools verified working | **2**: Dan (editing tools, today) and Olia (B2B sending). Partly working for {len(has(3,('PI','IU')))}; missing for {len(has(3,('MI',)))} ({', '.join(has(3,('MI',)))}) |",
 "| Agents with persistent memory that is more than files left behind | **0 of 18**. Sofia has ten memory facts the engine reads; nobody has feedback records, learning history, versions or rollback |",
 "| Agents with a tested workflow | **0 of 18**. Inherited workflows that run today: B2B sending, Melune Instagram posting, LinuaCars pins, Luma listing package, colouring assembly (by chat) |",
 "| Agents that can reliably complete their assigned work today | **0 of 18** |", "",
 "## Readiness verdicts", "", "| Verdict | Count | Agents |", "|---|---|---|"]
for k in ("Ready for controlled testing","Needs targeted development","Needs substantial development","Not yet technically defined"):
    M.append(f"| {k} | {vd.get(k,0)} | {', '.join(a['name'] for a in AGENTS if a['verdict']==k) or '-'} |")
M += ["", "Quality Gate and Operations Watcher: both documented only.", "",
 "## Technical existence versus operational capability", "", "| | Exists technically | Works operationally |", "|---|---|---|",
 "| The app | Eight rooms, database, chat, session tools | Verified loading and saving; the owner has not yet started a single thread or mission from it |",
 "| The engine | Hourly cloud task with a full prompt | Mirror, brief and plan verified; job processing never exercised |",
 "| Old agents | 39 definitions | 22 active; many idle for weeks; one HQ's team has not run since 28 Nov |",
 "| Scheduled tasks | 21 enabled on the Mac | Several report success while doing nothing (Threads, missed Instagram days, backups) |",
 "| Skills | 34 files | One with a used automated test |",
 "| Integrations | Many connected | Shopify (both shops), Threads, Etsy probe, Meta: not working today |",
 "| The 18 | 18 approved profiles | Nothing runs under those names |", "",
 "## The biggest weaknesses across the workforce", "",
 "1. **Silent failure.** Tasks record success when nothing happened. Without a check of reality, more automation means more undetected gaps.",
 "2. **Access.** Two shops unreadable for two weeks, no sales statistics, no Instagram Insights, one social account signed out. Five agents cannot be meaningfully built until this is restored.",
 "3. **Everything hangs on one laptop.** Mac awake, app open, Chrome signed in. Skipped runs on at least five days in December.",
 "4. **Limits are sentences.** Outside the B2B engine and two allow lists, permissions are not enforced.",
 "5. **No shared ground.** Agents on the Mac cannot see the registry, the Library, memory or today's decisions.",
 "6. **Knowledge is stale or unread.** All Personal Brand agent files predate the rebrand; Melune runs on November documents; the current brand profile is read by no agent.",
 "7. **No tests anywhere it matters.** Nothing the owner cares about (voice, look, prediction, listings that sell) has a test set.",
 "8. **Work done in chat disappears.** The colouring scripts and the reel procedure of today exist only in conversations.",
 "9. **A click per step.** Sessions on the Mac wait for the owner's approval of commands; this is safe and makes unattended orchestration impossible as configured.", "",
 "## Architectural risks", "",
 "- **Overlaps to settle:** who decides what is filmed (Alma, Kira, Iris all feed it: Alma decides, the other two advise); covers and thumbnails (Lea for the personal brand, Ema elsewhere); listing texts inside the colouring flow (Hana writes, Bela calls her); Vivienne's plan versus the Luma engine's own planning rule 'Etsy only if the CEO orders it'.",
 "- **Missing ownership:** Luma's passive social posts; the personal brand website; Luma's site check; Merch on Demand designs have an owner (Ema) but no knowledge at all.",
 "- **Agents that depend on unavailable tools:** Petra, Ela, Kira; partly Iris, Luna, Hana.",
 "- **Claims that cannot be executed today:** Iris 'reads your Etsy and KDP statistics'; Kira 'sees where viewers leave'; Ela 'daily numbers'; Luna 'Threads'; Petra 'order watch'.",
 "- **Single points of failure:** the Mac; the owner's Claude usage allowance; her logged-in browser sessions; the Luma engine; the one database behind the app.",
 "- **Should be deterministic jobs, not agent judgement:** order watch, verify-after-publish, backups, data refresh, KDP two-titles limit, gift budget counter, Etsy format gate, loudness and caption checks, freshness stamps.",
 "- **Possibly unnecessary separation:** Luna and Rea (same craft, different context); Emil (could be a checked skill used by Mia and the gate). Both were kept by the owner's choice and cost little to merge later.",
 "- **Possibly too wide:** Ema across five businesses with a standard written for one.",
 "- **Dependency that could block everything:** routed work on the Mac needs the owner's click; until stored approvals or a suitable mode are set per job, Sofia cannot run a team.", "",
 "## Documents in this audit", "",
 "1. Master readiness report (this file) · 2. Individual agent audit cards · 3. Seven-layer coverage matrix · 4. Skills and knowledge inventory · 5. Tools and integration inventory · 6. Shared infrastructure audit · 7. Capability traceability report · 8. Development priority roadmap · 9. Stage One readiness assessment.", "",
 "## What was not verified, and what it would take", "",
 "- Whether live Etsy, KDP, Instagram and Threads match the records: needs the owner's logged-in browser or her own look.",
 "- Whether the B2B engine tests pass today: needs running them on the Mac (read-only, with her approval).",
 "- Whether a STUDIO run completes after today's engine fixes: needs one queued task.",
 "- Whether a session can be started from the My Brain page by the owner: needs her to start one.",
 "- Whether an ordinary Claude chat can write an idea into the Brain: needs one test write.",
 "- Whether eRank permits automated reading: needs their terms.",
 "- Predecessor facts not re-read today carry the date of the 18 December audit."]
w("1-master-workforce-readiness-report.md", M)

# ---------- 8 roadmap ----------
R = ["# 8. Development priority roadmap", ""] + HEAD
R += ["Ordered by what unblocks the most, not by team. Nothing here is approved for building.", "",
 "## Priority 0. Restore access and stop silent failure (mostly the owner's clicks)", "",
 "| Item | Why first | Who |", "|---|---|---|",
 "| Shopify sign-in for Melune and LinuaCars | Petra, Ela and both shops' numbers are blind without it | owner |",
 "| Threads sign-in (Melune) | 16 approved posts wait; nothing is scheduled after 18 Dec | owner |",
 "| Unattended permission for the backup task | No backups 16-18 Dec | owner |",
 "| Etsy numbers probe | Iris, Hana, Ela need it; failing since at least 19 Dec | repair session, with her approval |",
 "| Luma: decision on the engine rule 'Etsy only if ordered' and which postponed tasks return | The 16-listing goal has no task in the queue | owner |",
 "| Connect the Melune, Coloring Books and Merch folders to Remote Control | Agents cannot be reached in their own folders | owner |",
 "| Operations watcher, first version | Makes every later stage trustworthy | build |", "",
 "## Priority 1. Shared ground", "",
 "Decision memory as records every agent reads; the registry replaced with the 18; a first skill library location in the repository; a rule and a tested way for sessions on the Mac to read the Brain. Without this each agent is built as an island again.", "",
 "## Priority 2. Capture what already works before it is lost", "",
 "- Bela: write the current colouring scripts and skill to disk.", "- Dan and Lea: save today's reel procedure and the look sheet as a skill and a signature document.", "- Hana: extend the one tested listing skill to KDP.", "- Olia: keep the B2B engine as it is; run its tests.", "",
 "## Priority 3. The personal brand team (the owner's main project)", "",
 "Voice corpus, idea room, Mia's source-first skills, Alma's weekly plan, the script card calibrated on about twenty of her verdicts; Kira only after the route to Instagram data is decided.", "",
 "## Priority 4. The Etsy and KDP line", "",
 "Prediction Log and colouring/KDP research for Iris; weekly plan and capacity for Vivienne; visual sheets for Ema; Zoja after one confirmed engine run.", "",
 "## Priority 5. The shops", "",
 "Verification and catch-up for Luna and Rea; Petra's product procedure and order watch; Ela's reports once data flows.", "",
 "## Priority 6. Evaluation and development layers", "",
 "The gate's first three cards with automatic checks; versions and rollback for agent definitions; tests stored and runnable. Learning engine and performance monitoring only when weeks of runs exist.", "",
 "## What should not be built", "",
 "- An orchestration framework or a second database.", "- A learning engine before there is anything to learn from.", "- Fourteen evaluation cards at once.", "- Paid tools before a month of free sources shows the gap.", "- Agent judgement for things a plain check can do (see the list in document 1).", "- New versions of the B2B engine."]
w("8-development-priority-roadmap.md", R)

# ---------- 9 stage one ----------
S1 = ["# 9. Stage One readiness assessment", ""] + HEAD
S1 += ["Stage One as proposed: decision memory, the idea room, My Decisions, the Staff room updated to the 18, full-page documents, and the operations watcher on tasks that already run.", "",
 "## If we started today: what we build ON", "",
 "| Existing foundation | State | Evidence |", "|---|---|---|",
 "| My Brain app, eight rooms, one build | Works | Loaded without errors at desktop and phone sizes; the owner's task persisted |",
 "| Its database | Works | 187 documents; reads and writes verified 18-19 Dec |",
 "| Source of the app in the repository | Complete | house/src, identical to the published version 6 |",
 "| Chat in the page with the owner's memory | Works | Connection check 18 Dec; 10 memory facts |",
 "| Hourly cloud engine | Works for mirror, brief, plan | Last run 19 Dec 13:10 UTC |",
 "| Staff room | Works as a page | Shows 57 old records |",
 "| Collections for inbox, decisions, missions, chats | Exist, empty | 0 documents each (inbox, missions, chats) |",
 "| Idea room | Preview only | Separate artifact; saves nothing |",
 "| Approved content to load | Complete as text | 18 profiles, decision log, rules |",
 "| A manual backup of both databases | Verified | 19 Dec, compared document by document |", "",
 "## What Stage One is still missing", "",
 "| Missing | Consequence if we start without it |", "|---|---|",
 "| A working scheduled backup | Stage One changes the owner's live app; today there is no automatic backup. A fresh manual export must be taken first, and the task repaired soon after |",
 "| A tested restore | Recovery after a mistake is a written procedure, never performed in full |",
 "| The owner's first real use of threads from the page | The riskiest link (page to Mac) is unproven from her side |",
 "| A way for Mac sessions to read decisions and the registry | Stage One would build a memory only the page and the engine can see |",
 "| Any watcher target that can be checked from the cloud | The watcher can only see what tasks write into the Brain; several failing tasks write nothing there |",
 "| Full-page view for documents and ideas | Design not yet agreed beyond the preview |",
 "| The room's final name and look | Owner said later; fine to proceed with the working name |",
 "| Decisions on four open capability rows and Luma's social owner | Registry would carry gaps; acceptable if marked |", "",
 "## What Stage One does NOT give", "",
 "After Stage One there is still no working agent. Stage One produces the place where agents are registered, decided about and handed ideas, plus a first alarm for silent failures. The eighteen remain designs until Priority 2 onward.", "",
 "## Preconditions I recommend before starting", "",
 "1. A fresh manual export of the database on the day, verified, and the app's current version noted for rollback.",
 "2. Stage One built in a copy first (as the idea room preview was) and shown to the owner before it replaces her working app.",
 "3. The owner starts one thread from her page, so the page-to-Mac link is proven by her, not only by me.",
 "4. The four owner sign-ins and permissions of Priority 0 at least scheduled, because the watcher's first job is to report exactly those.",
 "5. Agreement that the registry shows each of the 18 as 'designed, not built' until it has passed a test.", "",
 "## Clear answer", "",
 "Starting Stage One today means building on a working application, database, chat and engine, and on complete written designs. It does not build on any working agent, skill library, shared memory for Mac sessions, test framework, enforced permissions, or reliable data access, because none of those exist yet. Stage One is safe to build as an addition to the app; it should not be described as activating the workforce."]
w("9-stage-one-readiness-assessment.md", S1)
print("cells", dict(cnt), "verdicts", dict(vd), "flags", len(flags), "luma social rows", len(MI_ROLE), "skills listed", len(seen))

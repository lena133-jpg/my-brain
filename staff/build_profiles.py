#!/usr/bin/env python3
"""Generates the 40-field Agent Development Profile (v2) for each of the 18 agents, with one mark per field.
Marks: WORKS (proven by real output or logs), INCOMPLETE (exists, with a named gap), MISSING, PROPOSED (designed, not built)."""
import os, sys, json, collections
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H,"..","workforce","readiness-audit-2026-12-19"))
from data_agents import AGENTS as AUD
src=open(os.path.join(H,"build_staff.py")).read().split("STAFF = ")[0].replace('for d in (OUT, TESTS, HOUSE): os.makedirs(d, exist_ok=True)','')
ns={"__file__":os.path.join(H,"build_staff.py")}; exec(src,ns); A=ns["A"]; X=ns["X"]
aud={a["name"].lower():a for a in AUD}
MAP={"VW":"WORKS","IU":"INCOMPLETE","PI":"INCOMPLETE","DO":"PROPOSED","MI":"MISSING"}
TESTED={"dan":"edited a real b-roll reel on 19 Dec (trailer, typewriter hook, captions, levelled voice); Lena's verdict pending","lea":"reviewed six design questions on that reel on 19 Dec; Lena's verdict pending"}
os.makedirs(os.path.join(H,"profiles"),exist_ok=True); tot={}
for a in A:
    s=a["slug"]; x=X[s]; L=aud[s]["layers"]; t=s in TESTED
    W="WORKS" if t else "INCOMPLETE"; gap="written and installed; "+("proven once: "+TESTED[s] if t else "not yet run on a real task")
    F=[
     ("A. Identity",[("Name and professional title",W,f"{a['name']}, {a['title']}. {gap}"),("Personality and communication style",W,a["voice"][:200]),("Mission and purpose",W,a["mission"]),
       ("Core responsibilities",W,a["when"][:260]),("Ownership and boundaries",W,"Never: "+"; ".join(a["never"])[:260])]),
     ("B. Anatomy",[("Brain and reasoning","INCOMPLETE","Runs on the session's model (no model pinned, no fallback written). Step-by-step method is in the file."),
       ("Knowledge and context",MAP[L[1]["status"]],L[1]["evidence"][:300]),
       ("Knowledge and skill provenance","INCOMPLETE","Recorded at the level of predecessors: "+x["prov"]+". Not yet per source with date and approval."),
       ("Skills and capabilities",MAP[L[2]["status"]],L[2]["evidence"][:300]),
       ("Tools and integrations",MAP[L[3]["status"]],"Allowed tools enforced in the file header: "+a["tools"]+". "+L[3]["evidence"][:240]),
       ("Instructions and workflows",W,f"{len(a['steps'])} ordered steps in the agent file. "+gap),
       ("Memory and learning","INCOMPLETE","A persistent memory file is defined (~/.claude/house/memory/"+s+".md: read at start, dated lines appended). Not yet created or used."),
       ("Evaluation and guardrails","PROPOSED","Judged by: "+x["card"]+". The quality gate is not built; the agent checks itself."),
       ("Execution and output",W,a["out"][:260])]),
     ("C. Operations",[("Inputs and expected outputs","INCOMPLETE","Reads: "+"; ".join(a["reads"])[:240]+". Output format defined."),
       ("End-to-end workflows","INCOMPLETE","Defined in the file and in Sofia's reel and product workflows; no workflow has run end to end."),
       ("Decision-making authority","INCOMPLETE","Alone: "+"; ".join(a["alone"])[:200]),
       ("Permission boundaries","INCOMPLETE","Three lists written. Enforced technically only by the tool list; folder and account limits are not enforced; no boundary test run."),
       ("Dependencies","INCOMPLETE",aud[s]["deps"][:240]),
       ("Collaboration and hand-offs","INCOMPLETE",a["handoff"][:240]),
       ("Failure handling and recovery","INCOMPLETE","General rules written (say what failed, mark UNVERIFIED, continue). Not written per known failure; none tested."),
       ("Escalation rules","INCOMPLETE","; ".join(e[0]+" → "+e[1] for e in x["esc"])[:300]),
       ("Context isolation","INCOMPLETE",x["iso"]+" A written rule; the bait test has not been run.")]),
     ("D. Performance",[("KPIs and success criteria","INCOMPLETE","; ".join(x["kpi"])[:260]+". No baseline measured."),
       ("Quality standards","PROPOSED",x["card"]+" (draft)."),
       ("Reliability","INCOMPLETE" if t else "MISSING","One real run recorded." if t else "No runs yet."),
       ("Autonomy level","INCOMPLETE","; ".join(f"{k}: {v}" for k,v in x["aut"])[:260]+". Not yet enforced beyond the tool list."),
       ("Common failure patterns","INCOMPLETE","; ".join(x["fail"])[:260]),
       ("Performance reviews","MISSING","None yet."),
       ("Evaluation datasets and test scenarios","INCOMPLETE","Three first tasks in staff/tests/"+s+".md. No stored dataset, no planted-defect cases."),
       ("Before-and-after comparisons","INCOMPLETE" if s=="dan" else "MISSING","v1.0 result exists; v1.1 and v1.2 not yet re-run on the same task." if s=="dan" else "No two versions have been run on the same task.")]),
     ("E. Development",[("Knowledge gaps","INCOMPLETE",L[1]["remaining"][:240]),("Missing skills","INCOMPLETE",L[2]["remaining"][:240]),
       ("Training requirements","INCOMPLETE","Build: "+aud[s]["build"][:200]),
       ("Feedback mechanisms","INCOMPLETE","Memory file ('Lena said') and the verdict table in staff/tests/"+s+".md. "+("One entry waiting for her verdict." if t else "Empty.")),
       ("Learning evidence","INCOMPLETE" if t else "MISSING","v1.1 changes are traced to the 19 Dec test (staff/TEST-1-FINDINGS.md); their effect is not measured yet." if t else "Nothing learned yet: no runs."),
       ("Version control","WORKS","Generated from staff/build_staff.py in the repository; version log in the file; installed copies recorded with sha256 in ~/My-Brain-Staff/INSTALLED.md."),
       ("Improvement proposals","INCOMPLETE" if t else "MISSING","First proposals: staff/TEST-1-FINDINGS.md (applied in v1.1)." if t else "None yet."),
       ("Testing and approval process","INCOMPLETE","Defined: counts as working after two results in a row accepted by Lena. "+("One result delivered." if t else "Not started.")),
       ("Deployment and rollback","WORKS","Installed on 19 Dec with hash comparison and an undo command; nothing else on the Mac changed (verified before and after).")]),
    ]
    c=collections.Counter(m for _,fs in F for _,m,_ in fs); tot[a["name"]]=c
    o=[f"# {a['name']} — {a['title']}","","Agent Development Profile, version 2 (40 fields). Generated 20 December 2026 from the agent file v1.2 and the readiness audit.","",
       f"**Marks:** WORKS {c['WORKS']} · INCOMPLETE {c['INCOMPLETE']} · MISSING {c['MISSING']} · PROPOSED {c['PROPOSED']} of 40.","",
       "WORKS = proven by real output or logs. INCOMPLETE = exists, with the gap named. MISSING = nothing yet. PROPOSED = designed, not built.",""]
    n=0
    for sec,fs in F:
        o+=[f"## {sec}","","| # | Field | Mark | Evidence or gap |","|---|---|---|---|"]
        for name,m,ev in fs:
            n+=1; o.append(f"| {n} | {name} | **{m}** | {ev.replace('|','/').replace(chr(10),' ')} |")
        o.append("")
    six=["Permission boundaries","Escalation rules","Context isolation","Failure handling and recovery","Autonomy level","Quality standards"]
    o+=["## The six fields that must be complete and tested before this agent works unsupervised","",", ".join(six)+". Today none of them is tested for this agent. Until they are, every result goes to Lena.",""]
    open(os.path.join(H,"profiles",s+".md"),"w").write("\n".join(o))
S=["# Staff profiles: summary of marks","","40 fields per agent, 20 December 2026.","","| Agent | WORKS | INCOMPLETE | MISSING | PROPOSED |","|---|---|---|---|---|"]
T=collections.Counter()
for k,c in tot.items(): S.append(f"| {k} | {c['WORKS']} | {c['INCOMPLETE']} | {c['MISSING']} | {c['PROPOSED']} |"); T+=c
S+=[f"| **All 720 fields** | **{T['WORKS']}** | **{T['INCOMPLETE']}** | **{T['MISSING']}** | **{T['PROPOSED']}** |"]
open(os.path.join(H,"profiles","SUMMARY.md"),"w").write("\n".join(S)+"\n"); print("\n".join(S[4:]))

"""Builds the trial Staff room page from the approved agent data, the audit matrix and the figurines.
Run: python3 prototype/staff-room/build.py  (from the repository root)"""
import base64, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, "staff", "build_staff.py")).read()
ns = {"__file__": os.path.join(ROOT, "staff", "build_staff.py")}
exec(src[: src.index('LV = "L0 advise only')], ns)
A, X = ns["A"], ns["X"]
matrix = {m["agent"].lower(): m for m in json.load(open(os.path.join(ROOT, "workforce", "readiness-audit-2026-12-19", "seven-layer-matrix.json")))}

DEPT = {
    "side": ("At Your Side", "The entrance hall", "The two who stand next to you: one runs the house, one tells you the truth about the numbers.", ["sofia", "ela"]),
    "brand": ("Personal Brand", "The atelier", "Six people for your own Instagram: what to say, how it looks, how it travels.", ["alma", "kira", "mia", "lea", "dan", "emil"]),
    "etsy": ("Etsy & KDP", "The workshop", "From a signal in the market to a finished product and its listing.", ["iris", "vivienne", "zoja", "bela", "ema", "hana"]),
    "shops": ("The Shops", "The shop floor", "Melune and LinuaCars: content, outreach and the shops themselves.", ["luna", "rea", "olia", "petra"]),
}
TESTED = {"sofia": ("Tested once", "accepted by you on 20 Dec"), "alma": ("Tested once", "accepted by you on 20 Dec"), "kira": ("Tested once", "accepted by you on 20 Dec"), "mia": ("Tested once", "accepted by you on 20 Dec"),
          "dan": ("Tested once", "waiting for your verdict"), "lea": ("Tested once", "waiting for your verdict")}


def img(slug):
    p = os.path.join(ROOT, "staff", "characters", slug + ".webp")
    return "data:image/webp;base64," + base64.b64encode(open(p, "rb").read()).decode() if os.path.exists(p) else None


people = []
for a in A:
    voice, _, ex = a["voice"].partition(" Example: ")
    quote = ex.strip().strip('"').rstrip('"') if ex else ""
    dept = next(k for k, v in DEPT.items() if a["slug"] in v[3])
    m = matrix.get(a["name"].lower())
    x = X.get(a["slug"], {})
    st = TESTED.get(a["slug"], ("Built", "not yet tested on a real task"))
    people.append({
        "id": a["slug"], "name": a["name"], "title": a["title"], "dept": dept,
        "voice": voice,
        "quote": quote, "mission": a["mission"],
        "owns": a["alone"], "asks": a["ask"], "never": a["never"], "works": a["handoff"],
        "measures": x.get("kpi", []), "status": st[0], "statusNote": st[1], "img": img(a["slug"]),
        "layers": [{"n": l["layer"], "s": l["status"], "left": l["remaining"]} for l in m["layers"]] if m else [],
    })

data = json.dumps({"people": people, "dept": {k: {"name": v[0], "room": v[1], "line": v[2]} for k, v in DEPT.items()}}, ensure_ascii=False).replace("<", "\\u003c")
tpl = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "template.html")).read()
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "staff-room.html")
open(out, "w").write(tpl.replace("__DATA__", data))
print(len(people), "people,", sum(1 for p in people if p["img"]), "with figurines,", os.path.getsize(out), "bytes")

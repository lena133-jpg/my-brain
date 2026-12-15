#!/usr/bin/env python3
"""One-off: cut a published snapshot into source files by line ranges.

The cut is purely mechanical. tools/build.py must reproduce the snapshot byte for byte.
Usage: python3 tools/split.py app/published/<snapshot>.html
"""
import json, pathlib, sys

SRC = pathlib.Path("app/src")
# (file, first line, last line), 1-based inclusive, in output order.
PARTS = [
    ("head.html", 2, 5),
    ("@style-open", 6, 6),
    ("css/00-tokens-base.css", 7, 50),
    ("css/01-controls.css", 51, 95),
    ("css/02-nav.css", 96, 117),
    ("css/03-home.css", 118, 250),
    ("css/04-task-lists.css", 251, 275),
    ("css/05-week.css", 276, 315),
    ("css/06-businesses.css", 316, 333),
    ("css/07-projects.css", 334, 384),
    ("css/08-inbox-ask.css", 385, 437),
    ("css/09-overlays.css", 438, 516),
    ("css/10-planner-life.css", 517, 600),
    ("@style-close", 601, 602),
    ("body.html", 603, 698),
    ("@script-open", 699, 700),
    ("js/00-core.js", 701, 721),
    ("js/01-helpers.js", 722, 753),
    ("js/02-data-writes.js", 754, 806),
    ("js/03-task-row.js", 807, 828),
    ("js/04-routing-render.js", 829, 862),
    ("js/05-today-derived.js", 863, 896),
    ("js/06-home-waiting.js", 897, 1036),
    ("js/07-brain-webgl.js", 1037, 1244),
    ("js/08-day-planner.js", 1245, 1425),
    ("js/09-life.js", 1426, 1500),
    ("js/10-week.js", 1501, 1545),
    ("js/11-businesses.js", 1546, 1561),
    ("js/12-projects.js", 1562, 1585),
    ("js/13-tasks-board.js", 1586, 1602),
    ("js/14-map.js", 1603, 1671),
    ("js/15-triage.js", 1672, 1704),
    ("js/16-task-sheet-stuck.js", 1705, 1738),
    ("js/17-inbox.js", 1739, 1790),
    ("js/18-ask.js", 1791, 1813),
    ("js/19-drawer.js", 1814, 1873),
    ("js/20-one-thing.js", 1874, 1894),
    ("js/21-palette.js", 1895, 1921),
    ("js/22-dictation.js", 1922, 1926),
    ("js/23-actions.js", 1927, 1987),
    ("js/24-interaction.js", 1988, 2077),
    ("js/25-boot.js", 2078, 2105),
    ("@script-close", 2106, 2106),
]

def main(path):
    lines = pathlib.Path(path).read_text(encoding="utf-8").split("\n")
    assert len(lines) == 2108, len(lines)
    order, glue, prev = [], {}, 1
    for name, a, b in PARTS:
        assert a == prev + 1, (name, a, prev)
        prev = b
        text = "\n".join(lines[a - 1 : b]) + "\n"
        if name.startswith("@"):
            glue[name] = text
        else:
            p = SRC / name
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(text, encoding="utf-8")
        order.append(name)
    assert prev == 2106
    manifest = {
        "note": "Order of concatenation. Entries starting with @ are literal glue between files.",
        "skeleton": lines[0],
        "tail": "\n".join(lines[2106:]),
        "glue": glue,
        "order": order,
    }
    (SRC / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("parts:", len(order))

if __name__ == "__main__":
    main(sys.argv[1])

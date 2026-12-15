#!/usr/bin/env python3
"""Build the My Brain page from app/src.

  python3 tools/build.py                 -> writes dist/my-brain.html (the page to publish)
  python3 tools/build.py --check FILE    -> also rebuilds the full published document and
                                            compares it byte for byte with a snapshot
The publish tool wraps the page in a fixed skeleton; --check adds that skeleton back.
"""
import json, pathlib, sys

SRC = pathlib.Path("app/src")

def page(manifest):
    out = []
    for name in manifest["order"]:
        out.append(manifest["glue"][name] if name.startswith("@") else (SRC / name).read_text(encoding="utf-8"))
    return "".join(out)

def main(argv):
    manifest = json.loads((SRC / "manifest.json").read_text(encoding="utf-8"))
    body = page(manifest)
    dist = pathlib.Path("dist"); dist.mkdir(exist_ok=True)
    (dist / "my-brain.html").write_text(body, encoding="utf-8")
    script = body.split("<script>\n", 1)[1].rsplit("</script>\n", 1)[0]
    (dist / "my-brain.js").write_text(script, encoding="utf-8")
    print(f"dist/my-brain.html {len(body.encode('utf-8'))} bytes, {len(manifest['order'])} parts")
    if "--check" in argv:
        snap = pathlib.Path(argv[argv.index("--check") + 1]).read_bytes()
        full = (manifest["skeleton"] + "\n" + body + manifest["tail"]).encode("utf-8")
        if full == snap:
            print("check: identical to snapshot,", len(snap), "bytes")
        else:
            n = next((i for i, (a, b) in enumerate(zip(full, snap)) if a != b), min(len(full), len(snap)))
            print(f"check: DIFFERENT at byte {n} (built {len(full)}, snapshot {len(snap)})")
            return 1
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

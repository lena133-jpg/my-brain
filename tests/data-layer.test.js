// End-to-end check of the data layer against an in-memory stand-in for the artifact database.
// Run: python3 tools/build.py && node tests/data-layer.test.js
const fs = require("fs");
const { chromium } = require("playwright");

const manifest = JSON.parse(fs.readFileSync("app/src/manifest.json", "utf8"));
const html = manifest.skeleton + "\n" + fs.readFileSync("dist/my-brain.html", "utf8") + manifest.tail;

const seed = {
  "items/biz1": { type: "business", title: "Skúšobný business", status: "building", mode: "focus", parent: null, hue: 38, summary: "", notes: "", links: [], log: [], created: "2026-12-01T08:00:00.000Z", updated: "2026-12-01T08:00:00.000Z" },
  "inbox/in-a": { text: "Zavolať účtovníčke", created: "2026-12-15T08:00:00.000Z" },
  "inbox/in-b": { text: "Toto zahodiť", created: "2026-12-15T08:01:00.000Z" },
  "inbox/in-c": { text: "Starý spracovaný záznam", created: "2026-12-10T08:00:00.000Z", status: "processed", results: [] },
  "meta/state": { triageAt: "2026-12-08", foreign: "keep-me" },
  "meta/planner": { start: 480, end: 1260, cap: 360, gap: 10, foreign: "keep-me" },
};

function mock(seed) {
  const store = new Map(Object.entries(seed)), subs = [];
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const docSnap = (p) => ({ id: p.split("/").pop(), exists: store.has(p), data: () => (store.has(p) ? clone(store.get(p)) : undefined) });
  const collSnap = (c) => ({ docs: [...store.keys()].filter((k) => k.startsWith(c + "/") && k.split("/").length === 2).map(docSnap) });
  const fire = () => subs.forEach((s) => setTimeout(() => s.cb(s.kind === "doc" ? docSnap(s.path) : collSnap(s.path)), 0));
  const db = {
    doc: (p) => ({
      set: async (d) => { store.set(p, clone(d)); window.__writes.push(["set", p, Object.keys(d)]); fire(); },
      update: async (d) => { if (!store.has(p)) throw { code: "not_found" }; store.set(p, Object.assign(store.get(p), clone(d))); window.__writes.push(["update", p, Object.keys(d)]); fire(); },
      delete: async () => { store.delete(p); window.__writes.push(["delete", p, []]); fire(); },
      onSnapshot: (cb) => { subs.push({ kind: "doc", path: p, cb }); setTimeout(() => cb(docSnap(p)), 0); return () => {}; },
    }),
    collection: (c) => ({ onSnapshot: (cb) => { subs.push({ kind: "coll", path: c, cb }); setTimeout(() => cb(collSnap(c)), 0); return () => {}; } }),
  };
  window.__writes = [];
  window.__store = () => Object.fromEntries([...store.entries()].map(([k, v]) => [k, clone(v)]));
  window.claude = { use: async (n) => (n === "db" ? db : null) };
}

const results = [];
const check = (name, ok, detail) => { results.push(ok); console.log((ok ? "PASS " : "FAIL ") + name + (ok ? "" : "  -> " + detail)); };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript("(" + mock.toString() + ")(" + JSON.stringify(seed) + ")");
  await page.route("**/*", (r) => (r.request().url().startsWith("http") ? r.abort() : r.continue()));
  // A real navigation, so the init script that installs the stand-in database runs first.
  fs.writeFileSync("dist/test-page.html", html);
  await page.goto("file://" + require("path").resolve("dist/test-page.html"), { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.querySelector("#boot") && document.querySelector("#boot").hidden, null, { timeout: 15000 });

  await page.evaluate(() => { location.hash = "#inbox"; });
  await page.waitForSelector('[data-a="inTask"][data-id="in-a"]', { timeout: 5000 });
  const shown = await page.$$eval("#inboxList li", (l) => l.length);
  check("inbox shows only unprocessed captures (2 of 3)", shown === 2, "shown " + shown);

  await page.click('[data-a="inTask"][data-id="in-a"]');
  await page.waitForTimeout(600);
  await page.click('[data-a="inDel"][data-id="in-b"]');
  await page.waitForTimeout(600);
  let s = await page.evaluate(() => window.__store());
  const a = s["inbox/in-a"], b = s["inbox/in-b"];
  const taskIds = Object.keys(s).filter((k) => k.startsWith("tasks/"));
  check("capture turned into a task is kept, not deleted", !!a && a.status === "processed" && a.text === "Zavolať účtovníčke", JSON.stringify(a));
  check("capture links to the task made from it", !!a && a.results && a.results[0] && a.results[0].c === "tasks" && taskIds.includes("tasks/" + a.results[0].id), JSON.stringify(a && a.results));
  check("discarded capture is kept and marked", !!b && b.status === "discarded" && b.text === "Toto zahodiť", JSON.stringify(b));
  check("no inbox document was deleted", !(await page.evaluate(() => window.__writes.some((w) => w[0] === "delete" && w[1].startsWith("inbox/")))), "delete seen");
  const tid = taskIds[0] ? taskIds[0].split("/")[1] : "";
  check("new task id has the longer random suffix", /^t-[a-z0-9]{13,}$/.test(tid), tid);
  check("inbox list is empty after both actions", (await page.$$eval("#inboxList li", (l) => l.length)) === 0, "not empty");

  const synth = async (a) => page.evaluate((a) => { const b = document.createElement("button"); b.setAttribute("data-a", a); b.id = "synth-" + a; b.textContent = a; b.style.cssText = "position:fixed;left:0;top:0;z-index:9999"; document.body.appendChild(b); b.click(); b.remove(); }, a);
  await synth("weekDone");
  await page.waitForTimeout(500);
  s = await page.evaluate(() => window.__store());
  check("meta/state keeps a field written by someone else", s["meta/state"].foreign === "keep-me" && !!s["meta/state"].lastReview && s["meta/state"].triageAt === "2026-12-08", JSON.stringify(s["meta/state"]));
  check("meta/state was written as a field update", await page.evaluate(() => window.__writes.some((w) => w[0] === "update" && w[1] === "meta/state" && w[2].join() === "lastReview")), "no field update");

  await synth("plSet");
  await page.waitForSelector("#psGap", { timeout: 5000 });
  await page.click('[data-a="psSave"]');
  await page.waitForTimeout(500);
  s = await page.evaluate(() => window.__store());
  check("meta/planner keeps a field written by someone else", s["meta/planner"].foreign === "keep-me" && s["meta/planner"].start === 480, JSON.stringify(s["meta/planner"]));

  check("no page errors", errors.length === 0, errors.join(" | "));
  await browser.close();
  const failed = results.filter((r) => !r).length;
  console.log(failed ? `${failed} of ${results.length} checks FAILED` : `all ${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})();

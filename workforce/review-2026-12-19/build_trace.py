#!/usr/bin/env python3
"""Builds the capability traceability matrix (JSON + text) from hand-mapped rows.

Proof of the ORIGINAL capability:  V = verified in the audit by logs or output,
                                   D = documented or claimed only, no proof found.
Status of the DESTINATION today:
  KEPT     the same running thing keeps doing it unchanged; nothing to migrate yet
  TO PROVE the destination is not built; the named test must pass before the original is switched off
  DROPPED  not carried over, by a recorded owner decision (quoted)
  OPEN     no destination agreed; needs the owner's decision
"""
import json, collections, os

H = {"LU": "Luma Maison HQ", "LI": "Linua HQ", "PB": "Personal Brand HQ", "ME": "Melune HQ"}
R = []
def a(hq, agent, rows):
    for cap, proof, dtype, dest, status, test in rows:
        R.append(dict(hq=H[hq], agent=agent, capability=cap, proof=proof, dest_type=dtype,
                      destination=dest, status=status, evidence_or_test=test))

EL = "Evaluation layer"
a("LU", "ALEX", [
 ("Triage of owner inputs", "V 45 runs", "Agent", "The House", "TO PROVE", "20 real past inputs routed again; owner confirms the routing"),
 ("Diagnose failed runs", "V 107 runs", "Scheduled task", "Run health check (reports exceptions to The House)", "TO PROVE", "Replay of the 228 failed Luma runs: each classified with a cause"),
 ("HQ chat with the owner", "V 8 runs", "Agent", "The House, Luma context pack", "TO PROVE", "One week of real questions answered from Luma data with sources"),
 ("Daily brief (skill ceo-brief)", "D", "Skill + scheduled task", "Daily brief skill run by the My Brain engine", "TO PROVE", "Partial evidence: the engine wrote brief-2026-12-18. Not yet proven with Luma numbers"),
 ("Weekly review (skill weekly-business-review)", "D", "Agent + skill", "Business Analyst", "TO PROVE", "Two weekly reviews checked figure by figure against raw data"),
 ("Campaign orchestration (task luma-campaign-runner, enabled, acts outward)", "D", "None", "No destination agreed", "OPEN", "Owner said Instagram passive and no ads for Luma. Does this task keep running?"),
 ("Keep OS/data current", "D", "Scheduled task", "Data refresh job", "TO PROVE", "Seven days of refreshed files compared with the sources"),
 ("Browser tasks in the owner's Chrome: Etsy draft creation", "V", "Scheduled task", "luma-etsy-publish-window, draft only since 19 Dec", "KEPT", "Task file changed 19 Dec; first unattended draft-only run still to be observed"),
])
a("LU", "MAYA", [
 ("Weekly Instagram packages", "V 64 deliverables", "Agent", "Shop Content Producer, at the passive minimum", "TO PROVE", "One month of minimum posts with shop links passes the content card"),
 ("Captions", "V", "Agent", "Shop Content Producer", "TO PROVE", "Same test"),
 ("Stories", "V", "None", "Not carried over", "DROPPED", "Owner, Luma interview: Instagram passive minimum only"),
 ("Instagram strategy and reel planning", "V", "None", "Not carried over", "DROPPED", "Owner: Luma content moves to her main profile; no reels for Luma"),
 ("Pinterest pins", "D", "Agent + scheduled task", "Shop Content Producer and the publishing queue", "TO PROVE", "Ten pins produced, queued and confirmed live"),
 ("Email sequences", "D", "None", "Not carried over", "DROPPED", "Owner: website and email stay passive"),
 ("Read results", "D", "Agent", "Business Analyst", "TO PROVE", "Covered by the weekly review test"),
 ("Skill brand-voice (Luma)", "V", "Skill", "Skill library, Luma context pack", "TO PROVE", "One copy in the library; used in a passing content test"),
 ("Scripts build_ig_week_*.py", "V", "Tool", "Kept in the repository, unused while Instagram is passive", "KEPT", "Files stay where they are"),
])
a("LU", "VERA (Luma)", [
 ("QA of products, listings and content", "V 99 runs, 55 pass, 42 fail", "Evaluation layer", EL + ": cards for Etsy product, Etsy listing, shop content", "TO PROVE", "Her 99 past verdicts replayed: the layer must agree on at least 90 percent and catch every past fail"),
 ("100-point score, reject below 85", "V", "Evaluation layer", EL + " scoring; 85 carried over as the starting pass mark", "TO PROVE", "Same replay"),
 ("Skill product-quality-check", "V", "Evaluation card", "Becomes the Etsy digital product card", "TO PROVE", "Every item of the old checklist mapped to a criterion; none lost"),
 ("Competitive QA (compare with competitors)", "D", "Evaluation layer", "Criterion 'stands beside the top three competing listings'", "TO PROVE", "Five products scored with competitor listings attached"),
])
a("LU", "IVY", [
 ("Website pages and copy", "V 34 done", "None", "Not carried over while the website is passive", "DROPPED", "Owner: website passive. Unique capability: returns only if she reactivates the site"),
 ("Customer packages and delivery files (build_package.py)", "V", "Agent", "Product Builder", "TO PROVE", "Three packages built and opened on a clean machine"),
 ("Releases and live checks of the site", "V", "None", "No owner while passive", "OPEN", "Do you want a small monthly 'site is up and checkout works' check?"),
 ("Screenshots and demos", "V", "Agent", "Designer (listing images)", "TO PROVE", "Listing image set for one product passes the listing card"),
 ("Deploy on the word 'nasaď'", "D", "None", "Not carried over while passive", "DROPPED", "Owner: website passive"),
 ("Script build_v2.py", "V", "Tool", "Kept in the repository", "KEPT", "File stays where it is"),
])
a("LU", "NELA", [
 ("Etsy pipeline end to end", "V 17 done", "Workflow service", "Etsy line as a fixed sequence: Analyst, Planner, Builder, Designer, Listing Writer, evaluation, draft", "TO PROVE", "Three products taken from idea to Etsy draft without manual repair"),
 ("Listings (skill create-listing)", "V", "Agent + skill", "Listing Writer", "TO PROVE", "Ten listings pass the listing card"),
 ("Shop review (skill shop-review)", "V", "Agent + skill", "Business Analyst", "TO PROVE", "One shop review checked against Etsy's own figures"),
 ("Roadmap (skills product-roadmap, monthly-strategy)", "V", "Agent + skill", "Product Planner", "TO PROVE", "One monthly plan the owner accepts"),
 ("Skill weekly-intelligence", "V", "Agent + skill", "Market and Trend Analyst", "TO PROVE", "Two weekly reports with sources"),
 ("Skill create-product", "V", "Agent + skill", "Product Builder", "TO PROVE", "Covered by the pipeline test"),
 ("Listing audit from Etsy statistics", "D", "Agent + skill", "Business Analyst", "TO PROVE", "Access to Etsy statistics is itself unverified; proven only once a real audit is produced"),
])
a("LU", "STUDIO", [
 ("Build xlsx, HTML apps, PDFs", "V 20 runs", "Agent", "Product Builder", "TO PROVE", "Three finished products pass the product card"),
 ("ZIP packages", "V", "Agent", "Product Builder", "TO PROVE", "Same test"),
 ("Self-test of the product", "V", "Agent + evaluation", "Product Builder self-check, then automatic checks of the evaluation layer", "TO PROVE", "Planted formula error is caught"),
 ("Google Sheets versions", "D", "Agent", "Product Builder", "TO PROVE", "One Sheets product delivered and opened by the owner"),
 ("Skills html-app-standard, printable-product-standard", "V", "Skill", "Skill library", "TO PROVE", "One copy each; used in a passing test"),
])
a("LU", "MUSE", [
 ("Visual direction", "V 12 runs", "Agent", "Designer", "TO PROVE", "Owner accepts the direction for three products"),
 ("Listing images and thumbnails", "V", "Agent", "Designer", "TO PROVE", "Image sets pass the listing card"),
 ("Reel graphics and covers", "D", "None", "Not carried over for Luma", "DROPPED", "Owner: no reels for Luma"),
 ("Skill listing-visual-system", "V", "Skill", "Skill library", "TO PROVE", "One copy; used in a passing test"),
])
a("LU", "NOVA", [
 ("Score product opportunities", "V 6 done", "Agent", "Product Planner", "TO PROVE", "Ten opportunities scored with the data shown"),
 ("Roadmap", "V", "Agent", "Product Planner", "TO PROVE", "Monthly plan accepted by the owner"),
 ("Bundles", "D", "Agent", "Product Planner", "TO PROVE", "One bundle proposal with numbers"),
 ("Skill product-ideation", "V", "Skill", "Skill library", "TO PROVE", "One copy; used in a passing test"),
])
a("LU", "SCOUT", [
 ("Niche and demand research", "V 7 runs", "Agent", "Market and Trend Analyst", "TO PROVE", "Three research notes with checkable sources"),
 ("Trends", "V", "Agent", "Market and Trend Analyst", "TO PROVE", "Same"),
 ("Seasonal monitoring", "D", "Agent on a schedule", "Market and Trend Analyst", "TO PROVE", "Calendar of the next 90 days delivered and checked"),
 ("Skills product-research, keyword-research, complaint-mining", "V", "Skill", "Skill library (keyword-research: the copy shared with LEX becomes one)", "TO PROVE", "One copy each"),
])
a("LU", "ATLAS", [
 ("Competitor shops and listings", "V 8 runs", "Agent", "Market and Trend Analyst", "TO PROVE", "Five competitor profiles with links"),
 ("Pricing and gaps", "V", "Agent", "Market and Trend Analyst, handed to the Product Planner", "TO PROVE", "Price recommendation with the listings it is based on"),
 ("Review analysis", "D", "Agent + skill", "Market and Trend Analyst with complaint-mining", "TO PROVE", "One analysis from real reviews"),
 ("Skill competitor-analysis", "V", "Skill", "Skill library", "TO PROVE", "One copy"),
])
a("LU", "LEX", [
 ("Keywords", "V 8 runs", "Agent", "Listing Writer", "TO PROVE", "Keyword sets with the source of each number"),
 ("Titles and 13 tags", "V", "Agent", "Listing Writer", "TO PROVE", "Ten listings pass the automatic Etsy format checks"),
 ("SEO audits", "D", "Agent", "Listing Writer, with figures from the Business Analyst", "TO PROVE", "One audit of five live listings"),
])
a("LU", "REEL DIRECTOR (Luma)", [
 ("Hooks and scripts for Luma reels", "V in activity log", "None", "Not carried over", "DROPPED", "Owner: no reels for Luma"),
 ("Cut from raw footage", "D", "None", "Not carried over for Luma (the Video Editor does this for the personal brand)", "DROPPED", "Owner: no reels for Luma"),
 ("Covers", "D", "None", "Not carried over", "DROPPED", "Same decision"),
 ("Post-publish read-out", "D", "None", "Not carried over", "DROPPED", "Same decision"),
])
a("LU", "FINANCE CONTROLLER", [
 ("Check the logic and numbers of finance products", "D", "Evaluation card", EL + ": finance fact checklist, hard fail", "TO PROVE", "Three planted calculation errors are all caught"),
 ("FIN OK gate before the owner", "D", "Evaluation layer", "Hard-fail criterion on the Etsy product card for finance products", "TO PROVE", "Same"),
 ("Keep FINANCE-PLAYBOOK (25 KB, exists)", "V file exists", "Knowledge", "Luma context pack; freshness tracked in the source list", "TO PROVE", "Registered as a source with its date"),
 ("Teach MAYA and REEL DIRECTOR", "D", "None", "Not carried over", "DROPPED", "Both pupils are deprecated"),
])
a("LI", "ORION", [
 ("Daily data refresh (skill refresh-hq)", "V 30 runs, partial since 5 Dec", "Scheduled task", "linua-hq-daily-operations, kept as it is", "KEPT", "Runs today; the partial result since 5 Dec must be repaired before it counts as healthy"),
 ("Daily briefing", "V", "Agent", "Business Analyst (Monday and Thursday report, leading numbers first)", "TO PROVE", "Four reports checked against raw numbers"),
 ("Track owner decisions", "V", "Agent", "The House and My Decisions", "TO PROVE", "Every decision of two weeks found again with its date"),
 ("Assign tasks", "V", "Agent", "The House", "TO PROVE", "Covered by the routing test"),
 ("Verify finished work", "D", "Evaluation layer", EL, "TO PROVE", "Never proven for ORION; proven by the evaluation replay"),
 ("Exceptions and escalation", "V", "Agent", "The House", "TO PROVE", "Five staged exceptions all reach the owner"),
 ("Runs table and mobile sync file", "V", "Scheduled task", "Existing job, unchanged", "KEPT", "Runs today"),
 ("Hourly owner replies", "V", "Scheduled task", "linua-hq-ceo-replies, unchanged", "KEPT", "Runs today; replaced only when replies in My Brain are proven"),
 ("Weekly numbers", "D", "Agent", "Business Analyst", "TO PROVE", "Covered by the report test"),
 ("Backups", "D", "Scheduled task", "Backup job", "TO PROVE", "No proof ORION ever made one; a restore drill is the test"),
])
a("LI", "KAIRO", [
 ("Send first emails and follow-ups within limits", "V 22 runs", "Agent + existing engine", "Outreach Agent on the existing sales_engine.py (send window and limits stay in the engine)", "KEPT", "Task kairo-b2b-send runs today; the agent around it changes only after two weeks side by side"),
 ("Record in CRM workbook and run folder", "V", "Existing engine", "sales_engine.py, unchanged", "KEPT", "Runs today"),
 ("Read replies, read only", "V", "Scheduled task", "kairo-b2b-inbox, unchanged", "KEPT", "Runs today"),
 ("Report to HQ", "V", "Agent", "Business Analyst report", "TO PROVE", "Covered by the report test"),
 ("Any interested contact goes to the owner at once", "V rule", "Escalation rule", "Outreach Agent rule, enforced in the inbox task", "TO PROVE", "A staged interested reply reaches her within one run"),
 ("Engine tests (l0_tests, live_tests)", "V", "Evaluation lab", "Imported as the first regression set for outreach", "TO PROVE", "All existing tests still pass after import"),
 ("Lead research", "D", "Agent", "Outreach Agent", "TO PROVE", "Twenty leads checked by hand for fit"),
 ("Quotes and samples", "D", "Owner", "The owner, after the hand-over of an interested contact", "DROPPED", "Owner: an interested contact comes to her"),
])
a("LI", "VERA (Linua)", [
 ("Reel batches into HQ", "V", "Agent", "Shop Content Producer (task linuacars-reel-batches keeps running meanwhile)", "KEPT", "Runs today; new producer proven on two batches beside it"),
 ("Pinterest pin scheduling", "V run 15 Dec", "Agent + scheduled task", "Shop Content Producer and the publishing queue (vera-pinterest-gift-pins keeps running meanwhile)", "KEPT", "Runs today"),
 ("Creator outreach and follow-ups", "V 52 runs", "Agent", "Outreach Agent (vera-creator-outreach keeps running meanwhile)", "KEPT", "Runs today; budget of 150 a month becomes a hard limit"),
 ("Weekly organic review", "V 23 Nov to 14 Dec", "Agent", "Business Analyst (vera-organic-weekly-review keeps running meanwhile)", "KEPT", "Runs today"),
 ("Magnet ideas", "V", "Agent", "Shop Content Producer (linua-magnet-ideas keeps running meanwhile)", "KEPT", "Runs today"),
 ("Paid campaign proposals", "D", "None", "No destination agreed", "OPEN", "Linua growth is organic plus creators. Confirm that paid campaigns are out"),
 ("Experiments", "D", "Agent", "Business Analyst, one test at a time", "TO PROVE", "One experiment with a stated question, a number and a result"),
 ("Skill 'vera' (one large file)", "V", "Skill", "Split into library skills: reel batch, pin, creator outreach, weekly review", "TO PROVE", "Every instruction of the old file found in exactly one new skill"),
])
a("LI", "ELIAS", [
 ("Weekly numbers update (numbers.md)", "V 4 tasks", "Agent", "Business Analyst", "TO PROVE", "Covered by the report test"),
 ("Unit economics", "V", "Agent", "Business Analyst", "TO PROVE", "One product costed with every figure sourced"),
 ("Stripe and Printify reconciliation", "D", "Agent", "Business Analyst", "TO PROVE", "Access unverified; one month reconciled to the cent"),
 ("Cash view", "D", "Agent", "Business Analyst, shown in the Treasury room", "TO PROVE", "Month figure equals the bank figure"),
])
a("LI", "SOREN", [
 ("Conversion diagnosis", "V 2 tasks", "Agent", "Shop Operator with Business Analyst data", "TO PROVE", "One diagnosis that names the page and the number"),
 ("Store changes as drafts", "V", "Agent", "Shop Operator (may change texts, prices, pages; never adds products)", "TO PROVE", "Five changes with before and after and a tested undo"),
 ("Order to Printify check, order monitoring", "D", "Scheduled task", "Order check job; exceptions to the Shop Operator", "TO PROVE", "A staged stuck order is reported the same day"),
])
a("LI", "VESPER", [
 ("Review deliverables, approve or return", "V some events", "Evaluation layer", EL, "TO PROVE", "Evaluation replay"),
 ("Never reviews own work", "D", "Evaluation layer", "Structural: the judging run never sees the maker's reasoning and cannot edit", "TO PROVE", "Shown by the layer's own test set"),
])
a("LI", "REN", [("No capability recorded (a name only)", "none", "None", "Nothing to carry over", "DROPPED", "Audit: no definition, no runs")])
a("LI", "Supervízor", [("Supervision of other agents (no output found; switched off 8 Dec)", "none", "Module", "Performance Intelligence takes over monitoring", "DROPPED", "Audit: disabled, no runs to preserve")])
a("PB", "Brand Director (main session)", [
 ("Brief the specialists through skills", "V", "Agent", "The House, Personal Brand context pack", "TO PROVE", "One week of content produced through The House"),
 ("Resolve trade-offs", "V", "Agent", "The House; unclear cases go to the owner", "TO PROVE", "Same week: every trade-off logged"),
 ("Write dashboard posts, references, B-roll notes", "V", "Agent", "Personal Brand Writer (posts), Video Editor (references and B-roll)", "TO PROVE", "Same week"),
 ("Update STATUS.md and LEARNINGS.md", "V", "Agent + module", "The House writes status; learnings go through improvement proposals", "TO PROVE", "Status of the week matches what happened"),
 ("Update the My Brain item at session end", "D", "Scheduled task", "My Brain engine mirror", "TO PROVE", "Never proven for the Director; the engine mirror exists but its item mirror has not been observed running"),
 ("Run ig_sync at session start", "V 18 Dec", "Scheduled task", "Daily Instagram numbers sync", "TO PROVE", "Seven daily files in a row"),
 ("Website deploys of the personal brand site", "V", "Agent", "Shop Operator, each deploy approved by the owner", "OPEN", "Confirm who should own the personal brand website"),
 ("Nothing reaches the owner without a quality pass", "D", "Evaluation layer", EL + " gate", "TO PROVE", "Never enforced before; enforced by the workflow"),
 ("Skills reel, cut, carousel, weekly-plan, trend-report, content-principles", "V", "Skill", "Skill library, rewritten after the 17 Dec rebrand", "TO PROVE", "Each skill passes its own test with the new positioning"),
])
a("PB", "Quality Editor", [
 ("Score against QUALITY-CHECKLIST, pass at 85", "V scorecards", "Evaluation card", EL + ": reel script card and carousel card", "TO PROVE", "Past scorecards replayed plus the owner's own verdicts on the same pieces"),
 ("Hard-fail BLOCK", "V", "Evaluation layer", "Hard-fail criteria", "TO PROVE", "Planted hard fails all blocked"),
 ("Exact line edits", "V", "Evaluation layer + agent", "The layer names the exact line and the reason; the Personal Brand Writer rewrites. The layer itself never edits", "TO PROVE", "Ten returned scripts: every note points to a line"),
 ("Technical checks of cuts: frames, transcript, loudness", "D", "Evaluation layer", "Automatic checks on the video file", "TO PROVE", "Never proven; five cuts measured, one with planted loudness error"),
 ("Name what it cannot judge", "V", "Evaluation layer", "Field 'not judged' in every result", "TO PROVE", "Present in every result of the replay"),
])
a("PB", "Head Writer", [
 ("Hooks in two families", "V", "Agent", "Personal Brand Writer", "TO PROVE", "Blind test: owner picks between old and new hooks"),
 ("Full spoken script", "V", "Agent", "Personal Brand Writer, built on her voice corpus", "TO PROVE", "Blind test: at least 7 of 10 scripts rated 'sounds like me'"),
 ("On-screen text and caption", "V", "Agent", "Personal Brand Writer", "TO PROVE", "Same test"),
 ("Brackets for facts only she knows", "V", "Agent + evaluation", "Writer rule; an invented personal fact is a hard fail", "TO PROVE", "Planted invented fact is blocked"),
 ("Propose learnings", "D", "Module", "Improvement proposals", "TO PROVE", "First proposal raised from real feedback"),
 ("DM replies", "D", "Agent", "Personal Brand Writer, drafts only; she sends", "TO PROVE", "Ten drafts rated by the owner"),
])
a("PB", "Art Director", [
 ("Build and render carousels", "V", "Agent", "Designer", "TO PROVE", "Three carousels pass the carousel card after the signature visual is decided"),
 ("Reel covers", "V", "Agent", "Designer", "TO PROVE", "Same"),
 ("Photo selection", "V", "Agent", "Designer", "TO PROVE", "Same"),
 ("Own VISUAL.md", "V", "Knowledge", "Personal Brand context pack; Designer proposes changes, owner approves", "TO PROVE", "Registered as a source; signature visual still to be decided by the owner"),
 ("Grid preview against the last six posts", "D", "Agent", "Designer", "TO PROVE", "Never proven; one preview delivered"),
 ("Keep design tokens in sync across dashboard, Spec.jsx and CSS", "D", "Agent", "Designer", "TO PROVE", "Never proven; automatic comparison of the three files"),
])
a("PB", "Reel Director", [
 ("Shot list and B-roll picks", "V", "Agent", "Video Editor", "TO PROVE", "Three reels from raw footage"),
 ("Reference reel analysis", "V", "Agent", "Video Editor", "TO PROVE", "Same"),
 ("Cut with captions and cutaways", "V 103 entries in cuts/", "Agent", "Video Editor", "TO PROVE", "Three cuts pass the video card and the owner's eye"),
 ("Studio clean cut, spec and 4K render", "V", "Agent", "Video Editor", "TO PROVE", "Same"),
 ("Own quality check before hand-over", "V", "Agent + evaluation", "Self-check, then the evaluation layer", "TO PROVE", "Same"),
 ("Edit the project through specproj.py", "D", "Agent", "Video Editor", "TO PROVE", "Never proven; one edit applied and re-rendered"),
])
a("PB", "Psychology Advisor", [
 ("Concept notes with sources", "V 14 notes", "Agent", "Psychology Advisor (retained)", "TO PROVE", "Five notes: every source opened and checked"),
 ("Evidence strength", "V", "Agent", "Psychology Advisor", "TO PROVE", "Same"),
 ("Safe wording", "V", "Agent", "Psychology Advisor", "TO PROVE", "Same"),
 ("Verdict OK / FIX / BLOCK on every psychology script", "D", "Agent + evaluation", "Psychology Advisor verdict required by the reel script card when the topic is psychology", "TO PROVE", "Never proven as 'every script'; enforced by the workflow"),
 ("Propose concepts", "V", "Agent", "Psychology Advisor", "TO PROVE", "Same"),
])
a("PB", "Content Strategist", [
 ("Weekly ranked plan", "V ran 4 times", "Skill", "Weekly plan skill, run by The House", "TO PROVE", "Two weekly plans the owner accepts"),
 ("Angle and objective per piece", "V", "Skill", "Weekly plan skill", "TO PROVE", "Same"),
 ("Series continuity", "V", "Skill", "Weekly plan skill", "TO PROVE", "Same"),
 ("Pillar balance", "V", "Skill + evaluation", "Weekly plan skill; the mix she set (about 40 percent AI, 30 psychology, rest lifestyle) is checked automatically", "TO PROVE", "Mix computed for each plan"),
 ("Findings into AUDIENCE.md", "V", "Agent", "Market and Trend Analyst writes; source tracked", "TO PROVE", "File updated with dated entries"),
 ("Weekly numbers review", "D", "Agent", "Business Analyst", "TO PROVE", "Covered by the report test"),
])
a("PB", "Trend & Audience Scout", [
 ("Monday trend report", "V one note, 9 Dec", "Agent on a schedule", "Market and Trend Analyst", "TO PROVE", "Four Mondays in a row, with links"),
 ("Audience phrases (language bank)", "D", "Agent", "Market and Trend Analyst, into the Personal Brand pack", "TO PROVE", "Bank with the source of each phrase"),
 ("Watch list", "D", "Agent", "Market and Trend Analyst", "TO PROVE", "List delivered and updated weekly"),
 ("Save reference reels", "V", "Agent", "Market and Trend Analyst, handed to the Video Editor", "TO PROVE", "Same four weeks"),
 ("Top three recommendations", "V", "Agent", "Market and Trend Analyst", "TO PROVE", "Same four weeks"),
])
a("ME", "Alex (Melune)", [
 ("Priorities and sequencing", "V 2 batches", "Agent", "The House, Melune context pack", "TO PROVE", "Two weeks of Melune work run through The House"),
 ("Delegation plan and dependencies", "V", "Agent", "The House", "TO PROVE", "Same"),
 ("Founder summaries", "D", "Agent", "Business Analyst daily numbers", "TO PROVE", "Seven daily lines checked against Shopify"),
 ("Decision briefs", "D", "Agent", "The House, into My Decisions", "TO PROVE", "Three briefs she can decide from without asking back"),
])
a("ME", "Maya (Melune)", [
 ("Brand positioning (one research document with checked citations)", "V", "Knowledge", "Melune context pack; the document is kept as a source", "KEPT", "File stays where it is"),
 ("Launch strategy and marketing plans", "D", "Agent", "Shop Content Producer (content plan)", "TO PROVE", "One monthly plan the owner accepts"),
 ("Customer research", "V", "Agent", "Market and Trend Analyst", "TO PROVE", "One note with sources"),
 ("Campaign planning", "D", "Agent", "Shop Content Producer", "TO PROVE", "Same plan test"),
])
a("ME", "Ivy (Melune)", [
 ("Shopify readiness", "V", "Agent", "Shop Operator", "TO PROVE", "Checklist run on the live shop"),
 ("Product pages", "V", "Agent", "Shop Operator", "TO PROVE", "Three page changes with before and after"),
 ("UX and customer journey", "V", "Agent", "Shop Operator", "TO PROVE", "One walk-through from landing to checkout with findings"),
 ("Theme change proposals, deployed and verified", "V 52 edits", "Agent", "Shop Operator", "TO PROVE", "One theme change with a tested undo"),
 ("Admin copy instructions", "D", "Agent", "Shop Operator", "TO PROVE", "Same"),
])
a("ME", "Muse (Melune)", [
 ("Creative direction", "V one output", "Agent", "Designer for the look; Shop Content Producer for the content line", "TO PROVE", "Owner accepts one month of content direction"),
 ("Content ideas and content plan", "D", "Agent", "Shop Content Producer", "TO PROVE", "Plan test"),
 ("Instagram content and captions", "D", "Agent", "Shop Content Producer", "TO PROVE", "Twenty posts pass the shop post card; a sample of five shown to her as proof"),
 ("Reel scripts", "D", "Agent", "Shop Content Producer", "TO PROVE", "Three scripts pass the card"),
])
a("ME", "Vera (Melune)", [
 ("Review of delivered work", "V batch reviews", "Evaluation layer", EL, "TO PROVE", "Evaluation replay"),
 ("Find inconsistencies (found the TC-0009 / TC-0010 conflict)", "V", "Evaluation layer + module", "Consistency check; conflicts between sources go to the Knowledge Update Engine", "TO PROVE", "The same conflict planted again is found"),
 ("Launch conditions and readiness", "D", "Evaluation card", "One-off shop readiness checklist", "TO PROVE", "Checklist run once on the live shop"),
 ("Risks", "V", "Agent", "The House, as exceptions to the owner", "TO PROVE", "Staged risk reaches her"),
])
a("ME", "Scout (Melune)", [("Market and web trend research", "none", "Agent", "Market and Trend Analyst", "TO PROVE", "Never proven; one research note with sources")])
a("ME", "Atlas (Melune)", [("Competitor analysis", "V one research", "Agent", "Market and Trend Analyst", "TO PROVE", "One competitor profile set with links")])
a("ME", "Nova (Melune)", [("Product ideas and catalogue decisions", "V one document", "Owner", "The owner adds products herself; ideas may arrive as suggestions from the Analyst", "DROPPED", "Owner: new products are added by her")])
a("ME", "Lex (Melune)", [("Policy and terms drafts", "V one draft", "Skill", "Policy drafting skill, on request, run by the Shop Operator; owner approves", "TO PROVE", "One policy redrafted and compared with the old draft")])
a("ME", "Operator (Melune)", [
 ("Act on founder notes in HQ", "V 299 runs", "Scheduled task", "melune-hq-founder-inbox, unchanged; later The House", "KEPT", "Runs today"),
 ("Post approved Instagram posts", "V 23 published", "Scheduled task", "melune-ig-daily-post, unchanged", "KEPT", "Runs today"),
 ("Schedule Threads and Pinterest", "V 24 published until 8 Dec", "Scheduled task", "melune-schedule-week, unchanged", "KEPT", "Enabled, but nothing published since 8 Dec and its time zone check now fails; must be repaired before it counts as healthy"),
 ("Daily engagement brief", "V 23 runs", "Scheduled task", "melune-ig-engagement-brief, unchanged (owner wants to keep it)", "KEPT", "Runs today"),
 ("Record state in Core through ./mel", "V", "Tool", "Kept", "KEPT", "Tool stays where it is"),
 ("Daily Shopify snapshot", "D", "Scheduled task", "Daily numbers job, read by the Business Analyst", "TO PROVE", "Never proven; seven daily snapshots equal to Shopify"),
])

out = os.path.dirname(os.path.abspath(__file__))
for i, r in enumerate(R, 1):
    r["id"] = f"CAP-{i:03d}"
json.dump(R, open(os.path.join(out, "capability-traceability.json"), "w"), ensure_ascii=False, indent=1)

st = collections.Counter(r["status"] for r in R)
pr = collections.Counter("verified" if r["proof"].startswith("V") else ("documented only" if r["proof"].startswith("D") else "no evidence") for r in R)
agents = collections.OrderedDict()
for r in R:
    agents.setdefault((r["hq"], r["agent"]), []).append(r)

L = []
L.append("CAPABILITY TRACEABILITY MATRIX. 19 December 2026. For review. Nothing has been migrated.")
L.append("")
L.append("WHAT THIS IS")
L.append(f"Every responsibility, skill and claimed capability of the original 39 agents, {len(R)} rows in all, each mapped to exactly one destination. It works one level below the Migration Blueprint, which maps agents; this maps what they can do.")
L.append("")
L.append("HOW TO READ A ROW")
L.append("Original proof: V means the audit found logs or output; D means it is only written in a description; 'none' means nothing was found.")
L.append("Status of the destination today:")
L.append("- KEPT: the same running task or file keeps doing it, unchanged. Nothing to migrate yet.")
L.append("- TO PROVE: the destination does not exist yet. The named test must pass before the original is switched off.")
L.append("- DROPPED: not carried over, because of a decision you already made. The decision is quoted.")
L.append("- OPEN: no destination agreed. It needs your decision.")
L.append("")
L.append("THE HONEST PART ABOUT EVIDENCE")
L.append("You asked for evidence that each replacement can perform what it inherits. Today that evidence exists for none of the new agents, because none of them is built. What exists is: the proof that the original could do it (column 'original proof'), and the exact test the replacement must pass (last column). The matrix gains its evidence row by row during the build; each passed test is recorded with its date and result, and an original agent can be switched off only when all of its rows are KEPT, DROPPED by your decision, or proven.")
L.append("")
L.append("TOTALS")
L.append(f"Rows: {len(R)}. KEPT {st['KEPT']}, TO PROVE {st['TO PROVE']}, DROPPED {st['DROPPED']}, OPEN {st['OPEN']}.")
L.append(f"Original proof: verified {pr['verified']}, documented only {pr['documented only']}, no evidence {pr['no evidence']}.")
L.append("")
L.append("OPEN: NEEDS YOUR DECISION")
for r in R:
    if r["status"] == "OPEN":
        L.append(f"- {r['id']} {r['agent']} ({r['hq']}): {r['capability']}. {r['evidence_or_test']}")
L.append("")
L.append("DROPPED: PLEASE CONFIRM EACH ONE STILL MATCHES YOUR DECISION")
for r in R:
    if r["status"] == "DROPPED":
        L.append(f"- {r['id']} {r['agent']} ({r['hq']}): {r['capability']}. Reason: {r['evidence_or_test']}")
L.append("")
L.append("UNIQUE CAPABILITIES THAT ONLY ONE ORIGINAL AGENT HAD")
L.append("These are the ones a merge could silently lose, so each is named: website pages and releases (IVY, Luma); finance fact checking (FINANCE CONTROLLER); psychology verdicts (Psychology Advisor); video cutting and 4K render (Reel Director, Personal Brand); B2B email engine (KAIRO); Shopify theme edits (Ivy, Melune); posting into her logged-in Instagram and Threads (Operator, Melune); Etsy draft creation in her Chrome (ALEX); policy drafting (Lex, Melune); carousel rendering (Art Director). Each has its own row below.")
L.append("")
L.append("THE MATRIX")
for (hq, ag), rows in agents.items():
    L.append("")
    L.append(f"{ag.upper()}  ({hq})")
    for r in rows:
        L.append(f"{r['id']}  {r['capability']}")
        L.append(f"   original proof: {r['proof']}  |  goes to: {r['destination']} [{r['dest_type']}]  |  {r['status']}")
        L.append(f"   {'evidence today' if r['status']=='KEPT' else 'reason' if r['status'] in('DROPPED','OPEN') else 'test before switch-off'}: {r['evidence_or_test']}")
open(os.path.join(out, "capability-traceability.txt"), "w").write("\n".join(L) + "\n")
print(len(R), dict(st), dict(pr), len(agents))

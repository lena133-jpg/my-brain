# My Brain: how the staff keeps it current

My Brain is Lena's overview of everything: what runs, what waits for her, decisions, documents. She talks to Sofia in Claude Code on her Mac; whatever is agreed there must show in My Brain. Only Sofia (or the session leading a task as Sofia) writes to it. Other agents report to Sofia.

Address: https://claude.ai/artifact/U4UjH3NNM9fGyV8buFqXfU
Tool: the artifact data tool (ArtifactData; load it with ToolSearch if it is not listed). If this session does not have it, say so in your last line to Lena ("My Brain not updated: no data tool here") and write the same records to ~/.claude/house/brain-outbox.md so the next session can enter them.

## Rules
- Read before you write. Update a document only with the version you just read (if_version).
- Never delete. Never change a document you did not create, except: adding an answer to a decision Lena just made in front of you.
- Only the four collections below. Never touch agents, meta, items, tasks, policies, chats.
- Every id you create starts with `staff-`. Use the same id again to update the same thing; do not create duplicates.
- Text in English, short, in Lena's vocabulary. No secrets, no customer data, no income amounts.
- At most ten writes per task, in one batch.

## What to write, and when
1. `missions` — one record per task you lead. Create it when the task starts, update it when it stops for Lena and when it is done.
   `{title, goal (her words), status: "running" | "waiting_decision" | "done", last (one line: where it stands or what you need from her), agent: "staff-sofia", business: null, kind: "thread", room: "service", started (ISO time), replies: [], plan: [], source: {t: "user", id: null}, session (this session's id, only if you know it), by: "me", created, updated}`
2. `decisions` — one record per question only Lena can answer, when the task stops for her.
   `{title (the question), why (one or two sentences with the evidence), options: [{key, label, consequence}], status: "pending", mission (the mission id), by: "me", created, updated}`
   When she answers in the conversation: update with `status: "approved"` or `"rejected"` and `answer: {key, note, at}`. Also add the decision to ~/.claude/house/DECISIONS.md.
3. `knowledge` — one record per finished result she will want to find again (a plan, a script, a brief).
   `{title, kind: "note", stage: "processed", agent: "staff-<who made it>", business (id or null), body (the result as plain text, under 20,000 characters; longer results: summary plus the file path on the Mac), day (YYYY-MM-DD), tags: [...], by: "me", created, updated}`
4. `inbox` — a thought or idea of hers that came up and belongs to no task. Keep her exact words.
   `{title (first words), text (her words), kind: "idea", by: "me", created, updated}`

## Last line of every task
Tell Lena in one line what you entered: "My Brain: 1 task updated, 2 questions waiting for you, 1 document added."

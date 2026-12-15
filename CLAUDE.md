# My Brain: rules for Claude sessions

This repository is the single home of the My Brain app code, the core data schema and, later, the engine's capabilities. The owner writes in Slovak; reply to her in Slovak.

## Hard rules

- **One publisher.** The My Brain app (artifact `https://claude.ai/artifact/QV1td6TYvmxY8Pc79FGPdX`) is published only from this repository, from a session working in it. Sessions of other projects write data to the app's database; they never republish the app.
- **Read the live version first.** Before any publish, read the live artifact and compare it with the newest file in `app/published/`. If they differ, someone published from elsewhere: stop, save the live version as a new snapshot, and tell the owner.
- **Demo first.** Every app change is published to the demo copy (`https://claude.ai/artifact/Wbp3gJF9o3dVJxsrBB4vLZ`) and checked there before it goes to the real app. Publishing to the real app needs the owner's approval for that change.
- **No secrets, no business data.** Never commit passwords, tokens, API keys, `.env` files, customer data, financial documents or exports of the app's database. Media and business documents do not belong here either.
- **Schema is additive.** Do not rename, retype or remove a field or collection that the published app uses. New fields are optional. Bump `schema/core-schema.v*.json` and record the change.
- **Data writes.** Field-level updates with the last read version; whole-document `set` only when creating. Never hard-delete the owner's data; archive instead.
- **Nothing irreversible without approval.** Data migrations, deletions, changes to the owner's HQ folders and anything published outside need her explicit yes for that specific action.

## Layout

- `app/published/<name>.<version id>.html`: exact snapshots of published versions. Never edit a snapshot.
- `app/src/`: the app's source, cut into files; `manifest.json` gives the order. The script is one closure split across `js/` files, so they only work concatenated in that order.
- `tools/build.py`, `tools/check.sh`: build `dist/my-brain.html` and compare it byte for byte with the newest snapshot. Run `tools/check.sh` before every publish.
- `schema/`: core schema (collections, fields, invariants, known issues of the current app).
- `docs/`: procedures.

## Verification

"Done" means verified on the owner's real work, not that code was written. Report three states separately: verified on real data, built and tested on the demo only, not verified for lack of access.

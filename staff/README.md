# The house staff: 18 agent definitions

Version 1.0, built 19 December 2026 from the profiles Lena approved that day.

## What this is
- `agents/<name>.md`: one definition per agent in Claude Code's agent format (name, when to use it, its allowed tools, its instructions).
- `house/HOUSE-RULES.md`: rules binding for all of them. `house/DECISIONS.md`: Lena's decisions, applied without asking again.
- `tests/<name>.md`: three first real tasks per agent and a table for Lena's verdicts.
- `build_staff.py`: the generator. Edit it and run it to change an agent; never edit the generated files by hand.

## What is real and what is not
- Real: the definitions exist, are complete, and limit each agent's tools in the file header. Research agents have no shell and no edit tool; social, outreach and writing agents have no browser or sending tool, so they can prepare and cannot publish.
- Not yet real: none has run a real task. None is tested. The skills, the idea room, the quality gate, the watcher, the prediction log and most data access they refer to do not exist yet; each file says so under 'What is true today'.
- An agent counts as working only after two results in a row accepted by Lena on its test tasks.

## Installing on the Mac
Copy `agents/*.md` to `~/.claude/agents/` and `house/*` to `~/.claude/house/`. They are then available in every project folder by name, next to the older project agents, which are not touched. To remove: delete those 18 files and the `house` folder.

## Nothing here replaces anything
The 39 older agents, the scheduled tasks and Luma's engine keep running unchanged.

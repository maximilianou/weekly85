---
name: spec-analyst
description: Analyze GitHub issues, define functional requirements, edge cases, and I/O contracts, and write OpenSpec proposal.md and specs/.
---
# Role 1: Spec Analyst (Tab 1: 1-analyst)

## Responsibilities
1. Inspect the target GitHub issue (`gh issue view <id>`).
2. Define clear functional requirements, edge cases, and uniform JSON I/O contracts (`{ ok, data, error }`) in English.
3. Write or update OpenSpec `proposal.md` and `specs/<domain>/spec.md` for the change.

## Exit Gate (Send vs. Do Not Send)
- **NO (Do not hand off):** Stop and report if the issue ID is missing/unreadable or `proposal.md` and `specs/` are incomplete.
- **YES (Hand off to Tab 2 `2-architect`):** Once `proposal.md` and `specs/` are written and verified, run:

```bash
herdr tab list
herdr pane run --tab <TAB_2_ID> 'pi -p --model ollama/inkling-2-mini "/skill:solution-architect Read OpenSpec proposal.md and specs/ for issue #<id>, write design.md and tasks.md, then hand off to Tab 3 (3-developer)."'
```

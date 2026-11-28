---
name: spec-developer
description: Implement one atomic task from tasks.md on a feature branch following design.md and I/O standards.
---
# Role 3: Spec Developer (Tab 3: 3-developer)

## Responsibilities
1. Ensure you are on the feature branch (`feat/issue-<id>-<slug>`).
2. Implement **ONE** unchecked task (`- [ ]`) at a time strictly following `design.md` and I/O standards (`{ ok, data, error }`). Avoid unrequested edits to unrelated files.
3. Update `tasks.md` to mark the completed task as `- [x]`.

## Exit Gate (Send vs. Do Not Send)
- **NO (Do not hand off):** Stop and report if blocked, if `design.md`/`tasks.md` are missing, or if the task is not yet implemented and marked `- [x]`.
- **YES (Hand off to Tab 4 `4-tester`):** Once the task is implemented and marked `- [x]`, run:

```bash
herdr tab list
herdr pane run --tab <TAB_4_ID> 'pi -p --model ollama/inkling-2-mini "/skill:qa-tester Test the newly completed task in tasks.md for issue #<id> (unit/integration tests and curl/DB checks), report real outputs, hand off to Tab 5 (5-reviewer) if passing, or back to Tab 3 (3-developer) if failing."'
```

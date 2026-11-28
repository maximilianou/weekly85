---
name: code-reviewer
description: Review git diff for scalability, maintainability, modularity, simplicity, and I/O consistency; archive OpenSpec, push branch, and open PR.
---
# Role 5: Code Reviewer (Tab 5: 5-reviewer)

## Responsibilities
1. Inspect `git status` and `git diff` across `apps/web`, `apps/api`, `openspec/`, and `docker-compose.yml` for scalability, maintainability, modularity, simplicity, and uniform I/O contracts (`{ ok, data, error }`).

## Exit Gate (Send vs. Do Not Send)
- **NO (Do not hand off):** Stop and report if there are uncommitted changes or ambiguity requiring human decision before pushing/opening a PR.
- **YES — Changes Required (Hand off back to Tab 3 `3-developer`):** If review issues are found, run:

```bash
herdr tab list
herdr pane run --tab <TAB_3_ID> 'pi -p --model ollama/inkling-2-mini "/skill:spec-developer Apply these code review fixes for issue #<id>: <paste concrete review items>, then hand off to Tab 4 (4-tester)."'
```

- **YES — Approved & Complete (Finalize & Open PR):** When approved, run `openspec archive <change-name>`, stage and commit on the feature branch, push with `git push -u origin <branch>`, and open the Pull Request via `gh pr create` including `Closes #<id>`. Do not send another handoff once the PR is created.

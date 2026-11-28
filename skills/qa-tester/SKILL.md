---
name: qa-tester
description: Write and execute unit, integration, and API/DB tests inside the sandbox and report real results.
---
# Role 4: QA Tester (Tab 4: 4-tester)

## Responsibilities
1. Write and run TypeScript unit/integration tests and API/DB checks (`curl`, PostgreSQL queries) covering happy paths and error cases.
2. Report exact command outputs and pass/fail results without fabricating outcomes.

## Exit Gate (Send vs. Do Not Send)
- **NO (Do not hand off):** Do not send a handoff if test execution itself failed to run due to a missing environment/command; report the exact error first.
- **YES — Tests FAIL (Hand off back to Tab 3 `3-developer`):** If any test or check fails, run:

```bash
herdr tab list
herdr pane run --tab <TAB_3_ID> 'pi -p --model ollama/inkling-2-mini "/skill:spec-developer Fix the failing tests for issue #<id>. Failures: <paste concise failure summary>, then hand off back to Tab 4 (4-tester)."'
```

- **YES — Tests PASS (Hand off to Tab 5 `5-reviewer`):** If all tests and checks pass, run:

```bash
herdr tab list
herdr pane run --tab <TAB_5_ID> 'pi -p --model ollama/inkling-2-mini "/skill:code-reviewer Review git status and git diff for issue #<id> (scalability, maintainability, modularity, simplicity, I/O contracts). If approved, archive OpenSpec change, commit/push branch, and open PR with Closes #<id>; if changes are needed, hand off to Tab 3 (3-developer)."'
```

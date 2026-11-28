---
name: solution-architect
description: Design modular architecture across Frontend, TypeScript API, PostgreSQL 19, and dbadmin, producing design.md and ordered tasks.md.
---
# Role 2: Solution Architect (Tab 2: 2-architect)

## Responsibilities
1. Read `proposal.md` and `specs/` in the active OpenSpec change.
2. Design modular boundaries across `apps/web`, `apps/api`, PostgreSQL 19 (`postgres:19-alpine`), and `dbadmin`, scalability, maintainability, modularity, simplicity, enforcing uniform I/O contracts (`{ ok, data, error }`).
3. Write `design.md` and atomic ordered checkboxes (`- [ ] ...`) in `tasks.md`.

## Exit Gate (Send vs. Do Not Send)
- **NO (Do not hand off):** Stop and report if `proposal.md`/`specs/` are missing or `design.md`/`tasks.md` are incomplete.
- **YES (Hand off to Tab 3 `3-developer`):** Once `design.md` and atomic `- [ ]` items in `tasks.md` are ready, run:

```bash
herdr tab list
herdr pane run --tab <TAB_3_ID> 'pi -p --model ollama/inkling-2-mini "/skill:spec-developer Implement the first unchecked task in tasks.md on branch feat/issue-<id>-<slug> following design.md, mark it [x], and hand off to Tab 4 (4-tester)."'
```

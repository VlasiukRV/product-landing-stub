# Tasks

One Markdown file per task.

## Naming

`NNN-short-kebab-title.md`, where `NNN` is the next free three-digit number, for example
`001-fix-docker-build-output.md`.

## Statuses

`todo` → `in-progress` → `done` (or `cancelled`). Keep the status in the file header;
do not move files between folders.

## Template

```markdown
# NNN: Title

- **Status:** todo
- **Site(s):** auto-body-shop | all | infra
- **Created:** YYYY-MM-DD

## Goal
What should be achieved and why.

## Scope
- [ ] Step 1
- [ ] Step 2

## Acceptance criteria
- How we check that the task is done.

## Notes
Decisions, links, open questions. Add a short summary of what was done when closing the task.
```

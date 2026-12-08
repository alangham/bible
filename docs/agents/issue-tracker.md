# Issue tracker: docs/TASKS.md

An issue in this repo is a numbered task in `docs/TASKS.md`. There are no GitHub issues. Do not run `gh issue`.

## Format of a task

- Heading: `## Task <N>. <Title>`. A task that corrects an earlier task gets a letter: `Task 31b`.
- The line `Status: <value>` below the heading. The values are in `docs/agents/triage-labels.md`.
- The parts `Goal:`, `Steps:` (numbered), and `Done when:`. Add the line `Accuracy review: yes` if the task changes Bible content.
- A line `---` between two tasks.
- Each task is complete in itself. Write it so that an agent can do it without reading a different task.
- Write in the style of `docs/TASKS.md` and the Names table of `CLAUDE.md`.

## Operations

- Create: add the task at the end of `docs/TASKS.md`, with the next number and `Status: needs-triage`.
- Read: find `## Task <N>.` and read to the next `---`.
- List: search `docs/TASKS.md` for the lines `## Task` and `Status:`.
- Comment: add a line `Note (<YYYY-MM-DD>): <text>` at the end of the task.
- Change the status: edit the `Status:` line.
- Close: set `Status: DONE` when the work is complete. Set `Status: wontfix` when Arthur decides not to do it.
- Do not renumber a task. Other files refer to tasks by number.

## Rules

- Only Arthur sets `ready-for-agent`. A skill can propose it in chat.
- An idea that is not a task goes to `docs/BACKLOG.md`. A design fix for a page that exists goes to `docs/POLISH.md`. A skill does not build from these two files.

## When a skill says "publish to the issue tracker"

Add a task to `docs/TASKS.md` with `Status: needs-triage`, and tell Arthur its number.

## When a skill says "fetch the relevant ticket"

Read the task by its number from `docs/TASKS.md`.

## Wayfinding operations

`/wayfinder` is not set up for this repo. Ask Arthur before you use it.

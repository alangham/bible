# Domain docs

How the engineering skills use this repo's domain documentation when they explore the codebase. This repo is single-context.

## Before exploring, read these

- **The Names table in `CLAUDE.md`**: the glossary. One name for each thing.
- **`docs/DESIGN.md`**: the decisions, in numbered sections. Read the sections that touch the area you are about to work in. `CLAUDE.md` says which sections replace which.

Do not create `CONTEXT.md`, `CONTEXT-MAP.md`, or `docs/adr/`. The `/domain-modeling` skill (reached via `/grill-with-docs` and `/improve-codebase-architecture`) would otherwise create them. In this repo, propose a change to the Names table or to `docs/DESIGN.md` in chat. Arthur approves it.

## Use the glossary's vocabulary

When your output names a domain concept (in a task title, a refactor proposal, a hypothesis, a test name), use the term as the Names table in `CLAUDE.md` defines it. Do not use a synonym. Do not use the names of the first build that the Names table forbids.

If the concept you need is not in the Names table, that is a signal: either you are inventing language the project does not use (reconsider), or there is a real gap (propose a new row to Arthur).

## Flag conflicts with a section of docs/DESIGN.md

If your output differs from a section of `docs/DESIGN.md`, name the section and stop. Do not change a design decision without Arthur's approval:

> _Differs from section 13.4 of `docs/DESIGN.md` (the World English Bible shows no 3 links), because…_

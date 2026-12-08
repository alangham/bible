# Triage labels

The skills use five triage roles. In this repo, each role is a `Status:` value of a task in `docs/TASKS.md`.

| Role in mattpocock/skills | Status in docs/TASKS.md | Meaning |
|---|---|---|
| `needs-triage` | `needs-triage` | Arthur must read and decide. |
| `needs-info` | `needs-info` | The task waits for an answer or a check. |
| `ready-for-agent` | `ready-for-agent` | Arthur approved it. Claude Code can do it. |
| `ready-for-human` | `ready-for-human` | Arthur or the designer must do it. |
| `wontfix` | `wontfix` | Arthur decided not to do it. |

`DONE` is not a triage role. It closes a task when the work is complete.

The former values: `TODO` is now `ready-for-agent`, and `BLOCKED` is now `needs-info`.

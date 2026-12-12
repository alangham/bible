# Bible site: task list

Do the tasks in this order. Do one task, then stop and report to Arthur. Each task is complete in itself: you do not need to read a different task to do it. The design is in `docs/DESIGN.md`.

Status values: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`, `DONE`. Only Arthur sets `ready-for-agent`. `docs/agents/triage-labels.md` gives the meaning of each.

The tasks that were `DONE` on 2026-12-11, Tasks 1 to 70, are in `docs/TASKS-DONE.md`. Do not read that file to do a task. A new task goes at the end of this file. For the number of a new task, search this file and `docs/TASKS-DONE.md` for the lines that start with `## Task`, and use the next number.

---

## Task 71. A report: the new design file against the old design file

Status: DONE

Accuracy review: no

Goal: A report that lists each rule of `docs/DESIGN.md` that is lost or changed in `docs/DESIGN-NEW.md`. This task changes no design file and no code. Nothing shows on the site.

Arthur decided on 2026-12-12 that the design file must have one set of rules, in the order of the parts of the site, with no history. The designer wrote `docs/DESIGN-NEW.md` from `docs/DESIGN.md` the same day: 17 chapters in place of 30 sections. The designer is the writer and the only reader of the new file. Arthur approved this review on 2026-12-12, before the new file replaces the old file. `docs/DESIGN.md` is the design until a later task replaces it.

WARNING: Do not change `docs/DESIGN.md` or `docs/DESIGN-NEW.md`. Do not correct a fault that you find. Report it.

WARNING: This task is the one exception to the rule of `CLAUDE.md` that no session reads a design file in full. Do not read the two files in the main session. Each agent of step 2 reads its own parts.

What the designer did, so that you know where a fault can be:

- A script moved the words of each old part into a chapter. Then the designer removed dates, reasons, "Arthur decided", task numbers, "as built", "the designer", "the chat", and "Claude Code", and changed each old section number to a chapter or to words.
- Where two old sections had a rule for the same part of the site, the designer kept the newer rule and wrote one rule.
- The new file has no "Not decided" list. Chapter 17 has the known limits that are still true.
- `docs/reviews/design-cleanup-map.md` gives the planned result of each of the 248 old parts: a chapter, `HIST` for a record, or `GONE` for a replaced rule.
- The designer did not read these old parts in full: 16.6, 16.9, the parts of section 21 other than 21.2 and 21.12, and the parts of section 23 other than 23.5.

Steps:

1. Read this task and `docs/reviews/design-cleanup-map.md`. Do not read the two design files.
2. Start 8 agents, one for each group of old sections: 1 to 6. 7. 8 to 14. 15. 16 to 18. 19 and 20. 21 to 23. 24 to 30. The agent for sections 1 to 6 also takes the start of the file, before section 1. Give each agent the text of steps 3 to 6 and the two warnings.
3. The agent reads each part of its group in `docs/DESIGN.md` in full, and each chapter of `docs/DESIGN-NEW.md` that the table names for those parts.
4. For each old part, the agent examines each sentence that is a rule: a sentence that says what the site shows, does, has, or must not do, or a value, a number, a name, or exact words. It gives each rule one of these results:
   - `SAME`: the new file has the rule with the same meaning. Do not list it in the report. Count it.
   - `LOST`: the new file does not have the rule, and no newer rule of the old file replaces it.
   - `CHANGED`: the new file has the rule with a different meaning, a different value, a different number, or different exact words.
   - `REPLACED`: a newer rule of the old file replaces it, and the new file has the newer rule. Do not list it. Count it.
   To find a rule in the new file, search the full new file for its key words and its values. The rule can be in a chapter that the table does not name.
5. For a part with the result `HIST` or `GONE`, the agent does the same. A rule in such a part that is still true for the site, and that the new file does not have, is `LOST`. To decide if a rule is still true, read the code or the data. Do not decide from memory.
6. The agent also reads its chapters of the new file for these faults, and lists each one:
   - `NEW`: a rule of the new file that the old file does not have. The designer says that four are from the code: the storage keys `bible-translation` and `bible-echo-links`, echo links on at the first visit, and the address `#/book/<id>/map`. Check each `NEW` rule against the code, and say what the code does.
   - `CONFLICT`: two rules of the new file that disagree.
   - `STALE`: a sentence of the new file that is history and not a rule, or that names an old section, a task, or a person.
7. Give each `LOST`, `CHANGED`, and `CONFLICT` finding of the 8 agents to the `reviewer` agent for a second reading, without the result of the first reading. The `reviewer` agent gets the old sentence and the two file names, and it gives its own result. A finding is "confirmed" when the two readings agree.
8. Write the report `docs/reviews/task-71-design-review.md`:
   - First, the numbers: for each of the 8 groups, the count of rules with each result.
   - Then one table for each kind of finding: `LOST`, `CHANGED`, `NEW`, `CONFLICT`, `STALE`. Each row has a number, as in F01, the old part, the exact words of the old file, the chapter and the exact words of the new file or "not there", "confirmed" or "not confirmed", and one sentence that says why it matters.
   - Then a list "Not checked", with each old part or each chapter that an agent did not read in full, and why.
9. Check your own report: open 10 findings that you select with a random number, and read the two files at each place. If one finding is wrong, say so in the report and check 10 more.
10. Run the `reviewer` agent on the changes, as `CLAUDE.md` says. The changes are the report only.
11. Commit these files, and no other file: `docs/DESIGN-NEW.md`, `docs/reviews/design-cleanup-map.md`, `docs/reviews/task-71-design-review.md`, `docs/BACKLOG.md`, `docs/POLISH.md`, and `docs/TASKS.md`. The designer changed `docs/BACKLOG.md` and `docs/POLISH.md` on 2026-12-12: items 11 to 14 and item 15. Each changed file is a `.md` file in `docs/`, so push with no build and no test, by step 9 of "How to work" in `CLAUDE.md`.

Done when:

- `docs/reviews/task-71-design-review.md` has the numbers, the five tables, and the list "Not checked".
- Each of the 248 old parts is in the count of one group.
- Each `LOST`, `CHANGED`, and `CONFLICT` finding has "confirmed" or "not confirmed".
- `docs/DESIGN.md` and `docs/DESIGN-NEW.md` have no change from this task: `git diff` shows no line of `docs/DESIGN.md`, and `docs/DESIGN-NEW.md` is the file of the designer.
- No file in `src/`, `e2e/`, `scripts/`, or `public/` changed.

Stop and report. In the report to Arthur, give the count of confirmed findings of each kind, and the five findings that you judge the most important.

---

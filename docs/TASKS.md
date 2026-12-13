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

## Task 72. The new design file replaces the old one, and the code has no pointer to a section or a task

Status: DONE

Accuracy review: no

Goal: `docs/DESIGN-NEW.md` becomes `docs/DESIGN.md`, the design. The old file becomes `docs/DESIGN-HISTORY.md`, a record. `CLAUDE.md` and the agent files refer to the chapters of the new file. No comment and no test title in the code gives a section number or a task number. No code changes: the built files are the same, byte for byte. Nothing shows on the site.

Arthur decided on 2026-12-12: the design file has one set of rules, in the order of the parts of the site, with no history. The designer wrote `docs/DESIGN-NEW.md` with 17 chapters. Task 71 compared it with the old file, and the designer corrected the new file for its findings. Arthur also decided that a comment in the code must not point to a section number of a document that changes. The code has approximately 606 lines with a section number and 465 references to a task number, in `src/`, `e2e/`, and `scripts/`. No rule asked for them.

WARNING: Do not change a line of code. This task changes comments, the titles of tests, and `.md` files only. The one exception is step 6a, in one test file. If a different step needs a change of code, stop and ask Arthur.

WARNING: Do not change a word of a chapter of the new design file. This task changes only its first lines, in step 2.

Steps:

1. Before you change a file, run `npm run build`. Record the name and the SHA-256 of each file in `dist/assets/` and of `dist/index.html`. Run `npm test` and `npm run test:e2e`, and record the number of tests of each run.
2. Change the names of the two files with `git mv`: `docs/DESIGN.md` to `docs/DESIGN-HISTORY.md`, then `docs/DESIGN-NEW.md` to `docs/DESIGN.md`. In the new `docs/DESIGN.md`, replace the lines between the title and the heading `## 1. Principles and scope` with these two paragraphs:

   > This file has the current rules only. It has one chapter for each part of the site. A new decision changes its chapter in place. The date and the reason of a decision go to `docs/DESIGN-HISTORY.md`, not into this file.
   >
   > `docs/DESIGN-HISTORY.md` is the design file as it was until 2026-12-12, with its 30 sections. `docs/TASKS-DONE.md` and the files in `docs/reviews/` refer to the sections of that file.

   In `docs/DESIGN-HISTORY.md`, add this paragraph below the title, and change nothing else:

   > WARNING: This file is a record. It is not the design. It is the design file as it was until 2026-12-12. `docs/DESIGN.md` is the design. Do not read this file to do a task.

3. Change `CLAUDE.md`:
   - Remove the paragraph that starts "Where two sections of `docs/DESIGN.md` differ" and the seven list items below it.
   - Change each reference to a section of `docs/DESIGN.md` to the chapter of the table below. Write "chapter 10 of `docs/DESIGN.md`", not a subsection number. Where a sentence then names one chapter two times, write it one time.
   - In "Files you must read before you do work", item 1: a heading of level 2 is one chapter. The example is `## 3. Top bar, panels, and settings`. Write "chapter" where the item says "section".
   - Add `docs/DESIGN-HISTORY.md` to the sentence that says which files a session does not read to do a task.
   - Change the sentence "Do not add a sentence for each task or for each section to this file. A task names the sections that it uses." to say "chapter" and "chapters". Remove the sentence after it about the list that was here.
   - In step 9 of "How to work", the sentence "No build file and no test reads these files." is false: `src/data/videos.test.ts` reads `docs/DESIGN.md`. Change the exception: it does not apply to a change of `docs/DESIGN.md`. A change of `docs/DESIGN.md` needs `npm test`.
   - Add these three hard rules, with these words:
     - "A comment in the code gives the rule or the reason in its own words. A comment and a test title do not give a section number or a chapter number of a design file, and they do not give a task number."
     - "A new design decision changes its chapter of `docs/DESIGN.md` in place. Do not add a section for a decision. The date and the reason of a decision go to `docs/DESIGN-HISTORY.md`."
     - "`docs/DESIGN.md` has no date, no reason, no name of a person, no task number, and no words such as \"as built\"."

   | Old section in `CLAUDE.md` or in an agent file | New chapter |
   |---|---|
   | 4.2 | 9 |
   | 4.5, 13.4 | 7 |
   | 7, for the size of a control | 16 |
   | 7.6, 8.5, 10, 10.5 | 5 |
   | 8, 8.2, 11, 11.3, 13 | 6 |
   | 12 | 15 |
   | 15 | 11 |
   | 16, 18.11, and 18 for the colors | 2 |
   | 17, 17.3, 17.5 | 8 |
   | 19, 19.4, 19.8, 20, 20.3, 20.5, 20.6, 20.8, 22, 22.3, 22.8 | 10 |
   | 20.7, 28, 29, and 18 for the dark mode switch | 3 |
   | 23.5 | 9 |
   | 25, 26 | 13 |

4. Change the agent files in `docs/agents/`, then copy `reviewer.md` and `accuracy-reviewer.md` over the files of the same name in `.claude/agents/`:
   - Each reference to a section of `docs/DESIGN.md` becomes its chapter, by the table of step 3.
   - `reviewer.md`, check 5: remove the two sentences about section 7 and the sections that it replaces.
   - In the paragraphs that tell an agent which parts to read: "chapter" in place of "section", and the example heading `## 3. Top bar, panels, and settings`.
   - `issue-tracker.md`: "The task names each chapter of `docs/DESIGN.md` that the agent must read."
5. In `docs/BACKLOG.md`, `docs/POLISH.md`, `docs/TIMELINE-ESTIMATES.md`, and `docs/prototype/README.md`: where a sentence gives a section number of `docs/DESIGN.md`, change the file name to `docs/DESIGN-HISTORY.md`. Keep the number. Do not change `docs/TASKS-DONE.md` or a file in `docs/reviews/`.
6. Remove the pointers from the code: `src/`, `e2e/`, `scripts/`, and `index.html`. Use one agent for each folder, so that the main session does not read each file. For each comment and each test title that gives a section number of a design file, or a task number:
   - Remove the pointer.
   - If the other words of the comment give the rule or the reason, keep them.
   - If the comment has no other content, write the rule in a few words. Find the rule in the new `docs/DESIGN.md`: search for the key words of the code. If the code is clear without a comment, remove the comment.
   - Do not write a chapter number in place of the section number.
   - A path is not a pointer. Keep a path such as `docs/reviews/task-36-map-report.md`, `docs/screenshots/task-49/`, or `resources/fonts/task-41/`.
   - Keep a comment that names `docs/DESIGN.md` with no number, if it helps. Example: "The dark values: `docs/DESIGN.md`, the table of the value of each name."
   - Before you change a test title, search for each place that uses the title: a snapshot name, a screenshot name, a `--grep` value, a list in a different test. Change those places also, or keep the title and remove only the pointer words.
6a. The one change of code. The unit test `src/data/videos.test.ts` reads `docs/DESIGN.md`: it takes the video list between the headings `### 17.5 The video list` and `### 17.6`, and it takes the words of the credit from the sentence that starts "The credit is these words, with no change:". In the new file, the video list is between the headings `### 8.4 The video list` and `### 8.5`, and the sentence of the credit has the same words. Change the two heading strings in the test. Change nothing else in the test, apart from its comments and its titles by step 6. The test must pass with its 73 rows and its SHA-256. Search `src/`, `e2e/`, and `scripts/` for each other place that reads a file of `docs/`, and report it. The designer found no other one.
7. Check that no pointer stays. These searches must give no line, apart from paths:
   - `grep -rnE "[Ss]ections? [0-9]" src e2e scripts index.html`
   - `grep -rnE "Task [0-9]" src e2e scripts index.html`
   Give each line that stays in the report, with the reason.
8. Check that no code changed. Run `npm run build`. Each file in `dist/assets/` and `dist/index.html` must have the name and the SHA-256 of step 1. If a file differs, find the cause and correct it. A changed comment does not change a built file. Do not continue with a difference that you cannot explain.
9. Run `npm run lint`, `npm test`, and `npm run test:e2e`. The number of tests of each run must be the number of step 1. Record the name and the error of a test that fails before a new run.
10. Run the `reviewer` agent on the changes. Tell it that the task changes comments, test titles, and `.md` files only, and that it must list each changed line that is code.
11. Set the status of this task to `DONE`. Commit and push, by "How to work" in `CLAUDE.md`. Include `.claude/agents/reviewer.md` and `.claude/agents/accuracy-reviewer.md` in the commit.

Done when:

- `docs/DESIGN.md` is the file with 17 chapters, and `docs/DESIGN-HISTORY.md` is the old file with the one new paragraph.
- `CLAUDE.md` has no list "Where two sections differ", no section number of `docs/DESIGN.md`, and the three new hard rules.
- The two searches of step 7 give no pointer.
- The built files of step 8 are the same as those of step 1, byte for byte.
- The runs of step 9 pass with the numbers of tests of step 1.
- `git diff` of the task shows no changed line of code, apart from the two strings of step 6a: only comments, test titles, and `.md` files.

Stop and report. In the report, give the number of comments that you changed, the number that you removed, the number of test titles that you changed, and each pointer that stays.

---

## Task 73. No message in the code gives a section number or a task number

Status: DONE

Accuracy review: no

Goal: No string, no message, and no comment in `src/`, `e2e/`, and `scripts/` gives a section number of a document or a task number. This task completes Task 72. Nothing shows on the site.

Task 72 removed the pointers from the comments and the test titles, and it changed no code. So the pointers inside strings stayed. They give section numbers of the old design file, which is now `docs/DESIGN-HISTORY.md`. Example: `scripts/build-notes.mjs` prints "the number of ... and section 19.4 says ...". Nine comments and one test title also give a section number of `docs/DATA-SOURCES.md`. That number changes when a section is added, so it has the same weakness. Arthur approved this task on 2026-12-12.

WARNING: Change only the words of a string, a comment, or a test title. Do not change what the code does, a number that a script checks, or the order of the output of a script.

Steps:

1. Run `npm run build`, `npm test`, and `npm run test:e2e`. Record the number of tests of each run, and the name and the SHA-256 of each file in `dist/assets/`.
2. Find each place. These two searches give them. The designer found 32 lines on 2026-12-12:
   - `grep -rnE "[Ss]ections? [0-9]" src e2e scripts index.html`
   - `grep -rnE "Task [0-9]" src e2e scripts index.html`
3. For each place, replace the number with the name of the rule or of the part, in a few words. Do not write a chapter number in place of a section number.
   - A section number of the old design file: find the rule in `docs/DESIGN.md` by its key words, and use the words of its heading. Example: "and section 19.4 says" becomes "and the design, the data of the Biblica Study Notes, says". The headings "==== Section 19.4" that a script prints become the name of the part, for example "==== The data of the Biblica Study Notes".
   - A section number of `docs/DATA-SOURCES.md`: use the title of that section. Example: "section 12 of `docs/DATA-SOURCES.md`" becomes "the part on the map data of `docs/DATA-SOURCES.md`".
   - A task number: remove it, and keep the other words. Example: "(Task 20)" at the end of a heading of a report script goes away.
   - `src/data/darkMode.test.ts`, the list `LATER`: its value "section 25.4, Task 62" becomes words that say why the name is not in the 55 lines: the name of the color of the parallel lines.
   - A path is not a pointer. Keep a path such as `docs/reviews/task-36-map-report.md`.
4. Before you change a string, search `src/`, `e2e/`, and `scripts/` for each test that reads the output of a script or compares a message. Change the test with the string, so that it checks the same thing.
5. Change the hard rule of Task 72 in `CLAUDE.md` to these words: "A comment in the code gives the rule or the reason in its own words. A comment, a test title, and a message in the code do not give a section number or a chapter number of a document, and they do not give a task number."
6. Check the two scripts of the notes. Run `node scripts/build-notes.mjs` and `node scripts/build-study-notes.mjs`. Each must end with no error, and `git status` must show no change in `public/data/`. Do not run `scripts/build-map.mjs` or a report script: they need files that are not in the repository.
7. Run the two searches of step 2 again. Each must give no line, apart from paths. Give each line that stays in the report, with the reason.
8. Run `npm run lint`, `npm run build`, `npm test`, and `npm run test:e2e`. The numbers of tests must be those of step 1. A file in `dist/assets/` can have a new name only if a changed string of `src/` is in it. Say which file changed and which string caused it.
9. Run the `reviewer` agent on the changes. Tell it that the task changes the words of strings, comments, and test titles only, and that it must list each other change.
10. Set the status of this task to `DONE`. Commit and push, by "How to work" in `CLAUDE.md`.

Done when:

- The two searches of step 2 give no line, apart from paths.
- `public/data/` has no change.
- The tests pass with the numbers of step 1.
- `CLAUDE.md` has the hard rule with the words of step 5.

Stop and report. Give the number of strings, comments, and test titles that you changed, and each built file that changed.

---

## Task 74. LF line ends for each `.md` file, and five variable names with no section number

Status: DONE

Accuracy review: no

Goal: Two small corrections after Task 73. First, `docs/TASKS.md` and `docs/TASKS-DONE.md` get LF line ends, as each other `.md` file has, and a `.gitattributes` file keeps each `.md` file at LF. Second, five variable names in two scripts lose the section number of the old design file. Nothing shows on the site. Arthur approved this task on 2026-12-12.

Why the line ends: the two task files have CRLF line ends, and a tool such as `sed -i` writes LF. Two tasks changed the line ends by accident and needed a second commit to repair them: commits `6645381` and `8a0ea14`.

Steps:

1. Add the file `.gitattributes` in the root of the repository, with this one line: `*.md text eol=lf`
2. Change `docs/TASKS.md` and `docs/TASKS-DONE.md` to LF line ends. Change no other character of the two files, apart from the status of this task in step 9.
3. Check the line ends: `git ls-files --eol "*.md"` must show `i/lf` and `w/lf` for each `.md` file of the repository.
4. Check the words: `git diff --ignore-cr-at-eol` must show no change in `docs/TASKS-DONE.md`.
5. In `CLAUDE.md`, replace the hard rule that starts "`docs/TASKS.md` and `docs/TASKS-DONE.md` have CRLF line ends" with this rule: "Each `.md` file has LF line ends. The file `.gitattributes` keeps this."
6. Give these five variables a name by their meaning. Change each use of each name, and nothing else:

   | Script | Name now | What its values are |
   |---|---|---|
   | `scripts/build-notes.mjs` | `FACTS_19_5` | The numbers of the Biblica notes of the chapters: chapter 10.3 of `docs/DESIGN.md` |
   | `scripts/build-study-notes.mjs` | `facts205` | The numbers of the psalms in "About this chapter": 10.10 |
   | `scripts/build-study-notes.mjs` | `facts208` | The numbers of the groups of blocks: 10.12 |
   | `scripts/build-study-notes.mjs` | `facts22` | The numbers of the links in the Aquifer notes: 10.13 |
   | `scripts/build-study-notes.mjs` | `differ22` | The numbers of the links that differ |

   The new name has no number of a section or of a chapter. Examples: `FACTS_OF_CHAPTERS`, `factsOfPsalms`, `factsOfGroups`, `factsOfLinks`, `differOfLinks`. You can select better names.
7. Search `src/`, `e2e/`, and `scripts/` for each other name of a variable, a constant, or a function that has a section number of the old design file. Give each one in the report. Change it by the rule of step 6 only if the change is in one file and is clear. If not, report it and do not change it.
8. Check the two scripts. Run `node scripts/build-notes.mjs` and `node scripts/build-study-notes.mjs`. Each must end with no error, and `git status` must show no change in `public/data/`.
9. Run the `reviewer` agent on the changes. Then run `npm run lint`, `npm run build`, `npm test`, and `npm run test:e2e`. Set the status of this task to `DONE`. Commit and push, by "How to work" in `CLAUDE.md`. Include `.gitattributes` and `docs/BACKLOG.md` in the commit: the designer changed item 14 of `docs/BACKLOG.md` on 2026-12-12.

Done when:

- `.gitattributes` has the line of step 1, and each `.md` file has LF line ends in the repository and in the working folder.
- `docs/TASKS-DONE.md` has no change other than its line ends.
- The five names of step 6 are not in the code.
- `public/data/` has no change, and the tests pass.

Stop and report. Give the five new names, each name of step 7, and say if the push needed one commit.

---

## Task 75. Remove `docs/POLISH.md`

Status: DONE

Accuracy review: no

Goal: The file `docs/POLISH.md` is not in the repository, and no file of the code refers to it. Nothing shows on the site.

Arthur decided on 2026-12-12 to remove the file. It was the list of design fixes. 14 of its 15 items are done, rejected, or closed, and each of the 14 is for the first build, which the redesign replaced. The one open item is now item 15 of `docs/BACKLOG.md`. A design fix for a page that exists is now an item of `docs/BACKLOG.md`. The designer already changed `docs/BACKLOG.md` and `docs/agents/issue-tracker.md` for this.

WARNING: Change no line of code. This task removes one file and changes the words of two comments.

Steps:

1. Remove the file with `git rm docs/POLISH.md`.
2. `e2e/a11y.spec.ts`, the comment above the list `KNOWN`. It says that each known failure has an item in `docs/POLISH.md` and must stay in that file. New words of the comment: "Known failures that wait for a design decision of Arthur. The test does not fail on them, but each one must stay on this list and have an item in docs/BACKLOG.md."
3. `src/screenLayout.ts`, the comment of the function `selectLayout`. Remove the line "POLISH.md item 5 moved the limit from 768 px." It is history, and it is a pointer to an item number. The hard rule of `CLAUDE.md` on comments applies.
4. Search the repository for the word `POLISH`, without `node_modules/`, `dist/`, and `.git/`: `grep -rn "POLISH" . --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.git`. These files keep the word, because they are records: `docs/TASKS-DONE.md`, `docs/DESIGN-HISTORY.md`, the files in `docs/reviews/`, the done tasks of `docs/TASKS.md`, and the two sentences of `docs/BACKLOG.md` that say what happened to the file. No other file has the word. Give each other line in the report.
5. Search `src/`, `e2e/`, and `scripts/` for a pointer to a numbered item of a document, of the kind of step 3: `grep -rnE "(item|point|rule|step) [0-9]+ of .?docs/|\.md,? (item|point|rule|step) [0-9]" src e2e scripts`. The searches of Tasks 72 and 73 looked only for a section number and a task number. Give each line in the report. Do not change them in this task.
6. Run the `reviewer` agent on the changes. Run `npm run lint`, `npm run build`, `npm test`, and `npm run test:e2e`: two code files changed, so the exception for `.md` files does not apply.
7. Set the status of this task to `DONE`. Commit and push, by "How to work" in `CLAUDE.md`. Include `docs/BACKLOG.md` and `docs/agents/issue-tracker.md` in the commit.

Done when:

- `docs/POLISH.md` is not in the repository.
- The search of step 4 gives only the records and the two sentences of `docs/BACKLOG.md`.
- The two comments have the new words, and no line of code changed.
- The tests pass.

Stop and report. Give the lines of step 5.

---

## Task 76. Remove `docs/DESIGN-HISTORY.md`

Status: DONE

Accuracy review: no

Goal: The file `docs/DESIGN-HISTORY.md` is not in the repository. A git tag marks the last commit that has it. No current document refers to it. Nothing shows on the site.

Arthur decided on 2026-12-12 to remove the file. It is the design file as it was before Task 72, with 30 sections in the order of the decisions. No code and no session reads it. It has 332 KB of rules that are replaced, and a search of `docs/` for a word gives its lines next to the lines of `docs/DESIGN.md`. The task of a decision records its date and its reason, so the file is not necessary for a new decision.

WARNING: Change no file in `src/`, `e2e/`, `scripts/`, or `public/`.

WARNING: `docs/TIMELINE-ESTIMATES.md` is read by the unit test `src/data/dates.test.ts`. Change only the words that this task names in that file. Do not change a table, a heading, or a number.

Steps:

1. Make the tag on the current commit, before a change: `git tag design-history-2026-12-12`. Push the tag: `git push origin design-history-2026-12-12`. Arthur approved this push of a tag. Check that `git show design-history-2026-12-12:docs/DESIGN-HISTORY.md` gives the file.
2. Remove the file with `git rm docs/DESIGN-HISTORY.md`.
3. `docs/DESIGN.md`, the lines between the title and the heading of chapter 1. Replace the two paragraphs with this one paragraph: "This file has the current rules only. It has one chapter for each part of the site. A new decision changes its chapter in place. The task of a decision records its date and its reason. This file does not." Change no other line of the file.
4. `CLAUDE.md`:
   - In item 2 of "Files you must read before you do work": remove the words "or `docs/DESIGN-HISTORY.md`".
   - In the hard rule that starts "A new design decision changes its chapter": replace the sentence "The date and the reason of a decision go to `docs/DESIGN-HISTORY.md`." with "The task of a decision records its date and its reason."
5. `docs/TASKS-DONE.md`: add this paragraph below the first paragraph of the file, and change nothing else: "A section number of `docs/DESIGN.md` in this file, and in the files of `docs/reviews/`, is a section of the design file as it was before 2026-12-12. That file is in the git history: `git show design-history-2026-12-12:docs/DESIGN-HISTORY.md`. The design now is `docs/DESIGN.md`, with chapters."
6. `docs/BACKLOG.md`, five places. Each one gives a section number of `docs/DESIGN-HISTORY.md`:
   - Item 3: "The pop-up for links in section 4.5 of `docs/DESIGN-HISTORY.md`" becomes "The pop-up for links, in chapter 7 of `docs/DESIGN.md`,".
   - Item 5: "The rule in section 4.5 of `docs/DESIGN-HISTORY.md` hides" becomes "A rule of chapter 7 of `docs/DESIGN.md` hides".
   - Item 8, the first paragraph: the sentence "Section 22 of `docs/DESIGN-HISTORY.md`, Task 55." becomes "Chapter 10 of `docs/DESIGN.md` has them."
   - Item 8, two places with "section 20.11 of `docs/DESIGN-HISTORY.md`": remove the pointer and keep the other words. "from item 7 and from section 20.11 of `docs/DESIGN-HISTORY.md`" becomes "from item 7". "From section 20.11 of `docs/DESIGN-HISTORY.md`: a reader cannot" becomes "A reader cannot".
7. `docs/prototype/README.md`, three places:
   - "The decisions are in section 7 of `docs/DESIGN-HISTORY.md`." becomes "The design is `docs/DESIGN.md`."
   - "the addresses in section 7.6 of `docs/DESIGN-HISTORY.md`" becomes "the addresses of chapter 5 of `docs/DESIGN.md`".
   - "See section 7.4 of `docs/DESIGN-HISTORY.md`." becomes "See chapter 3 of `docs/DESIGN.md`."
8. `docs/TIMELINE-ESTIMATES.md`, eight places. The file is the record of the proposal of Task 16. In each place, change only the name of the document and its number:
   - "section 7.8 of `docs/DESIGN-HISTORY.md`" and "Section 7.8 of `docs/DESIGN-HISTORY.md`" become "chapter 12 of `docs/DESIGN.md`" and "Chapter 12 of `docs/DESIGN.md`".
   - "Section 4.6 of `docs/DESIGN-HISTORY.md`" becomes "Chapter 12 of `docs/DESIGN.md`".
   - "section 4.2 of `docs/DESIGN-HISTORY.md`" becomes "chapter 9 of `docs/DESIGN.md`".
   - Then read each of the eight sentences. If a sentence is now false, because chapter 12 or chapter 9 does not say what the sentence says, do not correct it by a guess: give it in the report. Example of a sentence to check: "records Arthur's acceptance of them".
9. Search for the name: `grep -rn "DESIGN-HISTORY" . --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.git`. These files keep it, because they are records: the done tasks of `docs/TASKS.md`, `docs/reviews/task-71-design-review.md`, and the new paragraph of `docs/TASKS-DONE.md`. No other file has it. Give each other line in the report.
10. Run `npm test`. Each changed file is a `.md` file, so the build and the browser tests are not necessary, by step 9 of "How to work" in `CLAUDE.md`.
11. Run the `reviewer` agent on the changes. Set the status of this task to `DONE`. Commit and push.

Done when:

- `docs/DESIGN-HISTORY.md` is not in the repository, and the tag `design-history-2026-12-12` is on GitHub.
- The search of step 9 gives only the records.
- `docs/DESIGN.md` has no change other than its first lines.
- `npm test` passes.

Stop and report. Give each sentence of step 8 that is now false.

---

## Task 77. No hover change on a book name of the wall

Status: DONE

Accuracy review: no

Goal: On the wall, a book name does not change when the pointer is on it. It has no underline. The pointer cursor is the only sign. The focus outline for the keyboard stays.

Arthur decided on 2026-12-12 to remove the underline on hover. The reason: the underline takes away from the look of the wall. Arthur selected "no change" over a name that is a little darker on hover. He asked for the change in a session, not as a task with the status `ready-for-agent`, so this task records the decision.

Changes:

1. `src/index.css`: remove the rule `.wall-name:hover` and its media query.
2. `docs/DESIGN.md`, chapter 4: the line "Hover on a book name" gives the new rule.
3. `e2e/wall.spec.ts`: the test of the hovered name checks that the name has no underline, keeps its full color, and has the pointer cursor.

Done when:

- A hovered book name on the wall has no underline, at 1440 by 900 px.
- The focus outline of a book name stays.
- `npm test`, `npm run build`, `npm run lint`, and `npm run test:e2e` pass.

---

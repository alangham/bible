# Bible site: instructions for Claude Code

The name of the site is "Bible Wall", from 2026-11-16. Section 12 of `docs/DESIGN.md`. "Books of the Bible" is the name of the wall image that Arthur likes, and it was the name of the site before.

## What this project is

A static website for reading the Bible. The owner is Arthur.

Arthur decided a redesign on 2026-11-14. The rule of the redesign: the text is the interface. The reader moves through the Bible with no friction when the reader reads. The first build had a 3D book on a table. The redesign removes it.

Arthur decided on 2026-11-15 to add the King James Version as a second translation. The rule: a translation changes only the words. From section 11 of `docs/DESIGN.md`, the marks of the words of Jesus go with the words: each translation has its own red letters.

Arthur decided on 2026-11-16 to add the World English Bible as a third translation, by the same rule. Section 13 of `docs/DESIGN.md` has the decisions.

## Files you must read before you do work

WARNING: Items 1, 2, 4, and 5 are large files. Do not read one of them in full. Read only the parts that the task needs.

1. `docs/DESIGN.md`. The agreed design. Each heading of level 2 is one section with its number, for example `## 18. Dark mode, of 2026-11-18`. To see the list of the sections, search the file for the lines that start with `## `. Read each section that the task names. Read also each section that a hard rule or a name of this file gives for the part that you change. Do not change a design decision without Arthur's approval.
2. `docs/TASKS.md`. The task list, in run order. Read only the task that you do. The tasks that were complete on 2026-12-11, Tasks 1 to 70, are in `docs/TASKS-DONE.md`. Do not read that file to do a task.
3. `docs/prototype/README.md`. It tells you how to use the prototype of the redesign. The prototype is a reference for the look and the movement. It is not code for the site.
4. `docs/DATA-SOURCES.md`. It records each data source and its licence. Read the part that the task needs.
5. `docs/CONTENT-SOURCES.md`. It records the source of each fact about the Bible. It is a large file. Read the part that the task needs.

Where two sections of `docs/DESIGN.md` differ, the newer section is correct. A newer section has a higher number. These are the known cases:

- Section 7 is the redesign. It replaces sections 1, 3, and 4.1 to 4.4. Sections 2, 4.5, 4.6, 5, and 6 apply where section 7 does not replace them.
- Where section 9 and an older section differ, section 9 is correct.
- Where sections 8, 9, and 11 say "the two translations", section 13 makes it three.
- Where an older section names Inter, section 16 makes it Inrond.
- Section 26 changes the name that the reader sees for the Quotations page to "Connections", and keeps the names in the code. Section 26.5 changes the route to `#/connections`, with a redirect from `#/quotations`.
- Section 28 replaces parts of sections 7.8, 9, 10.4, 11.5, 18.3, and 20.7: section 28.7 names them.
- Section 29 replaces item 11 of section 28.2 and one sentence of section 18.3.

Do not add a sentence for each task or for each section to this file. A task names the sections that it uses. The list that was here until 2026-12-11 is at the start of `docs/TASKS-DONE.md`.

## How to work

1. Search `docs/TASKS.md` for the first line `Status: ready-for-agent`. Do not read the full file.
2. Read that task only: from its heading `## Task <N>.` to the next line `---`. If no task has the status `ready-for-agent`, stop and tell Arthur.
3. Do only that task.
4. Run the `reviewer` agent on your changes. The agent is in `.claude/agents/reviewer.md`. If that file does not exist, copy `docs/agents/reviewer.md` to that path first.
5. If the task has the line "Accuracy review: yes", run the `accuracy-reviewer` agent also. The agent is in `.claude/agents/accuracy-reviewer.md`. If that file does not exist, copy `docs/agents/accuracy-reviewer.md` to that path first.
6. Correct each problem that the two reviewers report.
7. Set the task status to `DONE` in `docs/TASKS.md`.
8. Commit with a message that starts with the task number.
9. Push the commit to the `main` branch. The push deploys the site to GitHub Pages. Do not push if the build or a test fails. The one exception: if each changed file is a `.md` file in `docs/` or is `CLAUDE.md`, push with no build and no test, and write in the report that you did not run them. No build file and no test reads these files. Arthur decided this on 2026-12-11. A change to a different file in `docs/`, for example a JSON file or a screenshot, needs the build and the tests.
10. Stop. Give Arthur a short report: what you did, what you verified, what you did not verify. Include the "Not verified" list of the accuracy reviewer without changes. Say if the push and the deploy are complete, or say that you did not check.

When Arthur says "do the next task", start again at step 1.

## Hard rules

- WARNING: Do not add ESV text or a request to the ESV API. The ESV is not in version 1. The site has three translations: the Berean Standard Bible, the King James Version from Task 20, and the World English Bible from Tasks 30 and 31. The three are bundled in the repository. Do not add a different translation.
- WARNING: Do not add a server. The site is deployed on GitHub Pages. All code runs in the browser or at build time.
- WARNING: The redesign changes how the site looks and moves. It does not change what the site says. Do not change the Bible text, an introduction, a link, or a date, unless a task tells you to.
- Push to the `main` branch after each task. Arthur decided this on 2026-11-14. He tests each task on the public site, and the site has no other readers.
- Do not push a different branch, and do not use a force push.
- Do not add a data source until you have read its licence. Record the licence in `docs/DATA-SOURCES.md`.
- Do not invent facts about a book: author, date, place. Mark each book introduction as `review: "draft"` until Arthur approves it.
- Do not change the words of a Bible text. This applies to the three translations. The one exception is the list of 13 split words of the King James Version in section 8.2 of `docs/DESIGN.md`. The World English Bible has no exception: the pages of eBible.org ask that a text with a changed word does not have the name "World English Bible".
- Do not add or remove a words-of-Jesus mark. These marks are those of the source files. The one exception is Mark 12:37 of the King James Version, in section 11.3 of `docs/DESIGN.md`. The World English Bible has no exception.
- Do not write new content for the King James Version or for the World English Bible. Their headings, cross-reference lines, links, introductions, and dates are those of the site. Sections 8 and 13 of `docs/DESIGN.md` have the rule.
- Do not take a word from `resources/web.docx` or `resources/kjv.docx`. These files are evidence only.
- Do not write a fact about the Bible from memory. Each fact in an introduction, a date, or a reason line must have a named source in `docs/CONTENT-SOURCES.md`.
- Use only the sources that Arthur approved. Write the site's text in your own words. Do not copy a sentence from a source that is under copyright. The two exceptions are the Biblica notes of section 19 and the Aquifer notes of section 20 of `docs/DESIGN.md`: Arthur approved these sources on 2026-11-23, and their license permits a copy with a credit.
- Do not add or remove a link between passages. Links come only from the three approved sources, by the rules in section 4.5 of `docs/DESIGN.md`. From Task 64, the World English Bible pages do not show 2 links, by the rule of section 13.4. Before Task 64, they did not show 3 links. The link data does not change.
- WARNING: Do not put a video player, an `iframe`, an image, a script, or other content of a different server into a page. The line "Video" of section 17 of `docs/DESIGN.md` is a link only. Do not add, remove, or change a video address: the list of section 17.5 is the only source.
- WARNING: Do not change a word of a Biblica note, and do not write a note. "About this chapter" shows the words of the Biblica Study Notes with no change, under the license CC BY-SA 4.0. The files in `sources/biblica/` are the only source, and the number of section 19.4 of `docs/DESIGN.md` shows that the words have no change. Do not show a Biblica note without the note credit, and do not change a word of the note credit.
- WARNING: Do not change a word of an Aquifer note, and do not write a note. The files in `sources/aquifer/` are the only source, and the numbers of sections 20.3 and 20.5 of `docs/DESIGN.md` show that the words have no change. Do not show an Aquifer note without one of the two credits of section 20.6, and do not change a word of a credit. Do not put a string of a notes file into the page as HTML with no check. A link in an Aquifer note comes only from a `bible-ref` tag or a `resource-ref` tag of the source, by the rules of section 22.3. Do not make a link from the words of a note.
- Do not put a color value in a component or in a CSS rule. Each color has one name in the first `:root` block of `src/index.css`, or it is a group color of `src/data/books.ts`. The test `src/colors.test.ts` checks this. A new color needs a light value and a dark value, and a decision of Arthur or of the designer. Section 18.11 of `docs/DESIGN.md` is the only source of a dark value.
- The accuracy reviewer does not approve content. Only Arthur changes `review: "draft"` to `review: "approved"`.
- Do not copy the structure of the prototype into `src/`. Use its values: sizes, spacing, colors, and timing.
- For the map, no person and no agent selects or corrects a place, a position, a name, or a kind: the rules of section 15 of `docs/DESIGN.md` make each one. The one exception is a decision of Arthur: the data leaves out the places with the name "East", "North", or "South".
- The wiki of the Society for Old Testament Study is a check, not a source: section 23.5 of `docs/DESIGN.md`.
- The data file of the parallel passages of section 25 of `docs/DESIGN.md` is under CC BY-SA 4.0, and the code stays `GPL-3.0-or-later`.
- `docs/TASKS.md` and `docs/TASKS-DONE.md` have CRLF line ends. Each other `.md` file has LF. Keep the line ends of a file that you edit.
- Do not commit the untracked Impeccable files: `.claude/skills/`, `.github/agents/`, `.github/skills/`, and the four `impeccable-` files in `.claude/agents/`.
- If a test fails, record its name and its error before a new run.
- If a task is not clear, or a check in a task fails, stop and ask Arthur. Do not guess.

## Stack

- Vite, React, TypeScript.
- No 3D library and no animation library. Use CSS, SVG, and the functions of the browser.
- Hash routes, because GitHub Pages has no rewrite rules. The addresses are in section 7.6 of `docs/DESIGN.md`.
- Data as static JSON files in `public/data/`.
- Fonts as bundled files: Inrond in `src/fonts/` from section 16 of `docs/DESIGN.md`, and Lora from its package. The site gets no font from a different server.
- Vitest for unit tests. Playwright for the browser tests, with axe-core.
- GitHub Actions for build and deploy to GitHub Pages.

## Commands

- `npm test`: the unit tests, with Vitest.
- `npm run build`: the type check and the build, into `dist/`.
- `npm run test:e2e`: the browser tests. Playwright makes a new build and starts its own server on port 4173. Do not start a server first. The run fails if the port is in use.
- `npm run lint`: oxlint.
- The deploy runs `npm test` and `npm run build` only. It does not run the browser tests. Run them before the push.

## Where things are

- `src/wall/`, `src/reading/`, `src/map/`, `src/reference/`: one folder for each page or section. `src/SourcesPage.tsx` is the Sources page.
- `src/book/`: the chapter body, the read-with list, and the pop-ups. `src/travel/`: travel and the trail.
- `src/data/`: the loaders and the fixed lists, with their unit tests.
- `public/data/`: the site data as JSON. The scripts `scripts/build-*.mjs` make the files of the text, the links, the notes, and the study notes from `sources/`.
- `e2e/`: the browser tests.

## Names

Use these names in code, comments, and reports. One name for each thing.

| Name | Meaning |
|---|---|
| wall | The first page. The 66 book names in the colors of their groups. |
| book name | One book on the wall. It is the control that opens the book. |
| group | One of the ten sets of books on the wall. "History" occurs two times. |
| category | One of the nine kinds of writing. |
| band | The bar in the group color that starts a group, with the group name in white. It is in four places: the wall, the heading of a book on the reading page, the pop-up, and the Quotations page. |
| translation | One of the three Bible texts of the site: the Berean Standard Bible (BSB), the King James Version (KJV), and the World English Bible (WEB). |
| added words | The words that the translators of the King James Version added. The page shows them in italics. |
| translation control | The control in the top bar of the reading page that shows the short name of the selected translation. It opens the translation list. |
| translation list | The list of the translations, with the full name and the short name of each. The reader selects the translation there. |
| text size | One of the three sizes of the Bible text: "Standard", "Large", "Largest". Section 10 of `docs/DESIGN.md`. |
| red letters | The words of Jesus in the color `#8B1A1A`, as the source files of each translation mark them. Section 11 of `docs/DESIGN.md`. |
| red letters switch | The control that switches red letters on and off: a row in the menu panel, in the two layouts. |
| reading page | The page with the chapter text, in one column. |
| top bar | The bar that stays at the top of the wall, of the reading page, and of the Reference pages. |
| "Menu" | The control at the right of the top bar, in the wide layout and in the narrow layout: on the wall, on the reading page, and on the pages of the Reference section. Section 28 of `docs/DESIGN.md`. |
| menu panel | The panel that "Menu" opens: a pop-up below "Menu" in the wide layout, and a panel with the full width in the narrow layout. On the reading page, it has the echo links switch, the row "Text size", the red letters switch, the dark mode switch, the "Study notes" switch, and the links. Section 28 of `docs/DESIGN.md`. On the wall and on the pages of the Reference section, it has the dark mode switch, a thin line, and the links. Section 29. |
| chapter grid | The grid of chapter numbers that opens from the top bar. |
| chapter parts | The parts of one chapter that its files give, in the translation on the page: the chapter text, the marks, the read-with list, the chapter notes, the notes controls, and whether the chapter is loaded. In code, the pure function `chapterParts` of `src/reading/chapterParts.ts` gives them. Arthur approved this name on 2026-12-11. |
| kept place | The place of the verse at the top of the page, which the reading page keeps across a change of the translation, of the text size, or of the "Study notes" switch. Sections 8.5, 10.5, and 20.7 of `docs/DESIGN.md`. In code, the module `src/reading/keptPlace.ts` and the type `KeptPlace`. Arthur approved this name on 2026-12-11. |
| link | A connection from one passage to a different passage. |
| quotation link | A link where one passage quotes a different passage. |
| echo link | A link by theme or wording. Weaker than a quotation link. |
| mark | The dot or ring in the text that shows a link, in the narrow layout. The word "mark" alone always has this meaning. |
| words-of-Jesus mark | A mark `\wj` of the source files on words that Jesus spoke. In the site data, it is an item `j`. On the page, its words are red letters. The designer added this name on 2026-11-16, after Task 26, so that "mark" has one meaning. The code name `isMarked` of Task 26 stays. |
| margin label | The label in the right margin that shows a link, on a wide screen. |
| pop-up | The panel that shows a linked passage, with "Go there" and "Stay here". |
| travel | The move from one passage to a linked passage. |
| trail | The list of passages that the reader visited by travel, with the control "Back". The last stop is the current stop. The wall clears the trail. |
| read-with list | The list at the top of a chapter that names the chapters in other books with the most cross-references to it. |
| Reference section | The three pages Timeline, Connections, and Sources. |
| timeline | The page that shows when each book was written. |
| estimate | A date on the timeline that is not exact. Its book name is in light letters. |
| quotation diagram | The page "Connections", at `#/connections`. The names in the code and in this table keep "Quotations": section 26 of `docs/DESIGN.md`. The 66 books around a circle, with lines for quotation links. |
| Sources page | The page that credits the translation, the data sources, and the fonts. |
| dark mode | The second set of colors of the site, for a dark page. Section 18 of `docs/DESIGN.md`. The first set is the light mode. |
| dark mode switch | The row "Dark mode" with the state "On" or "Off": a row in the menu panel only, in the two layouts. On the reading page, it is below the red letters switch. On the wall and on the pages of the Reference section, it is the first row. Section 29 of `docs/DESIGN.md`. |
| line "Video" | The last line of "About this book": one or two links to the overview videos of the book, by BibleProject, on YouTube, and the credit. Section 17 of `docs/DESIGN.md`. |
| video list | The table of section 17.5 of `docs/DESIGN.md`: the 73 videos, with the book ids of each. In the code, it is one file in `src/data/`. |
| credit | The paragraph below the links of the line "Video", in the words that BibleProject gives. It names BibleProject as the author and owner of the videos, and it has a link to bibleproject.com. Do not change a word of it. Section 17.3 of `docs/DESIGN.md`. |
| sentence of the shared video | The sentence before the credit in a book that shares its video with one or two other books. It names the books. |
| "About this chapter" | The control below the heading of a chapter, and the panel that it opens. The panel has the Biblica notes of the chapter and the note credit. Section 19 of `docs/DESIGN.md`. |
| Biblica note | One text of the Biblica Study Notes, with its range of verses. A chapter shows each Biblica note whose range has a verse of the chapter. The word "note" alone is not a name: say "Biblica note". |
| range label | The line above a Biblica note that names its range, for example "Romans 8:1-17" with an en dash on the page. |
| note credit | The line below the Biblica notes of a panel. It names the Biblica Study Notes, Biblica Inc., and the license CC BY-SA 4.0, with two links. Do not change a word of it. Section 19.8 of `docs/DESIGN.md`. |
| Aquifer note | One text of the Aquifer Open Study Notes, with its range of verses. Section 20 of `docs/DESIGN.md`. |
| Aquifer credit | The line below the Aquifer note of a psalm in "About this chapter". It names Mission Mutual, the Tyndale Open Study Notes, and the license. Section 20.6. |
| short credit | The line at the end of a block of study notes, with a link to the Sources page. Section 20.6. |
| study notes | The Aquifer notes at the verses of a chapter. The reader sees them only with the switch "Study notes" on. |
| "Study notes" switch | The row "Study notes" with the state "On" or "Off", below the dark mode switch: a row in the menu panel only, in the two layouts. Section 20.7. |
| group of blocks | The text blocks of a chapter that the reader sees as one paragraph or one stanza, by the rule of section 20.8 of `docs/DESIGN.md`. Section 20.8 and Task 49 say "group" for it. In code, in comments, and in reports, use "group of blocks", because "group" alone is one of the ten sets of books on the wall. |
| notes control | The control "Notes on verses 1 to 4" after a group of blocks. It opens the block of notes. |
| block of notes | The notes of one group of blocks, with a note label for each note and the short credit. |
| note label | The line above a study note that names its verse or its range, for example "Verse 3". |
| title note | An Aquifer note on the title of a psalm. The source has 7. |
| passage link | A reference to a passage in an Aquifer note, as a link. It opens the link pop-up. Section 22 of `docs/DESIGN.md`. |
| note link | A reference to a different Aquifer note, as a link. Its pop-up shows that note with the short credit. Section 22.8. |
| quotation line | A line of the quotation diagram between two books with one quotation link or more. Its color goes from the group color of the book that quotes to the group color of the book that it quotes. |
| cross-reference line | A gray dashed line of the quotation diagram between two books. The two books have the number of OpenBible.info cross-references that the line steps select, or more. It has no direction. |
| switch "Cross-references" | The row on the Quotations page that shows and hides the cross-reference lines. |
| line steps | The row of six steps on the Quotations page. Each step shows a count of cross-reference lines and selects it. |

These names are from the first build. Do not use them for the new pages: table, stack, spine, cover, spread, scene.

These names are for parts that Task 65 removed, by section 28 of `docs/DESIGN.md`. Do not use them for a page: text control, text list, text size control, text size list.

## Agent skills

### Issue tracker

Issues are the numbered tasks in `docs/TASKS.md`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage roles are the `Status:` values of an open task, and `DONE` closes a task. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: the glossary is the Names table in this file, and the decisions are the sections of `docs/DESIGN.md`. See `docs/agents/domain.md`.

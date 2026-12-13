# Bible site: backlog

This file is the list of ideas for later. An idea here is not a task. Claude Code does not build an idea from this file. Arthur and the designer decide when an idea becomes a task in `docs/TASKS.md`.

A design fix for a page that exists is an item of this file also. The file `docs/POLISH.md` had these fixes until 2026-12-12. Arthur removed it: each of its items was done, rejected, or closed, apart from item 15 of this file.

When an idea is built, its item is removed from this file. The other items keep their numbers, because other files refer to them by number. Removed on 2026-11-18: item 1, a map for each book (Tasks 36 to 40); item 2, a scene of its own for some books (obsolete: the redesign of 2026-11-14 removed the paper-cut scenes); and item 6, the King James Version (Tasks 19 to 21b). Removed on 2026-11-23: item 7, the Aquifer Open Study Notes (Tasks 48 and 49). Its two lines "Other sources" are in item 8. Removed on 2026-12-11: item 9, the row 'Dark mode' in the menu panel of the wall and of the pages of the Reference section (Task 67).

---

## 3. All footnotes of the Bible text

Added: 2026-11-14, by the designer.

Idea: the source has 4,854 footnotes. Version 1 shows only the notes about manuscripts. A later version can show all of them.

Open questions:

1. How does a footnote look on the spread? A mark in the text that opens a note is one option. The pop-up for links in section 4.5 of `docs/DESIGN-HISTORY.md` is a similar control. The two must not be confused.
2. Can the reader switch the footnote marks off?

---

## 4. A bookmark and the last-read chapter

Added: 2026-11-14, by Arthur.

Idea: the site remembers the place of the reader. The reader goes back to that place with one tap.

What the feature can include. These are options, not decisions:

- The last-read chapter. The site records the chapter in view when the reader leaves.
- A bookmark. The reader marks a place, and the site keeps it.
- A "Continue" control on the first page that opens the last-read place.

Connection to the redesign of 2026-11-14:

- Arthur decided that a tap on a book name opens chapter 1 on the first visit, and the last-read chapter of that book after that. That decision needs the last-read chapter of each book.
- Arthur decided that the chapters follow each other in one continuous scroll. A chapter has no hard stop, so a record of the place is more useful.

Open questions:

1. Where does the site keep the place? The site has no server. Storage in the browser keeps the place on one device only.
2. Is the place a chapter or a verse?
3. Does the reader have one bookmark or many?
4. Does the first page show the last-read place?

---

## 5. The 56 references in the cross-reference lines that have no link

Added: 2026-11-14, by Arthur.

Idea: find why 56 references in the cross-reference lines of the Berean Standard Bible files have no link, and correct the cause where the cause is a fault.

The facts on 2026-11-14, from the reports of Task 14:

- The cross-reference lines have 2,033 references in 1,325 lines. 1,977 of them have a link. 56 of them have no link, in 51 lines.
- On the reading page, a reference with no link shows as plain text. The reader can read it, but the reader cannot open it.
- The accuracy reviewer named this point as not verified in two reviews. `scripts/build-links.mjs` made no link for these references, and the cause was not checked.

Two possible causes. They are not verified:

- The rule in section 4.5 of `docs/DESIGN-HISTORY.md` hides an echo link where a quotation link joins the same two passages. The reviewer found 8 references of this kind. For these, the link shows at the verse, and no change is necessary.
- The source file has a reference with a fault. Example: in Ephesians 5, the line names "Song of Solomon 1:1–17", but the source reference is "1:1-17" with no book name.

What a task for this item must do:

1. List the 56 references, each with its line and its cause.
2. Change no link by hand. Arthur's rule of 2026-11-14 stays: links come only from the three approved sources.
3. Where the cause is a fault of the build script, propose a correction of the script. Stop for Arthur's approval before the link data changes.
4. Run the accuracy reviewer on the result.

---

## 8. More from the Aquifer sources: links in the study notes, key terms, and a dictionary

The links in the study notes are not a backlog item from 2026-11-23: Arthur decided them. Section 22 of `docs/DESIGN-HISTORY.md`, Task 55. The key terms and the dictionary stay in this item.

Added: 2026-11-23, by Task 49, from item 7 and from section 20.11 of `docs/DESIGN-HISTORY.md`.

Idea: links in the study notes of Tasks 48 and 49, and two more sources. These are not decided.

- From section 20.11 of `docs/DESIGN-HISTORY.md`: a reader cannot follow "See study note on 6:19" with a tap. The files have 39,112 references to a passage and 1,244 references to a different resource. Links for them are an idea for later.

Other sources that the designer found on 2026-11-23. They are not decided:

- `https://github.com/BibleAquifer/BiblicaStudyNotesKeyTerms`: the Biblica notes have links to this list of key terms. The designer did not read it.
- `https://github.com/BibleAquifer/AquiferOpenBibleDictionary`: an adaptation of the Tyndale Open Bible Dictionary, with the license CC BY-SA 4.0. It has an entry "Flesh".

---

## 10. One shared loader for the data files

Added: 2026-12-11, by an architecture review, with Arthur's approval. Task 69 leaves this out of its scope.

Idea: six loaders repeat the same code: `fetch`, the check of the HTTP status, a cache `Map`, and the removal from the cache on failure. They are `loadBookText` in `src/data/text.ts`, `loadBookLinks` in `src/data/links.ts`, `loadBookNotes` in `src/data/notes.ts`, `loadAboutPsalms` and `loadStudyFile` in `src/data/studyNotes.ts`, and the loader of `src/map/mapData.ts`. One shared loader would hold this code in one place.

Open questions:

1. Do the pair loaders of `src/data/dates.ts` use the shared loader also?
2. Does the shared loader keep the error message of each file, for example "links romans.json: HTTP 404"?

---

## 11. The World English Bible: the heading "Doxology" at Romans 14:24

Added: 2026-12-12, by the designer, from the design file. Arthur approved the move to this file.

Idea: in the World English Bible, the words of the doxology of Romans are at Romans 14:24 to 14:26. On the World English Bible page, these three verses are one text block with no heading. The heading "Doxology" of Romans 16, its cross-reference line "(Jude 1:24–25)", and 2 echo links to Romans 16:25 do not show, because the World English Bible has no verse there. The idea is to show the heading, the line, and the 2 links at Romans 14:24, where the words are.

What a task for this item needs:

1. A rule that moves a heading of the Berean data for one translation.
2. A map of the verse numbers 16:25 to 16:27 to 14:24 to 14:26.

---

## 12. A link from a place name in the Bible text to the map

Added: 2026-12-12, by the designer, from the design file. Arthur approved the move to this file.

Idea: a place name in the chapter text is a link to the map of the book. Today the map opens only from the line "Where" in "About this book".

Open questions:

1. Which names are links? The map data has the verses of each place.
2. How does the link look, so that the reader does not confuse it with a mark of a link between passages?

---

## 13. Four cover statements with a finding of Task 56, and the words "By tradition"

Added: 2026-12-12, by the designer, from the design file. Arthur approved the move to this file.

Idea: decide if a cover statement changes. Step 6 of the report of Task 56, `docs/reviews/task-56-sots-wiki-report.md`, has a finding for a cover statement of four books: Psalms, Proverbs, Ecclesiastes, and Song of Solomon. The four statements kept their words in Task 57. The design file recorded that three of them do not have the words "By tradition", and that Arthur did not decide on this.

Not checked on 2026-12-12: which statement of each cover the finding is about. Read step 6 of the report first.

Open question:

1. Arthur's rule is that the cover gives the traditional view. Does the cover also say each time that it is a tradition?

---

## 14. A review of `docs/DATA-SOURCES.md` and `docs/CONTENT-SOURCES.md`

Added: 2026-12-12, by the designer, with Arthur's approval.

Idea: `docs/DATA-SOURCES.md` has the form that the old design file had. It is a record in the order of the tasks, and it has 108 uses of a task number, many of them in headings, for example "Check (Task 1 step 7)". Review it: one part for each source, with the current facts and the licence. `docs/CONTENT-SOURCES.md` has 542 KB and possibly the same form. Nobody examined it.

A unit test reads `docs/CONTENT-SOURCES.md`, so a change of its headings can need a change of that test.

---

## 15. A control on the Sources page that goes back to the chapter

Added: 2026-12-12, by the designer, with Arthur's approval. It was item 15 of `docs/POLISH.md`.

Idea: the row "About the translations" of the translation list opens the Sources page from a chapter. The Sources page has "Books" and "Menu" only. The reader returns to the chapter with the Back control of the browser. A control on the Sources page can open the last-read chapter.

Open question:

1. Is the Back control of the browser sufficient? Then this item goes away.

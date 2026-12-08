# Task 64: the OpenBible.info data of 2026-12-07

Date: 2026-12-08. The site now uses the OpenBible.info cross-references of 2026-12-07. The scripts made each number in this report. No person wrote a count by hand.

## Result

- `sources/openbible/cross_references.txt` has the SHA-256 `c197915cdf9bed531d84ea602fce46ff7c1ac7cb01155b0ec701d26fb15636dc`.
- `node scripts/check-links.mjs` exits with 0, before and after the update.
- The update changes the marks in 112 chapters, the read-with list of 124 chapters, and the count `n` of 85 pairs of books that were in the file before. It adds 6 pairs of books, and it removes none.
- The update changes the ids of the OpenBible.info links. So the list `HIDDEN_LINKS` of the World English Bible in `src/data/links.ts` named two different links. Arthur decided on 2026-12-08 to change the list by the rule of section 13.4 of `docs/DESIGN.md`. The World English Bible pages now hide 2 links. Before Task 64 they hid 3. The section "The hidden links of the World English Bible" has the details.
- The file has no instructions for a reader or for a model. Each of its 344,799 rows after the header line is data: two verse references and a vote count, separated by tabs.

## Step 1: the page of OpenBible.info

I read `https://www.openbible.info/labs/cross-references/` in a browser on 2026-12-08 at 14:41 CST.

- The section "About This Page" has one paragraph. It says that the data draws mainly on public-domain sources, mainly the Treasury of Scripture Knowledge, which gives most of the data. It says that data from the Topical Bible and the Twitter Bible Search of OpenBible.info gave the first votes. It links to the zip file `https://a.openbible.info/data/cross-references.zip`, "2 MB .zip".
- The licence statement is in the foot of the page, not in the section: "Unless otherwise indicated, all content is licensed under a Creative Commons Attribution License." The link goes to `http://creativecommons.org/licenses/by/4.0/`, version 4.0.
- The credit: the page asks for no form of credit. The licence CC BY 4.0 asks for one. The Sources page gives it.
- New facts about the data: none. The page names no date of the data and no rule about the votes. The date 2026-12-07 is only in the header line of the file.
- Differences from section 3 of `docs/DATA-SOURCES.md`: the licence statement and its link are the same. Section 3 did not name the Topical Bible and the Twitter Bible Search as the source of the first votes. I added this to section 3.

## Step 2: the baseline

I ran `node scripts/build-links.mjs`, `node scripts/build-crossref-pairs.mjs`, and `node scripts/check-links.mjs` on the data of the repository, at commit `6bc4564`. All three exited with 0. `git status` showed no changed file after the three runs. The numbers are in the column "before" of the tables of step 5.

One number differs from the documents: `docs/DATA-SOURCES.md` said 2,076 echo links of OpenBible.info, and the script gives 2,072. The cause: Task 7 wrote 2,076. Task 7b, commit `be8a62f`, made `content/links-summary.json` say 2,072, because an echo link that overlaps a quotation link at its two ends is hidden. The line of `docs/DATA-SOURCES.md` was not changed then.

## Step 3: the new file

- `C:\Users\alang\Downloads\cross-references.zip`: 1,984,227 bytes, the size of the task. Its SHA-256 is `ec8144fd34f09d0f4790f1ea13f38a61d3e9d2ac98852343a9f2647c9781d85f`. The task gives no SHA-256 of the zip. The time of the file is 2026-12-08 14:22 CST.
- The zip holds one file, `cross_references.txt`, with the date 2026-12-07 03:05.
- I extracted it into a new, empty folder of the scratchpad, outside the repository. The file has 8,303,855 bytes and the SHA-256 `c197915cdf9bed531d84ea602fce46ff7c1ac7cb01155b0ec701d26fb15636dc`, the values of the task.
- The header line is "From Verse", "To Verse", "Votes", "#www.openbible.info CC-BY 2026-12-07", separated by tabs. The task writes the separators as commas, and so does section 3 of `docs/DATA-SOURCES.md`. The old file also has tabs.
- 344,799 rows after the header line. Votes from −85 to 1,322. 17,918 rows have 20 votes or more. The old file: −86 to 1,318, and 17,726 rows.
- The extracted copy `C:\Users\alang\Downloads\cross_references.txt` has the same SHA-256. I changed no file in `C:\Users\alang\Downloads`, and I did not commit the zip.

## Step 5: before and after

### `readOpenBible` and the marks

| Number | Before | After | Change |
|---|---|---|---|
| Links of `readOpenBible` | 301,528 | 301,528 | 0 |
| Rows that it leaves out | 64 | 64 | 0 |
| Of these: cross two books, a verse that the text does not have, a passage that starts at the same verse | 18, 1, 45 | 18, 1, 45 | 0 |
| Links with 20 votes or more | 15,901 | 16,070 | +169 |
| Echo links of OpenBible.info that the site marks in the text | 2,072 | 2,084 | +12 |
| Of these: links that the update adds, links that it removes | | 55, 43 | +12 |
| All links of the site, of `check-links.mjs` | 3,866 | 3,878 | +12 |
| Hidden overlaps of OpenBible.info | 54 | 54 | 0 |
| Chapters in which the marks change | | 112 | |

The quotation links, 523, the echo links of the Bible Quotation Database, 255, and the echo links of the Berean Standard Bible, 1,016, do not change. `public/data/quotation-pairs.json` and `public/data/parallel-pairs.json` do not change: `git diff` shows no change in the two files after the scripts ran.

### The read-with lists

| Number | Before | After | Change |
|---|---|---|---|
| Chapters with a read-with list | 1,182 | 1,182 | 0 |
| Chapters with no read-with list | 7 | 7 | 0 |
| Chapters in which the read-with list changes | | 124 | |
| Of these: a different chapter in the list | | 47 | |
| Of these: the same chapters in a different order | | 77 | |

Five examples of a change, with a different chapter in the list:

| Chapter | Before | After |
|---|---|---|
| Genesis 22 | Hebrews 11, James 2, John 1, Galatians 3, Romans 8 | Hebrews 11, James 2, John 1, Galatians 3, Hebrews 6 |
| Exodus 16 | Matthew 4, Numbers 11, Deuteronomy 8, Psalms 78, John 6 | Matthew 4, Numbers 11, Deuteronomy 8, Psalms 78, Matthew 6 |
| Exodus 24 | Hebrews 8, Hebrews 9, Deuteronomy 4, Hebrews 12, Deuteronomy 5 | Hebrews 8, Hebrews 9, Deuteronomy 4, Hebrews 12, 1 Peter 1 |
| Leviticus 8 | Exodus 29, Exodus 28, Exodus 39, Ezekiel 43, Hebrews 9 | Exodus 29, Exodus 28, Exodus 39, Ezekiel 43, Exodus 30 |
| Mark 12 | Matthew 22, Deuteronomy 6, Luke 10, 2 Timothy 3, John 3 | Matthew 22, Deuteronomy 6, Luke 10, 2 Timothy 3, Luke 20 |

### The pairs of books of `public/data/crossref-pairs.json`

| Number | Before | After | Change |
|---|---|---|---|
| Pairs of books with a link of 20 votes or more | 1,139 | 1,145 | +6 |
| Of these, pairs with a quotation line, left out | 125 | 125 | 0 |
| Pairs in the file | 1,014 | 1,020 | +6 |
| OT to OT, between the testaments, NT to NT | 361, 367, 286 | 363, 370, 287 | +2, +3, +1 |
| Pairs that appear | | 6 | |
| Pairs that disappear | | 0 | |
| Pairs in the file before and after, with a new `n` | | 85 | |
| Pairs with `n` of 1 or more | 1,014 | 1,020 | +6 |
| Pairs with `n` of 3 or more | 574 | 578 | +4 |
| Pairs with `n` of 5 or more | 414 | 419 | +5 |
| Pairs with `n` of 10 or more | 247 | 249 | +2 |
| Pairs with `n` of 20 or more | 146 | 147 | +1 |
| Pairs with `n` of 50 or more | 37 | 38 | +1 |
| Books with no line at the limit 10 | 15 | 15 | 0 |
| Books with no line at the limit 1 | 0 | 0 | 0 |
| Largest `n` | 352, Psalms with Isaiah | 357, Psalms with Isaiah | +5 |
| Size of the file | 42,286 bytes | 42,535 bytes | +249 |
| SHA-256 of the file | `e09347956c1684878d27e8d02dfbf594c2569f79cf053ac910b4ea076013a9cc` | `5683646f2d0092eb0485feda65b5e5a8c89cf79d87173da0880def942ffaa29f` | |

The 15 books with no line at the limit 10 are the same books before and after: Judges, Ruth, 1 Kings, Ezra, Nehemiah, Esther, Song of Solomon, Amos, Obadiah, Jonah, Haggai, Philemon, 2 John, 3 John, and Jude. The books with no line at each other limit are also the same: 41 at 50, 25 at 20, 7 at 5, and 3 at 3.

The 6 pairs that appear, each with `n` of 1: Leviticus with Ezekiel, 1 Samuel with Revelation, Nehemiah with James, Proverbs with Haggai, Malachi with 1 Corinthians, and John with 3 John.

The pairs that reach a limit of the line steps, by section 27.2 rule 5. No pair falls below a limit.

| Limit | Pairs that reach the limit, with `n` before and after |
|---|---|
| 1 | The 6 new pairs above, 0 to 1 |
| 3 | Leviticus with Ephesians, Numbers with Ezekiel, Acts with 1 Timothy, 2 Timothy with Jude: 2 to 3 |
| 5 | Jeremiah with Philippians, Ezekiel with Titus, Ezekiel with James, Ezekiel with 2 Peter, Mark with Galatians: 4 to 5 |
| 10 | Matthew with 2 Thessalonians, Matthew with Titus: 9 to 10 |
| 20 | Ephesians with James: 19 to 20 |
| 50 | 2 Corinthians with Ephesians: 49 to 50 |

## Step 6: what a reader sees at the first visit

The update changes what a reader sees at the first visit of the reading page, but not at the first visit of the page "Connections". On the reading page, the echo links are on at the first visit, so the marks change in 112 chapters: 55 echo links of OpenBible.info are new and 43 are gone. The read-with list changes in 124 chapters, and in 47 of them a chapter of the list is new. In the other 77 chapters, only the order changes. The page "Connections" shows no cross-reference line at the first visit, because the switch "Cross-references" is off. With the switch on, the first step shows 249 lines in place of 247: the two new lines at the limit 10 are Matthew with 2 Thessalonians and Matthew with Titus. The sentence below the line steps still says that 15 books have no cross-reference line.

## The hidden links of the World English Bible

The build script numbers the links of OpenBible.info `o1`, `o2`, and on, in the order of the data. The new votes change that order. So `o3385` and `o3515` of `HIDDEN_LINKS` named two different links after the update: Proverbs 11:25 with Isaiah 58:7–11, and Luke 21:34 with Mark 4:19. The unit test `src/data/links.test.ts` found this, because it finds the hidden links by the rule of section 13.4.

By the rule of section 13.4, the new data has 2 links that the World English Bible pages must hide:

- `o3395`, from Matthew 13:35 to Romans 16:25–26. Before Task 64 its id was `o3385`.
- `h1733`, between the heading "Doxology" of Romans 16 and the heading "Doxology" of Jude. It does not change.

The link from 1 Timothy 3:16 to Romans 16:25, `o3515` before Task 64, is not in the new link data. Its row has 24 votes, 25 before. Other links of the same verses rose, so the limit of section 4.5 no longer keeps it. So 1 Timothy 3:16 has no echo link to Romans 16:25 in any translation now. Before Task 64 the Berean Standard Bible and the King James Version showed one.

Arthur decided on 2026-12-08 to change the list and the documents. I changed:

- `src/data/links.ts`: `HIDDEN_LINKS.web` is `['h1733', 'o3395']`, with a comment that keeps the old list.
- `src/data/links.test.ts`: the expected list, and the test of the marks.
- `e2e/translation.spec.ts`: the test of Matthew 13 and 1 Timothy 3. 1 Timothy 3 now has no control for Romans 16:25 in both translations.
- Section 13.4 and section 13.8 of `docs/DESIGN.md`, and the hard rule of `CLAUDE.md` about the links of section 13.4: "2 links", with the old text "3 links" in a line "before Task 64".

## Step 7: the tests that changed

Each new number is a number of the scripts or of the data file that the scripts made.

| File | Test | Change | Why |
|---|---|---|---|
| `src/reference/crossrefs.test.ts` | The report of `build-crossref-pairs.mjs`, the size and SHA-256, the length, the limits, the classes, the largest `n`, the line steps | The numbers of the table of step 5 | The pairs come from the new file |
| `src/data/links.test.ts` | The hidden links of each translation | 3,866 to 3,878 links, and the list `['h1733', 'o3395']` | 12 more echo links, and the new ids |
| `src/data/links.test.ts` | No mark for a hidden link | `o3395` for Matthew 13, and no item for 1 Timothy 3 | The new ids, and the link that is gone |
| `e2e/quotations-crossrefs.spec.ts` | The six steps, the counts of lines, the sentence below the steps, the height of the smallest bar | 38, 147, 249, 419, 578, and 1,020 lines | The counts of the new file |
| `e2e/quotations-parallels.spec.ts` | Both switches on | 249 and 1,020 gray lines | The counts of the new file |
| `e2e/a11y.spec.ts` | The axe check with "Cross-references" on | 249 gray lines | The count of the new file |
| `e2e/translation.spec.ts` | The controls for Romans 16:25 | 1 Timothy 3 has no control in either translation | The link is gone |

The parallel lines and their tests do not change. The old number 2076 is in no test.

## Step 8: the documents

- `docs/DATA-SOURCES.md` section 3: the second reading of the page, the download of Arthur, the sizes and SHA-256 of the zip and of the file, the header line, the votes, the rows that the site leaves out, the links, and the marks. Each old value is in a line "before Task 64".
- `docs/DESIGN.md`: the table of section 24.5, section 24.6, rules 2 and 3, the bar, and two examples of section 24.7, rule 1 of section 25.3, sections 13.4 and 13.8, the option of section 13.9 for the links at Romans 14:24, and the example of the slider row of section 24.4. Each old value is in a line "before Task 64".
- `CLAUDE.md`: the hard rule about the links of section 13.4.
- Section 4.5 of `docs/DESIGN.md` says "301,574 links", from Task 7. The script gives 301,528 before and after this update. I did not change that line, because the number does not change in Task 64.

## Step 9: the Sources page

The Sources page names no date and no count of the OpenBible.info data. It says "the ones with 20 votes or more", the limit, which does not change. I did not change the Sources page.

## Step 10: the screenshots

`docs/screenshots/task-64/` has 8 files. I built the site of commit `6bc4564` in a temporary worktree for the "before" files, and the site of this task for the "after" files.

- `before-connections-crossrefs-1440.png`, `after-connections-crossrefs-1440.png`, and the two files at 390 px: the page "Connections" with "Cross-references" on, at the first step. The page shows 247 gray lines before and 249 after.
- `before-genesis-22-1440.png`, `after-genesis-22-1440.png`, and the two files at 390 px: Genesis 22. The read-with list has Romans 8 before and Hebrews 6 after.

## Not checked

- I did not open the live site.
- I did not check each of the 112 chapters with new marks, or each of the 124 read-with lists, on a page. The script compared the data files.
- I did not check the vote counts of OpenBible.info against a second source.

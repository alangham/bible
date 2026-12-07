# Task 58: T'OMIM as a possible source of OT to OT quotation lines

Date: 2026-12-07. This report changes no page of the site and no file in `public/`, `src/`, or `docs/CONTENT-SOURCES.md`. T'OMIM is not an approved source, and this report makes no link from it.

In this report, "the record" is the Zenodo record of T'OMIM. "The paper" is the data paper `https://doi.org/10.5334/johd.608`. "A verse pair" is one row of a verse-level file. "A book pair" is two different books, in Bible order.

## The result

- T'OMIM gives 4 book pairs, and all 4 are from the narrative file: Samuel and Kings with Chronicles. The poetic file gives 0 book pairs. Each of its 256 verse pairs is inside one book, and 246 are inside one verse.
- Licence: CC BY 4.0 on the record, the newest version, and the paper. Zenodo asks for no acceptance before a download.
- Each of the 1,620 references maps to a book of `public/data/books.json`. 3 references name a verse that the Berean Standard Bible (BSB) text does not have.
- Of the 4 book pairs, 0 have a cross-reference line at the limit 10, 1 at 3, and 3 at 1. The pair 1 Kings and 2 Chronicles has 235 verse pairs and no cross-reference line at any limit.
- Of the 554 narrative verse pairs, 2 are an OpenBible.info link of 20 votes or more, and 74 are a link of the Berean files in `public/data/links/`. 456 are an OpenBible.info link of 1 vote or more.
- NT to NT: I found no open file, with a licence and with no gate, of quotations from one NT book in a different NT book. I add no source.
- `NuBerea/intertextuality`: its public page gives the licence `cc-by-4.0`, and it says that some components have different terms. Its files are behind a gate. I did not request access.
- Recommendation: choice 3, nothing from T'OMIM. See "The three choices, step 8".

## Read first

1. The poetic file is not intertextual data between passages. Each pair is two lines of one poem: two halves of one verse, or two neighbouring verses. It gives no line between two books.
2. The narrative file names a "source" and a "target". In all 554 rows the source is in 1 or 2 Samuel or 1 or 2 Kings, and the target is in 1 or 2 Chronicles. The record does not say in words which side uses which. In both files the source always comes before the target in Bible order, or is in the same book. So the direction may be only that order.
3. The Hebrew text columns of T'OMIM come from the ETCBC BHSA. The GitHub page of the BHSA gives its licence as CC BY-NC 4.0. The T'OMIM record gives CC BY 4.0. The site would use only the two reference columns, not the Hebrew text.
4. The pairs come from printed books: Bendavid, Endres and others, Berlin, Fokkelman, Kugel, Watson, and Tsumura. I found no statement that their publishers permit the use of their lists. I cannot say if a list of verse pairs from a book is under the copyright of the book.
5. The record names Bendavid (2013). The paper names Bendavid (2010). Both give the publisher Carta and the title "Parallels in the Bible".
6. The references use the verse numbers of the BHSA. I expect this, because the paper says that the pairs were joined to the BHSA by book, chapter, and verse. The site uses the verse numbers of the BSB. I did not check the places where the two numbers differ, except the 3 references of step 5.
7. No page and no file that I read had instructions for a reader or for a model. The paper has an "AI Declaration" that names Claude Code as an editing aid. It is a statement, not an instruction.

## The record, step 1

I read the record pages in the browser pane on 2026-12-07.

| Item | Value |
|---|---|
| Title | T'OMIM: Tanakh Observable Matches of Intertextual Mimesis |
| Author | David Smiley, University of Notre Dame, ORCID 0000-0002-8211-3783. The record gives the role "Project leader". |
| Licence | Creative Commons Attribution 4.0 International, on version 1 and on version 2 |
| Version 1 | DOI 10.5281/zenodo.19135731, published 2026-03-22. The record of Task 58. |
| Version 2 | DOI 10.5281/zenodo.21499690, published 2026-07-22, changed 2026-10-23. The newest version. |
| DOI of all versions | 10.5281/zenodo.19135730. It always goes to the newest version. |
| Credit that the record asks for | The record gives a citation in APA form: the author, the year 2026, the title, the word "Dataset", Zenodo, and the DOI of the version. Version 2 adds the paper as the place of publication. |
| Related work | Version 2 names the paper, DOI 10.5334/johd.608, as a supplement. |

The record of version 1 says that a newer version exists. Version 2 is the newest: the list of versions has 2 entries.

The files:

| File | Rows | What it has |
|---|---|---|
| `narrative_pairs_verse.parquet` | 554 | The narrative pairs, one row for each pair of verses, with the Hebrew text of each side |
| `narrative_pairs_word.parquet` | 25,572 | One row for each Hebrew word of each side of a narrative pair, with the ETCBC grammar fields |
| `poetic_pairs_verse.parquet` | 256 | The poetic pairs, one row for each pair of half-verses, with the Hebrew text of each side |
| `poetic_pairs_word.parquet` | 2,437 | One row for each Hebrew word of each side of a poetic pair |

Version 1 has the four Parquet files, 2.2 MB in all. Version 2 has the same four Parquet files, with the same MD5 values, and a CSV copy and an Excel copy of each, 20.1 MB in all.

The verse-level files have six columns: `pair_id`, `source_ref`, `target_ref`, `source_text`, `target_text`, and `reference`. The last column names the published study of the pair.

## The terms, step 2

Zenodo, Terms of Use v1.3, read on 2026-12-07:

- A download and an upload are an agreement to the terms. The page has no box to accept, and the download did not ask for an acceptance.
- Zenodo content is open to all for purposes that are not military.
- A user must respect the licence of the content. A download gives no intellectual property rights.
- Zenodo metadata is under CC0 if nothing else is stated.

CC BY 4.0, legal code, section 3(a), read on 2026-12-07. If the site shares a part of the data, also in a changed form, the site must:

1. Keep the name of the creator, in the form that the licensor asks for, if the licensor supplies it.
2. Keep a copyright notice, a notice of the licence, and a notice of the disclaimer of warranties, if the licensor supplies them. The record supplies no copyright notice and no separate disclaimer notice that I saw.
3. Give a link to the material where this is practical. For T'OMIM, this is the DOI.
4. Say if the site changed the material. A count of pairs for each pair of books is a change.
5. Say that the material is under CC BY 4.0, with a link to the licence.

Section 3(a)(2) permits a link to a page that has the information. Section 4 applies the same conditions to a substantial part of a database.

## The paper and the sources of the pairs, step 3

The paper is a data paper of the Journal of Open Humanities Data, volume 12, article 115, 2026, under CC BY 4.0. I read it in the browser pane on 2026-12-07.

What the paper says about the sources, in my words:

- The narrative pairs come from two published catalogues of the parallels between Chronicles and the books of Samuel and Kings: Bendavid, "Parallels in the Bible", Carta, in Hebrew, and Endres and others, "Chronicles and Its Synoptic Parallels in Samuel, Kings, and Related Biblical Texts", Liturgical Press, 1998. The author joined each catalogue reference to a BHSA verse. The `reference` column has the same value in all 554 rows: "Endres and Ben-David".
- The poetic pairs come from five studies of parallelism in Hebrew poetry: Berlin 2008, Fokkelman 2001, Kugel 1981, Watson 1994, and Tsumura 2023. The author found each half-verse by a match of the characters against the BHSA words. The `reference` column names the study and, for most rows, a page.
- The Hebrew text and the grammar fields come from the BHSA of the ETCBC.
- The paper says that the set has only the pairs of its catalogues, that the narrative pairs centre on Chronicles, and that the poetic pairs have many from Psalms and the prophets.
- The paper reports 32 structural checks and a manual check of 50 pairs against the printed catalogues. It reports no agreement measure between two readers.

Do the terms of those sources limit the use of the pairs?

- The seven studies are printed books of commercial or academic publishers. I did not read their copyright pages. The record and the paper do not say that a publisher gave a permission.
- The BHSA: the README of `https://github.com/ETCBC/bhsa` says that the work is under CC BY-NC 4.0. This applies to the Hebrew text and the grammar fields. The site would not use them.
- I cannot answer the legal question if a list of verse references from a book is under the copyright of that book. Arthur decides if CC BY 4.0 on the record is enough.

## The downloads, step 4

I read the terms of Zenodo, step 2, in the browser pane before the downloads, in the same session. I did not record the time of the reading. I downloaded the files of version 2 with `curl`, to a folder outside the repository. The Parquet files of version 2 have the same MD5 values as those of version 1, so they are the same files. I downloaded the two word-level files also, only to check the book of each reference in step 5.

| File | Time, UTC | Bytes | MD5, as on the record | SHA-256 |
|---|---|---|---|---|
| `narrative_pairs_verse.parquet` | 2026-12-07 20:11:33 | 131,554 | `44637f92b651394e898431b78c2b42ca` | `2a963c34d7a583b6c401696eb42ce3a74bd4d5552797cfcdb11d5fe6f0fe6594` |
| `poetic_pairs_verse.parquet` | 2026-12-07 20:11:34 | 30,866 | `82b743f0047adedf8015d09f7982af14` | `37d378e01e13f50a813db3ce638e4fbc2a7d9a22343ffbb8a71f5bb1dfe8716c` |
| `narrative_pairs_word.parquet` | 2026-12-07 20:12:19 | 1,708,300 | `73091e314651049592bf20442930a17b` | `336a5f6c4356fe20b23845f79e4f52c62194a6c18be263382caff4a433022c1f` |
| `poetic_pairs_word.parquet` | 2026-12-07 20:12:22 | 292,773 | `9d1c46318e5ef9fb3ddc5d8468aa7d6d` | `ef19555742ba18dba655d688e9da7c86ed5053866df06eaf5f382411a48ea05d` |

I read the files with pyarrow 16.1.0.

### What `source_ref` and `target_ref` mean

- Each column has one reference as text: a short book name, a chapter, a verse, and in the poetic file a half-verse letter. Examples of the form: "2 Sam 3:2", "Ps 18:14a", "Nah 2:13ba". 16 poetic references have two letters, for a part of a half-verse.
- The record describes the columns as the reference of the "source passage" and of the "target passage". It gives no sentence that says which side uses which.
- Narrative file. In each of the 554 rows, the source is in 1 Samuel, 2 Samuel, 1 Kings, or 2 Kings, and the target is in 1 Chronicles or 2 Chronicles. So the file has one direction for each book pair. In both files the source always comes before the target in Bible order, or is in the same book, so the direction may be only that order. I did not check if it means more. The paper, in section 1, part "Context", describes inner-biblical parallels as places where one author draws on another. If the site reads "target uses source", the reading is: Chronicles uses Samuel and Kings. That reading is a decision for Arthur, with the record as its source.
- Poetic file. In each of the 256 rows, the source and the target are in the same book and the same chapter. 246 are in the same verse. In 227 rows the source is the half "a" and the target is the half "b". The pair is two lines of one poem, and the order is the order of the lines. It is not a passage that uses a different passage.

## The books, step 5

The record uses short book names. I mapped each name to a book id of `public/data/books.json`. The word-level files have a full English book name for each word, and for each reference the full name agrees with my mapping. This check matters for "Jud": the word-level files give "Judges", not Jude.

| Short name | Book id |
|---|---|
| Gen, Exod, Lev, Num, Deut | `genesis`, `exodus`, `leviticus`, `numbers`, `deuteronomy` |
| Jud | `judges` |
| 1 Sam, 2 Sam, 1 Kgs, 2 Kgs, 1 Chr, 2 Chr | `1-samuel`, `2-samuel`, `1-kings`, `2-kings`, `1-chronicles`, `2-chronicles` |
| Job, Ps, Prov, Eccl, Song | `job`, `psalms`, `proverbs`, `ecclesiastes`, `song-of-solomon` |
| Isa, Jer, Lam, Ezek | `isaiah`, `jeremiah`, `lamentations`, `ezekiel` |
| Hos, Joel, Amos, Micah, Nah, Hab, Zeph | `hosea`, `joel`, `amos`, `micah`, `nahum`, `habakkuk`, `zephaniah` |

- References that I cannot map to a book: 0 of 1,620.
- For each reference, the chapter and the verse are also a chapter and a verse of the words of that side in the word-level file.
- References that name a verse that the BSB text does not have: 3. They are 2 Chronicles 13:23, Psalm 34:23a, and Psalm 34:23b. The BSB text ends 2 Chronicles 13 and Psalm 34 at verse 22. I expect this is a difference of verse numbers. I did not check it. If the numbers differ, other verse-level counts of step 7 can change also, for example the pairs in the next chapter of each book.

## The book pairs, step 6

| Book pair | Narrative verse pairs | Poetic verse pairs | Direction in the file |
|---|---|---|---|
| 1 Kings and 2 Chronicles | 235 | 0 | 1 Kings is the source |
| 2 Samuel and 1 Chronicles | 165 | 0 | 2 Samuel is the source |
| 2 Kings and 2 Chronicles | 142 | 0 | 2 Kings is the source |
| 1 Samuel and 1 Chronicles | 12 | 0 | 1 Samuel is the source |

Totals:

- Narrative file: 554 verse pairs, 4 book pairs, 0 verse pairs inside one book.
- Poetic file: 256 verse pairs, 0 book pairs. All 256 are inside one book: Psalms 114, Isaiah 37, Proverbs 21, Job 17, Genesis 11, Deuteronomy 10, Jeremiah 9, Habakkuk 7, Lamentations 5, 2 Samuel 3, Ezekiel 3, Song of Solomon 3, Hosea 2, Leviticus 2, Micah 2, Zephaniah 2, and 1 each for 1 Samuel, Amos, Ecclesiastes, Exodus, Joel, Judges, Nahum, and Numbers.

## The data of the site, step 7

The 4 book pairs in `public/data/crossref-pairs.json`:

| Book pair | `n` in the file | Line at 10 | Line at 3 | Line at 1 |
|---|---|---|---|---|
| 1 Kings and 2 Chronicles | not in the file | no | no | no |
| 2 Samuel and 1 Chronicles | 2 | no | no | yes |
| 2 Kings and 2 Chronicles | 1 | no | no | yes |
| 1 Samuel and 1 Chronicles | 3 | no | yes | yes |

- At the limit 10: 0 of 4. At 3: 1 of 4. At 1: 3 of 4.
- No line at all: 1 pair, 1 Kings and 2 Chronicles. It has no OpenBible.info link of 20 votes or more.
- None of the 4 book pairs has a quotation line in `public/data/quotation-pairs.json`.

The verse pairs against the links. A verse pair matches a link if one end of the link has the source verse and the other end has the target verse. An end with a second verse is a range, and it has each verse of the range. An end with one verse has only that verse. I used the verse numbers of T'OMIM as they are.

| Test | Narrative, of 554 | Poetic, of 256 |
|---|---|---|
| An OpenBible.info link of 20 votes or more, from `readOpenBible` in `scripts/links-common.mjs` | 2 | 0 |
| An OpenBible.info link of 1 vote or more | 456 | 0 |
| An OpenBible.info link in `public/data/links/` | 0 | 0 |
| A link of the Berean files in `public/data/links/` | 74 | 0 |
| A link of the Bible Quotation Database in `public/data/links/` | 0 | 0 |
| An OpenBible.info link of 20 votes or more, or a link of the Berean files | 74 | 0 |

- The 2 verse pairs with 20 votes or more are 2 Samuel 7:18 with 1 Chronicles 17:16, and 2 Samuel 24:1 with 1 Chronicles 21:1. Both are also in the 74 of the Berean files.
- `public/data/links/` has only the OpenBible.info links that pass the limit of the marks of section 4.5. The 2 verse pairs with 20 votes or more are there as links of the Berean files. I expect that this is why the third row is 0. I did not check why no OpenBible.info link of that folder matches.
- A link of the Berean files often has one end at the verse of a section heading only. So the count 74 is the count by the rule above. A wider rule, with the whole section at that end, would give more. I did not count with a wider rule.
- 98 narrative verse pairs have no OpenBible.info link at any vote count. I did not check if a difference of verse numbers is the cause for some of them.
- The poetic pairs give 0 in each test. 246 of them are inside one verse, and `readOpenBible` has no link from a verse to that verse. The other 10 join two neighbouring verses of one chapter, and none of the 10 is an OpenBible.info link.

## The three choices, step 8

### Choice 1. OT to OT quotation lines from T'OMIM, with the color rule of the quotation lines

The page gets 4 more quotation lines: 1 Samuel, 2 Samuel, 1 Kings, and 2 Kings to 1 or 2 Chronicles. Each line has the color of the group of Chronicles, the book on the target side.

What it needs:

1. Arthur approves T'OMIM as a source, and a line in `docs/DATA-SOURCES.md` records the licence.
2. Arthur decides the meaning of the direction: Chronicles is the book that uses Samuel and Kings. The record does not say this in words.
3. A fit rule for the pairs, as for the Bible Quotation Database. T'OMIM has no fit label. Possible rules: all 554 pairs count as "quote", or a pair counts as "quote" only if the BSB words of the two verses agree to a stated measure. Arthur decides the rule.
4. A unit for `n`. A quotation line now counts quotation links of the Bible Quotation Database, at most 38 for a pair. T'OMIM counts verse pairs, 12 to 235. All 4 lines would be at the thickest step of `lineStep`, from 10 up.
5. The credit text, on the Sources page and in the foot line: the name David Smiley, the title, the DOI, CC BY 4.0 with a link, and a statement that the site counts the pairs for each pair of books. The text needs Arthur's approval.
6. The text of the page. The first sentence, "Which books of the New Testament quote which books of the Old Testament.", is a decision of Arthur in section 7.8. With OT to OT lines it is no longer true. The heading "Books that quote it" of the list also gets OT books.
7. Rule changes: section 4.5 names three approved sources, and section 24.6 says that OT to OT has no quotation line until this task and a decision of Arthur.
8. A check of the verse numbers, only if the site later uses the pairs at the verse level. The book level does not need it.

Cost: one decision on the source, three decisions on the direction, the fit rule, and the text, and then a task like Task 59 for the script, the tests, the page, and the credit. The reading page does not change unless Arthur decides more.

### Choice 2. OT to OT cross-reference lines only, from T'OMIM, in the layer of the switch

The 4 book pairs become cross-reference lines, gray and dashed, with no direction, only with the switch on.

What it needs:

1. Arthur approves T'OMIM as a source, with the line in `docs/DATA-SOURCES.md` and the credit on the Sources page.
2. A change of rule 3 of section 24.3: the cross-reference lines now come from OpenBible.info only.
3. A rule for `n`. OpenBible.info counts links with 20 votes or more, and T'OMIM counts verse pairs. A sum mixes two units. A separate count needs a rule for the slider.
4. A change of the foot line, which names OpenBible.info as the source of the gray lines.

Cost: one decision on the source, two rule decisions, and a smaller task than choice 1. The result: 1 new line, 1 Kings and 2 Chronicles, and 3 lines that the page shows already at a low limit. The page does not show that the books are parallel accounts.

### Choice 3. Nothing from T'OMIM

Cost: no work. Section 24.6 stays true: OT to OT has no quotation line. The cross-reference lines show 3 of the 4 pairs at the limit 1.

### Recommendation

I recommend choice 3. The data gives only 4 book pairs, all from one tradition, and the poetic file gives none. Choice 1 needs a new source, a fit rule, a direction, a new unit for `n`, and a change of a sentence that Arthur decided. Choice 1 is the only choice that shows the parallels of Samuel and Kings with Chronicles as quotation lines. If Arthur wants that, choice 1 is the choice to take, not choice 2.

## NT to NT, step 9

I searched the web on 2026-12-07 with two searches for open data of the quotations of one NT book in a different NT book. The search phrases were: `open dataset New Testament quotations of New Testament intertextuality machine-readable license`, and `"New Testament use of the New Testament" dataset OR database github quotations allusions`. I also read `docs/DATA-SOURCES.md` section 5, which has Open Bible Data of Freely-Given.org and STEPBible Data as sources that were read and not chosen. The searches found Clear-Bible `speaker-quotations` on GitHub. I read its README and its licence field with `gh api`. The README says that it marks direct speech in the text and the speaker of each quotation, so it is not data of one passage that uses a different passage. The licence field of the GitHub API is NOASSERTION. The searches found the Bible Quotation Database again, which has NT to OT only, and `NuBerea/intertextuality`, step 10. They also found research papers and a list of biblical datasets of the Nida Institute. I did not open that list. I found no open file, with a licence and with no gate, of NT to NT quotations. I add no source.

## `NuBerea/intertextuality`, step 10

I read the public page `https://huggingface.co/datasets/NuBerea/intertextuality` on 2026-12-07. I did not log in and did not request access.

- The page says that the files are public, but a reader must accept conditions and share contact information to get them.
- The licence field of the page is `cc-by-4.0`.
- The section "License and attribution" says that the edge and classification tables that the project computed are under CC BY 4.0. It names upstream sources with their own terms, among them OpenBible.info, the Nestle 1904 Greek New Testament, Clear Bible MACULA, STEPBible, the Christian Classics Ethereal Library under CC BY-SA, and Sefaria.
- The page says that each row of one union table has a licence class of its source, and that the metadata of the README is not a grant for any component.
- The page says that the specification of each part is in a gated document.

So the public page gives CC BY 4.0 for the computed tables, and different terms for some components. I cannot see which terms apply to the NT to NT rows.

## Differences from the task

1. Step 4 asks for the two verse-level files. I also downloaded the two word-level files, only to check the book of each reference in step 5. I read 5 columns of them.
2. I used the files of version 2, not of version 1, because version 2 is the newest. The four Parquet files have the same MD5 values in both versions.

## Not checked

1. I did not read the copyright pages of the seven printed studies, because they are printed books and I have no copy. So I cannot say if their terms limit the lists of pairs.
2. I did not read the licence page of the BHSA at DANS. I read only the README of the GitHub repository of the ETCBC.
3. I did not check where the BHSA verse numbers differ from the BSB verse numbers, except the 3 references with no BSB verse. I have no approved source of the two numberings.
4. I did not check if a difference of verse numbers causes some of the 98 narrative pairs with no OpenBible.info link.
5. I did not count the Berean links with a wider rule for an end at a section heading.
6. I did not open the CSV files and the Excel files of version 2. The record says that they are copies of the Parquet files.
7. I did not read the Hebrew text of any pair, and I did not repeat the manual check of 50 pairs of the paper.
8. I did not read the word-level files beyond the columns `pair_id`, `side`, `book`, `chapter`, and `verse`.
9. I did not read the MiqraBERT paper that the dataset paper names.
10. I did not open the list of biblical datasets of the Nida Institute, the Nestle 1904 repository, or the research papers that the NT to NT searches found.
11. I did not request access to `NuBerea/intertextuality` and did not read its gated specification, as the task says.
12. I did not run `npm run test:e2e`, because this task changes no page.

# Task 61: the UBS Parallel Passages Database as a possible source of OT to OT and NT to NT lines

## The answer

Yes, with a condition. The licence, CC BY-SA 4.0, permits the use with a credit, a link to the licence, and a notice of change. The condition is the ShareAlike term: if a data file of the site is an adaptation of the database, that file must have CC BY-SA 4.0 or a compatible licence, and I cannot say if a file of counts is an adaptation. By the present rules of sections 4.5 and 24, a line from this data is not a quotation line, because the data is parallels with no direction. My recommendation is choice 3, a new kind of line, "parallel passages", with its own switch. Arthur must approve the source first.

Date: 2026-12-08. This report changes no page of the site and no file in `public/`, `src/`, or `docs/CONTENT-SOURCES.md`. The UBS database is not an approved source, and this report makes no link from it.

In this report, "the file" is `ParallelPassages.xml`. "A passage" is one element `Passage` of the file. "A book pair" is two different books, in Bible order. "A verse pair" is two verses of one passage.

## The result

- The claims of the chat are all correct. I counted the same numbers: 2,193 passages, 1,184 with OT verses only, 760 with NT verses only, and 249 with both. The book pairs are 41 OT to OT, 200 NT to NT, and 110 OT to NT.
- Each of the 60 book codes of the file maps to a book of `public/data/books.json`. No code is unmapped.
- The file gives no direction. 2,191 of the 2,193 passages have their verses in Bible order. The other 2 do not show a source and a target.
- OT to OT: 26 of the 41 book pairs have no cross-reference line at the limit 10. 6 have none at the limit 1. The largest pair, 1 Kings and 2 Chronicles, has 215 passages and no line at any limit. Ezra and Nehemiah have 61 passages and no line at any limit.
- NT to NT: 87 of the 200 book pairs have no cross-reference line at 10, and 28 have none at 1. The largest pairs are the Gospels: Matthew and Luke 470 passages, Matthew and Mark 442, Mark and Luke 350.
- OT to NT: 101 of the 110 book pairs are quotation pairs of the site. 9 are new. 28 quotation pairs of the site are not in the file.
- All 4 T'OMIM book pairs of Task 58 are in the file.
- Sefaria: the folder `links/` is no longer in the repository `Sefaria/Sefaria-Export`, and I found no README for it. The first 100 lines of one links file have no link of a Tanakh text to a Tanakh text.
- ETCBC `parallels`: the repository has the MIT licence. The data is for the Hebrew Bible only, in the Text-Fabric format.

## Read first

1. The file has no Bible text. Each verse element has a book code, a reference, and a string of digits. Each digit is one word of the Hebrew or Greek text, with a match code.
2. The OT references use a verse numbering that differs from the Berean Standard Bible (BSB) in places. 14 OT references name a verse that the BSB text does not have, for example PSA 18:51, ISA 8:23, and HOS 2:25. In one passage, PSA 14:1 goes with PSA 53:2. I expect that the file uses the verse numbers of the Hebrew text. I did not check this against a table of verse numbers. A book pair does not depend on it. A verse pair does.
3. Three names for one thing. The README of the folder calls it "Paratext Parallel Passages Database". The credit line in that README calls it "UBS Parallel Passage Database". The README of the repository calls it "UBS Paratext Parallel Passages Database". This report says "the UBS database".
4. For an OT verse in a passage with NT verses, the README says that the digits refer to the words of the Septuagint, not of the Hebrew text. The attribute stays `HEB`. Example: GEN 1:27 has 12 digits in its OT-only passage and 16 digits in its passage with MAT 19:4. I expect that the difference is the Greek words. I did not count the words.
5. A passage is a set of parallel verses. It is not a quotation from one verse in a different verse. 331 passages have verses of one book only, so they give no book pair.
6. One passage has 39 verses, from Jeremiah, Ezekiel, and Zechariah. Another has 17, one verse from each of 17 NT books. These large passages give many verse pairs and many book pairs from one passage.
7. No page and no file of the UBS database had instructions for a reader or for a model. The two Sefaria repositories each have a file `CLAUDE.md` at the top. These are files for a model. I did not open them, and I followed nothing in them.

## The folder, step 1

I read the folder page, `README.md`, and `LICENSE.md` in the browser pane on 2026-12-08. I got the commit data from the GitHub API with `gh api`.

| Item | Value |
|---|---|
| Repository | `https://github.com/ubsicap/ubs-open-license`, folder `parallel passages` |
| Licence | CC BY-SA 4.0. The README of the folder says it, `LICENSE.md` is the text of that licence, and the GitHub licence field of the repository is `CC-BY-SA-4.0`. |
| Year | 2023, in the copyright line of the README |
| Owner | United Bible Societies |
| Commit of the repository at the download | `b5ec693622d2a116eb3b0442e37b7e078275e16d`, of 2026-12-02 08:35 UTC, the newest commit of `main` |
| Last change in the folder | `c0e18ec`, 2023-11-02 12:55 UTC, a change of `README.md` |
| Last change of `ParallelPassages.xml` | `fd7bcf8`, 2023-07-10 04:04 UTC, the first and only commit of the file |
| Last change of `LICENSE.md` | `c5ac61a`, 2023-10-25 15:20 UTC |
| Credit | The README gives one line in parentheses, below the licence notice: the name "UBS Parallel Passage Database", the copyright sign, the year 2023, and "United Bible Societies". The README does not say in words that this is the form of credit to use. |
| Size of the repository | The task says about 790 MB. The GitHub API gives 317,180 KB. I did not clone it, so I did not measure it. |

The files of the folder:

| File | What it has |
|---|---|
| `ParallelPassages.xml` | The data: 2,193 passages and 5,266 verse elements |
| `README.md` | A description of the database, three examples, and the meaning of the digits |
| `LICENSE.md` | The full legal text of CC BY-SA 4.0 |

The README in my words: the database lists parallel passages of the Old Testament and the New Testament, with the OT quotations in the NT. Experts compared each passage word by word and marked the words that match the other passage, in full or in part. The database is the main source of the Parallel Passages tool of Paratext.

## The licence, step 2

I read the legal text of CC BY-SA 4.0 in `LICENSE.md` of the folder, and the page "Compatible Licenses" of Creative Commons, on 2026-12-08. This is a summary in my own words. It is not legal advice.

What the site must state when it shares a part of the data, from section 3(a):

1. The creator, United Bible Societies, in the form that the licensor asks for, and the copyright notice. The README gives the line of step 1.
2. A notice that refers to the licence, and a notice of the disclaimer of warranties if the licensor supplied one. The README has no separate disclaimer notice. The disclaimer is section 5 of the licence text.
3. A link to the material, where it is practicable: the folder on GitHub.
4. A statement that the site changed the material, if it did. A count of book pairs is a change.
5. The name of the licence, CC BY-SA 4.0, with its text or a link to it.

Section 3(b), ShareAlike, applies only when the site shares Adapted Material. Section 2(a)(6) gives no permission to say that the United Bible Societies approve the site.

The questions:

- Is a data file with only counts of book pairs an adaptation? Not clear. Section 1(a) makes Adapted Material only where the change needs a permission under copyright or a similar right. Section 4 says that the reuse of all or a substantial part of the contents of a database is under the licence, where a database right applies. A count of book pairs is made from all 2,193 passages, but it does not copy a passage. Section 8(a) says that the licence does not limit a use that needs no permission. I cannot say if a count needs a permission. A file with the references of the passages copies more of the contents than a file of counts. I cannot say if either file needs a permission. Not clear: a lawyer must decide.
- If it is an adaptation, what licence must the file have? CC BY-SA 4.0, a later BY-SA version, or a "BY-SA Compatible License". The page of Creative Commons lists GPLv3 as compatible from 2015-10-08, in one direction only. The code of the site has GPL-3.0-or-later. The `README.md` of the site says that bundled data keeps its own licence, and the Biblica notes of the site are under CC BY-SA 4.0. I cannot say if a data file under CC BY-SA 4.0 next to code under GPL-3.0-or-later is a conflict. Not clear: a lawyer must decide.
- Do the terms of the BHS, the UBS Greek New Testament, and the Septuagint limit the use of only the references? The file has no word of these texts. The digits are match codes, one for each word, and the site would not use them. The README names the three texts but gives no terms for them. I did not read the terms of the three texts. I expect that a list of references carries no terms of a text edition. I did not check it, and it is not clear.

## The structure of the file, step 3

- The root element is `Passages`, with 2,193 elements `Passage`. A passage has 2 to 39 elements `Verse`. 1,699 passages have 2 verses, 323 have 3, and 171 have 4 or more.
- A `Verse` element has one attribute and one reference as its text, for example `MRK 10:7-8`.
- The attribute `HEB` is on each OT verse, 2,788 times. The attribute `GRK` is on each NT verse, 2,478 times. No OT verse has `GRK`, and no NT verse has `HEB`.
- The value of the attribute is a string of digits. From the README: each digit is one word, 0 is no match, 1 is a part match, and 2 is a full match. 3 to 5 are the same codes with a new line for the display, and 6 to 8 with two new lines. The file uses only the digits 0 to 5.
- `HEB` digits refer to the words of the BHS. `GRK` digits refer to the words of the UBS Greek New Testament, 5th edition. In a passage with OT and NT verses, the README says that the OT digits refer to the Septuagint.
- A reference is a USFM book code of three letters, a space, a chapter, a colon, and a verse. The file has four forms: `C:V` 4,611 times, `C:V-V`, `C:V,V`, and `C:V-V,V` 655 times in all. `MRK 10:7-8` is Mark 10, verses 7 to 8.
- No range crosses a chapter. No reference has the form `C:V-C:V`.

## Direction, step 4

The file gives no direction: a passage is a set of verses with no source and no target, and its order is the Bible order.

- 2,191 of the 2,193 passages have their verses in Bible order: book, then chapter, then verse.
- The 2 others are `JOB 40:6 | JOB 38:1` and `PSA 8:7 | HEB 2:8 | 1CO 15:27`. The first is in one book. In the second, the OT verse is first, and Hebrews is before 1 Corinthians. Neither shows a rule of source and target.
- In all 249 passages with OT and NT, each OT verse comes before each NT verse. Bible order gives the same result, so this does not show a direction.
- Five OT to OT passages that I chose, all in Bible order:
  1. `GEN 1:27 | GEN 5:2`
  2. `JOS 15:14 | JDG 1:10`
  3. `2SA 22:1 | PSA 18:1`
  4. `2KI 18:13 | 2CH 32:1 | ISA 36:1`
  5. `2KI 25:1 | JER 39:1 | JER 52:4`
- The file has no attribute or element for a source or a target.

## The passages by kind, step 5

| Kind | Passages | The chat |
|---|---|---|
| OT verses only | 1,184 | 1,184 |
| NT verses only | 760 | 760 |
| OT and NT verses | 249 | 249 |
| All | 2,193 | 2,193 |

Of these, 260 OT passages and 71 NT passages have verses of one book only.

## The books, step 6

The file uses 60 book codes. Each is a USFM code, and each maps to a book of `public/data/books.json` with the list `USFM` of `scripts/links-common.mjs`. No code is unmapped. 6 books have no passage: Ruth, Esther, Ecclesiastes, Lamentations, Nahum, and Zephaniah.

## The book pairs, step 7

A passage counts once for each pair of different books in it. Example: `MAT 3:11 | MRK 1:7-8 | LUK 3:16 | JHN 1:26-27 | ACT 1:5 | ACT 11:16 | ACT 13:25` counts once for each of the 10 pairs of its 5 books. Two verses of one book give no book pair.

| Class | Book pairs | Sum of the passage counts |
|---|---|---|
| OT to OT | 41 | 974 |
| NT to NT | 200 | 1,904 |
| OT to NT | 110 | 365 |
| All | 351 | 3,243 |

The last column of the tables below:

- In the OT to OT table and the NT to NT table, it is `n` of `public/data/crossref-pairs.json`, or 0 if the pair is not in that file.
- In the OT to NT table, it is `n` of `public/data/quotation-pairs.json`, or "new" if the pair is not in that file.

### OT to OT: 41 pairs of books

| Book 1 | Book 2 | Passages | Cross-reference `n` |
|---|---|---|---|
| Genesis | 1 Chronicles | 48 | 1 |
| Exodus | Leviticus | 31 | 12 |
| Exodus | Numbers | 16 | 4 |
| Exodus | Deuteronomy | 41 | 63 |
| Exodus | 2 Chronicles | 1 | 9 |
| Exodus | Nehemiah | 2 | 3 |
| Exodus | Psalms | 2 | 49 |
| Exodus | Ezekiel | 1 | 3 |
| Leviticus | Numbers | 5 | 0 |
| Leviticus | Deuteronomy | 14 | 7 |
| Leviticus | Ezekiel | 1 | 0 |
| Numbers | Deuteronomy | 12 | 2 |
| Numbers | Psalms | 1 | 20 |
| Numbers | Ezekiel | 2 | 2 |
| Deuteronomy | 2 Kings | 1 | 2 |
| Joshua | Judges | 7 | 5 |
| 1 Samuel | 1 Chronicles | 12 | 3 |
| 1 Samuel | Psalms | 1 | 26 |
| 2 Samuel | 1 Chronicles | 162 | 2 |
| 2 Samuel | Psalms | 50 | 15 |
| 1 Kings | 2 Kings | 1 | 0 |
| 1 Kings | 1 Chronicles | 1 | 3 |
| 1 Kings | 2 Chronicles | 215 | 0 |
| 2 Kings | 2 Chronicles | 128 | 1 |
| 2 Kings | Isaiah | 70 | 6 |
| 2 Kings | Jeremiah | 29 | 1 |
| 1 Chronicles | Psalms | 26 | 33 |
| 2 Chronicles | Ezra | 2 | 4 |
| 2 Chronicles | Psalms | 2 | 20 |
| 2 Chronicles | Isaiah | 9 | 19 |
| 2 Chronicles | Jeremiah | 4 | 10 |
| Ezra | Nehemiah | 61 | 0 |
| Nehemiah | Psalms | 2 | 3 |
| Psalms | Proverbs | 1 | 190 |
| Isaiah | Micah | 3 | 23 |
| Isaiah | Habakkuk | 1 | 9 |
| Jeremiah | Ezekiel | 1 | 44 |
| Jeremiah | Obadiah | 5 | 0 |
| Jeremiah | Micah | 1 | 11 |
| Jeremiah | Zechariah | 1 | 17 |
| Ezekiel | Zechariah | 1 | 3 |

Total: 41 pairs of books, 974 passage counts.

### NT to NT: 200 pairs of books

| Book 1 | Book 2 | Passages | Cross-reference `n` |
|---|---|---|---|
| Matthew | Mark | 442 | 100 |
| Matthew | Luke | 470 | 224 |
| Matthew | John | 72 | 148 |
| Matthew | Acts | 9 | 61 |
| Matthew | Romans | 4 | 75 |
| Matthew | 1 Corinthians | 4 | 57 |
| Matthew | 2 Corinthians | 1 | 32 |
| Matthew | Galatians | 1 | 29 |
| Matthew | Ephesians | 3 | 39 |
| Matthew | 1 Timothy | 2 | 17 |
| Matthew | Hebrews | 1 | 65 |
| Matthew | James | 5 | 68 |
| Matthew | 1 Peter | 2 | 54 |
| Matthew | 2 Peter | 1 | 17 |
| Mark | Luke | 350 | 53 |
| Mark | John | 67 | 44 |
| Mark | Acts | 10 | 30 |
| Mark | Romans | 4 | 16 |
| Mark | 1 Corinthians | 4 | 13 |
| Mark | Galatians | 1 | 4 |
| Mark | Ephesians | 3 | 5 |
| Mark | Hebrews | 1 | 10 |
| Mark | James | 3 | 12 |
| Mark | 1 Peter | 1 | 5 |
| Mark | 2 Peter | 1 | 3 |
| Luke | John | 66 | 71 |
| Luke | Acts | 13 | 30 |
| Luke | Romans | 4 | 31 |
| Luke | 1 Corinthians | 2 | 20 |
| Luke | Galatians | 1 | 8 |
| Luke | Ephesians | 1 | 23 |
| Luke | 1 Timothy | 2 | 10 |
| Luke | Hebrews | 1 | 36 |
| Luke | James | 4 | 30 |
| Luke | 1 Peter | 2 | 25 |
| Luke | 2 Peter | 1 | 9 |
| Luke | Revelation | 1 | 21 |
| John | Acts | 2 | 51 |
| John | Romans | 2 | 100 |
| John | 1 Timothy | 1 | 12 |
| John | 1 Peter | 1 | 36 |
| John | 1 John | 1 | 166 |
| John | Revelation | 2 | 76 |
| Acts | Romans | 1 | 25 |
| Acts | 2 Corinthians | 1 | 11 |
| Acts | Hebrews | 3 | 22 |
| Acts | 1 Peter | 1 | 12 |
| Romans | 1 Corinthians | 5 | 74 |
| Romans | 2 Corinthians | 2 | 81 |
| Romans | Galatians | 10 | 106 |
| Romans | Ephesians | 3 | 91 |
| Romans | Philippians | 5 | 62 |
| Romans | Colossians | 3 | 47 |
| Romans | 1 Thessalonians | 4 | 22 |
| Romans | 2 Thessalonians | 3 | 11 |
| Romans | 1 Timothy | 2 | 9 |
| Romans | 2 Timothy | 4 | 27 |
| Romans | Titus | 1 | 16 |
| Romans | Philemon | 3 | 0 |
| Romans | Hebrews | 7 | 61 |
| Romans | James | 5 | 37 |
| Romans | 1 Peter | 5 | 77 |
| Romans | 2 Peter | 1 | 12 |
| Romans | 2 John | 1 | 1 |
| Romans | Revelation | 3 | 28 |
| 1 Corinthians | 2 Corinthians | 4 | 46 |
| 1 Corinthians | Galatians | 2 | 37 |
| 1 Corinthians | Ephesians | 3 | 43 |
| 1 Corinthians | Philippians | 2 | 37 |
| 1 Corinthians | Colossians | 3 | 31 |
| 1 Corinthians | 1 Thessalonians | 3 | 24 |
| 1 Corinthians | 2 Thessalonians | 3 | 9 |
| 1 Corinthians | 1 Timothy | 3 | 14 |
| 1 Corinthians | 2 Timothy | 2 | 23 |
| 1 Corinthians | Titus | 1 | 4 |
| 1 Corinthians | Philemon | 3 | 0 |
| 1 Corinthians | Hebrews | 2 | 36 |
| 1 Corinthians | 1 Peter | 1 | 37 |
| 1 Corinthians | 2 Peter | 1 | 9 |
| 1 Corinthians | 2 John | 1 | 2 |
| 1 Corinthians | Revelation | 1 | 24 |
| 2 Corinthians | Galatians | 1 | 29 |
| 2 Corinthians | Ephesians | 1 | 49 |
| 2 Corinthians | Philippians | 1 | 34 |
| 2 Corinthians | Colossians | 1 | 21 |
| 2 Corinthians | 1 Thessalonians | 2 | 7 |
| 2 Corinthians | 2 Thessalonians | 1 | 2 |
| 2 Corinthians | 1 Timothy | 1 | 6 |
| 2 Corinthians | 2 Timothy | 1 | 14 |
| 2 Corinthians | Titus | 1 | 7 |
| 2 Corinthians | Philemon | 1 | 0 |
| 2 Corinthians | Hebrews | 1 | 44 |
| 2 Corinthians | 1 Peter | 1 | 26 |
| 2 Corinthians | 2 Peter | 1 | 9 |
| 2 Corinthians | 2 John | 1 | 0 |
| 2 Corinthians | Revelation | 1 | 14 |
| Galatians | Ephesians | 2 | 30 |
| Galatians | Philippians | 3 | 13 |
| Galatians | Colossians | 1 | 17 |
| Galatians | 1 Thessalonians | 2 | 6 |
| Galatians | 2 Thessalonians | 2 | 2 |
| Galatians | 1 Timothy | 2 | 3 |
| Galatians | 2 Timothy | 2 | 6 |
| Galatians | Titus | 1 | 5 |
| Galatians | Philemon | 2 | 0 |
| Galatians | Hebrews | 3 | 20 |
| Galatians | James | 3 | 16 |
| Galatians | 1 Peter | 3 | 21 |
| Galatians | 2 Peter | 1 | 5 |
| Galatians | 2 John | 1 | 0 |
| Galatians | Revelation | 3 | 14 |
| Ephesians | Philippians | 2 | 39 |
| Ephesians | Colossians | 24 | 105 |
| Ephesians | 1 Thessalonians | 1 | 19 |
| Ephesians | 2 Thessalonians | 1 | 6 |
| Ephesians | 1 Timothy | 2 | 11 |
| Ephesians | 2 Timothy | 2 | 22 |
| Ephesians | Titus | 1 | 20 |
| Ephesians | Philemon | 1 | 0 |
| Ephesians | Hebrews | 2 | 27 |
| Ephesians | 1 Peter | 3 | 43 |
| Ephesians | 2 Peter | 1 | 8 |
| Ephesians | 2 John | 1 | 1 |
| Ephesians | Revelation | 2 | 13 |
| Philippians | Colossians | 2 | 22 |
| Philippians | 1 Thessalonians | 3 | 15 |
| Philippians | 2 Thessalonians | 3 | 6 |
| Philippians | 1 Timothy | 2 | 8 |
| Philippians | 2 Timothy | 3 | 9 |
| Philippians | Titus | 1 | 7 |
| Philippians | Philemon | 3 | 3 |
| Philippians | Hebrews | 1 | 29 |
| Philippians | 1 Peter | 2 | 32 |
| Philippians | 2 Peter | 1 | 10 |
| Philippians | 2 John | 1 | 0 |
| Philippians | Revelation | 4 | 10 |
| Colossians | 1 Thessalonians | 3 | 10 |
| Colossians | 2 Thessalonians | 3 | 0 |
| Colossians | 1 Timothy | 1 | 5 |
| Colossians | 2 Timothy | 3 | 5 |
| Colossians | Titus | 2 | 3 |
| Colossians | Philemon | 3 | 0 |
| Colossians | Hebrews | 1 | 27 |
| Colossians | 1 Peter | 2 | 29 |
| Colossians | 2 Peter | 1 | 8 |
| Colossians | 2 John | 1 | 1 |
| Colossians | Revelation | 1 | 7 |
| 1 Thessalonians | 2 Thessalonians | 3 | 2 |
| 1 Thessalonians | 1 Timothy | 1 | 4 |
| 1 Thessalonians | 2 Timothy | 3 | 8 |
| 1 Thessalonians | Titus | 2 | 1 |
| 1 Thessalonians | Philemon | 3 | 0 |
| 1 Thessalonians | 1 Peter | 1 | 20 |
| 1 Thessalonians | 2 Peter | 2 | 4 |
| 1 Thessalonians | 2 John | 1 | 0 |
| 1 Thessalonians | Revelation | 3 | 5 |
| 2 Thessalonians | 1 Timothy | 1 | 3 |
| 2 Thessalonians | 2 Timothy | 2 | 4 |
| 2 Thessalonians | Titus | 1 | 2 |
| 2 Thessalonians | Philemon | 4 | 0 |
| 2 Thessalonians | 1 Peter | 1 | 4 |
| 2 Thessalonians | 2 Peter | 1 | 1 |
| 2 Thessalonians | 2 John | 1 | 0 |
| 2 Thessalonians | Revelation | 2 | 1 |
| 1 Timothy | 2 Timothy | 2 | 19 |
| 1 Timothy | Titus | 1 | 8 |
| 1 Timothy | Philemon | 1 | 0 |
| 1 Timothy | Hebrews | 1 | 10 |
| 1 Timothy | 1 Peter | 2 | 5 |
| 1 Timothy | 2 Peter | 1 | 5 |
| 1 Timothy | 2 John | 1 | 0 |
| 1 Timothy | Revelation | 3 | 3 |
| 2 Timothy | Titus | 2 | 13 |
| 2 Timothy | Philemon | 2 | 0 |
| 2 Timothy | Hebrews | 1 | 17 |
| 2 Timothy | 1 Peter | 2 | 20 |
| 2 Timothy | 2 Peter | 1 | 12 |
| 2 Timothy | 2 John | 1 | 0 |
| 2 Timothy | Revelation | 2 | 10 |
| Titus | Philemon | 1 | 0 |
| Titus | 1 Peter | 1 | 17 |
| Titus | 2 Peter | 1 | 0 |
| Titus | 2 John | 1 | 0 |
| Titus | Revelation | 1 | 2 |
| Philemon | 1 Peter | 1 | 0 |
| Philemon | 2 Peter | 1 | 0 |
| Philemon | 2 John | 1 | 0 |
| Philemon | Revelation | 2 | 0 |
| Hebrews | 1 Peter | 2 | 48 |
| Hebrews | Revelation | 1 | 32 |
| James | 1 Peter | 3 | 32 |
| 1 Peter | 2 Peter | 1 | 8 |
| 1 Peter | 2 John | 1 | 0 |
| 1 Peter | Revelation | 2 | 19 |
| 2 Peter | 2 John | 1 | 1 |
| 2 Peter | Jude | 9 | 7 |
| 2 Peter | Revelation | 2 | 8 |
| 1 John | 2 John | 1 | 4 |
| 2 John | 3 John | 1 | 0 |
| 2 John | Revelation | 1 | 0 |

Total: 200 pairs of books, 1,904 passage counts.

### OT to NT: 110 pairs of books

| Book 1 | Book 2 | Passages | Quotation pair `n` |
|---|---|---|---|
| Genesis | Matthew | 2 | 2 |
| Genesis | Mark | 2 | 2 |
| Genesis | Acts | 3 | 6 |
| Genesis | Romans | 6 | 9 |
| Genesis | 1 Corinthians | 2 | 2 |
| Genesis | Galatians | 4 | 6 |
| Genesis | Ephesians | 1 | 1 |
| Genesis | Hebrews | 8 | 5 |
| Genesis | James | 1 | 1 |
| Exodus | Matthew | 7 | 12 |
| Exodus | Mark | 6 | 9 |
| Exodus | Luke | 6 | 8 |
| Exodus | John | 1 | new |
| Exodus | Acts | 9 | 16 |
| Exodus | Romans | 6 | 7 |
| Exodus | 1 Corinthians | 1 | 1 |
| Exodus | 2 Corinthians | 1 | 3 |
| Exodus | Ephesians | 1 | 2 |
| Exodus | Hebrews | 3 | 2 |
| Exodus | James | 2 | 2 |
| Exodus | 1 Peter | 1 | new |
| Leviticus | Matthew | 2 | 3 |
| Leviticus | Mark | 1 | 2 |
| Leviticus | Luke | 2 | 2 |
| Leviticus | Acts | 1 | new |
| Leviticus | Romans | 2 | 2 |
| Leviticus | Galatians | 2 | 2 |
| Leviticus | James | 1 | 1 |
| Leviticus | 1 Peter | 1 | 3 |
| Numbers | John | 1 | new |
| Numbers | 2 Timothy | 1 | new |
| Deuteronomy | Matthew | 13 | 19 |
| Deuteronomy | Mark | 10 | 8 |
| Deuteronomy | Luke | 10 | 12 |
| Deuteronomy | Acts | 3 | 5 |
| Deuteronomy | Romans | 9 | 11 |
| Deuteronomy | 1 Corinthians | 2 | 2 |
| Deuteronomy | 2 Corinthians | 1 | 1 |
| Deuteronomy | Galatians | 2 | 2 |
| Deuteronomy | Ephesians | 1 | 2 |
| Deuteronomy | 1 Timothy | 1 | 2 |
| Deuteronomy | Hebrews | 3 | 5 |
| Deuteronomy | James | 2 | 2 |
| 1 Samuel | Acts | 1 | 1 |
| 2 Samuel | 2 Corinthians | 1 | 1 |
| 2 Samuel | Hebrews | 1 | 1 |
| 1 Kings | Romans | 2 | 3 |
| Nehemiah | Acts | 1 | new |
| Job | Romans | 1 | 1 |
| Job | 1 Corinthians | 1 | 1 |
| Psalms | Matthew | 8 | 13 |
| Psalms | Mark | 5 | 6 |
| Psalms | Luke | 6 | 11 |
| Psalms | John | 6 | 9 |
| Psalms | Acts | 13 | 19 |
| Psalms | Romans | 15 | 22 |
| Psalms | 1 Corinthians | 3 | 4 |
| Psalms | 2 Corinthians | 2 | 2 |
| Psalms | Ephesians | 2 | 3 |
| Psalms | Hebrews | 18 | 38 |
| Psalms | 1 Peter | 4 | 7 |
| Proverbs | Romans | 1 | 4 |
| Proverbs | Hebrews | 2 | 3 |
| Proverbs | James | 1 | 1 |
| Proverbs | 1 Peter | 2 | 2 |
| Proverbs | 2 Peter | 1 | 1 |
| Isaiah | Matthew | 12 | 15 |
| Isaiah | Mark | 6 | 6 |
| Isaiah | Luke | 8 | 8 |
| Isaiah | John | 4 | 4 |
| Isaiah | Acts | 7 | 8 |
| Isaiah | Romans | 20 | 22 |
| Isaiah | 1 Corinthians | 6 | 4 |
| Isaiah | 2 Corinthians | 2 | 2 |
| Isaiah | Galatians | 1 | 1 |
| Isaiah | Philippians | 1 | 1 |
| Isaiah | Hebrews | 2 | 4 |
| Isaiah | James | 1 | new |
| Isaiah | 1 Peter | 6 | 8 |
| Jeremiah | Matthew | 1 | 3 |
| Jeremiah | 1 Corinthians | 1 | 1 |
| Jeremiah | 2 Corinthians | 1 | 4 |
| Jeremiah | Hebrews | 5 | 8 |
| Daniel | Matthew | 1 | 4 |
| Daniel | Mark | 1 | 4 |
| Daniel | Luke | 1 | 1 |
| Hosea | Matthew | 2 | 3 |
| Hosea | Luke | 1 | 1 |
| Hosea | Romans | 2 | 4 |
| Hosea | 1 Corinthians | 1 | 1 |
| Joel | Acts | 5 | 4 |
| Joel | Romans | 1 | 1 |
| Amos | Acts | 4 | 4 |
| Jonah | Matthew | 1 | 1 |
| Micah | Matthew | 2 | 3 |
| Micah | Luke | 1 | 1 |
| Habakkuk | Acts | 1 | 1 |
| Habakkuk | Romans | 1 | 1 |
| Habakkuk | Galatians | 1 | 1 |
| Habakkuk | Hebrews | 1 | 2 |
| Haggai | Hebrews | 1 | 1 |
| Zechariah | Matthew | 3 | 5 |
| Zechariah | Mark | 1 | 1 |
| Zechariah | John | 2 | 2 |
| Zechariah | Ephesians | 1 | new |
| Zechariah | Revelation | 1 | new |
| Malachi | Matthew | 1 | 1 |
| Malachi | Mark | 1 | 1 |
| Malachi | Luke | 1 | 2 |
| Malachi | Romans | 1 | 2 |

Total: 110 pairs of books, 365 passage counts.

## The data of the site, step 8

### The cross-reference lines

The pairs of the UBS database with a cross-reference line at each line step of section 24.7:

| Limit | OT to OT, with a line | OT to OT, with no line | NT to NT, with a line | NT to NT, with no line |
|---|---|---|---|---|
| 50 | 2 | 39 | 23 | 177 |
| 20 | 9 | 32 | 78 | 122 |
| 10 | 15 | 26 | 113 | 87 |
| 5 | 20 | 21 | 146 | 54 |
| 3 | 28 | 13 | 159 | 41 |
| 1 | 35 | 6 | 172 | 28 |

The chat gave 26 and 87 at the limit 10, and 6 and 28 at the limit 1. These are correct.

The pairs with no line at any limit, with the passages of the UBS database:

- OT to OT, 6 pairs: 1 Kings and 2 Chronicles 215, Ezra and Nehemiah 61, Leviticus and Numbers 5, Jeremiah and Obadiah 5, Leviticus and Ezekiel 1, 1 Kings and 2 Kings 1.
- NT to NT, 28 pairs: Romans and Philemon 3, 1 Corinthians and Philemon 3, 2 Corinthians and Philemon 1, 2 Corinthians and 2 John 1, Galatians and Philemon 2, Galatians and 2 John 1, Ephesians and Philemon 1, Philippians and 2 John 1, Colossians and 2 Thessalonians 3, Colossians and Philemon 3, 1 Thessalonians and Philemon 3, 1 Thessalonians and 2 John 1, 2 Thessalonians and Philemon 4, 2 Thessalonians and 2 John 1, 1 Timothy and Philemon 1, 1 Timothy and 2 John 1, 2 Timothy and Philemon 2, 2 Timothy and 2 John 1, Titus and Philemon 1, Titus and 2 Peter 1, Titus and 2 John 1, Philemon and 1 Peter 1, Philemon and 2 Peter 1, Philemon and 2 John 1, Philemon and Revelation 2, 1 Peter and 2 John 1, 2 John and 3 John 1, 2 John and Revelation 1.

27 of the 28 NT pairs are in one passage: the passage of 17 verses, with one greeting verse of each of 17 NT books.

### The quotation pairs

`public/data/quotation-pairs.json` has 129 pairs of books. The UBS database has 110 OT to NT pairs.

- 101 of the 110 are quotation pairs of the site.
- 9 are new. The Bible Quotation Database has 7 of them as echo links only. 2 of them are in no link of the Bible Quotation Database in `public/data/links/`.

| NT book | OT book | UBS passages | Links of the Bible Quotation Database |
|---|---|---|---|
| John | Exodus | 1 | 2 echo links |
| 1 Peter | Exodus | 1 | 2 echo links |
| Acts | Leviticus | 1 | None |
| John | Numbers | 1 | 1 echo link |
| 2 Timothy | Numbers | 1 | 1 echo link |
| Acts | Nehemiah | 1 | None |
| James | Isaiah | 1 | 4 echo links |
| Ephesians | Zechariah | 1 | 1 echo link |
| Revelation | Zechariah | 1 | 1 echo link |

- 28 quotation pairs of the site are not in the UBS database. The number is `n` of `quotation-pairs.json`:

| NT book | OT book | `n` |
|---|---|---|
| Matthew | 2 Samuel | 1 |
| Mark | Numbers | 1 |
| Mark | 1 Kings | 1 |
| Mark | Jeremiah | 2 |
| Mark | Ezekiel | 1 |
| Mark | Joel | 1 |
| Luke | Genesis | 1 |
| Luke | 1 Samuel | 1 |
| Luke | Jeremiah | 1 |
| Romans | 2 Samuel | 1 |
| Romans | Nahum | 1 |
| 2 Corinthians | Leviticus | 1 |
| 2 Corinthians | Ezekiel | 1 |
| 2 Corinthians | Zechariah | 1 |
| Ephesians | Isaiah | 1 |
| 2 Thessalonians | Isaiah | 1 |
| 2 Thessalonians | Daniel | 1 |
| 2 Timothy | Psalms | 1 |
| Titus | Deuteronomy | 1 |
| Hebrews | Numbers | 2 |
| 2 Peter | Psalms | 1 |
| 2 Peter | Isaiah | 1 |
| Jude | Zechariah | 1 |
| Revelation | Exodus | 1 |
| Revelation | Psalms | 2 |
| Revelation | Isaiah | 5 |
| Revelation | Daniel | 3 |
| Revelation | Hosea | 1 |

### The T'OMIM book pairs

All 4 T'OMIM book pairs of Task 58 are in the UBS database.

| Book pair | UBS passages | T'OMIM verse pairs, from Task 58 |
|---|---|---|
| 1 Samuel and 1 Chronicles | 12 | 12 |
| 2 Samuel and 1 Chronicles | 162 | 165 |
| 1 Kings and 2 Chronicles | 215 | 235 |
| 2 Kings and 2 Chronicles | 128 | 142 |

The UBS database also has 1 Kings and 1 Chronicles, with 1 passage. The two counts have different units: a UBS passage can have a range of verses, and a T'OMIM row is one pair of verses.

### The verse pairs against the links

The rule:

- A passage with k verse elements gives k times k minus 1, divided by 2, verse pairs.
- For each verse element, I used the first verse of its range or its list. The task asks for this.
- I used the verse numbers of the file as they are. Read first, item 2, says why some OT verse pairs cannot match.
- A verse pair that is in two passages counts once. The file gives 5,497 verse pairs, and 5,272 are different.
- A verse pair matches a link if one end of the link has one verse and the other end has the other verse. An end with a second verse is a range, and it has each verse of the range. This is the rule of Task 58.
- The OpenBible.info links are those of `readOpenBible` in `scripts/links-common.mjs`. The links of the Berean files are those with the source "Berean Standard Bible" in `public/data/links/`.

| Verse pairs | Count | An OpenBible.info link of 20 votes or more | A link of the Berean files | One of the two | An OpenBible.info link of 1 vote or more |
|---|---|---|---|---|---|
| OT to OT, two books | 1,156 | 32 | 104 | 131 | 765 |
| NT to NT, two books | 2,069 | 287 | 251 | 495 | 1,664 |
| OT to NT | 421 | 246 | 2 | 248 | 351 |
| One book | 1,626 | 80 | 19 | 98 | 537 |
| All | 5,272 | 645 | 376 | 972 | 3,317 |

## What kind of relation it is, step 9

- The 249 passages with OT and NT: 244 have a pair of books that is a quotation pair of the site. 5 do not.
- The 760 NT to NT passages:
  - 543 have only verses of Matthew, Mark, and Luke. 8 of these have verses of one of the three books only.
  - 81 have verses of John and of one or more of the other three Gospels, and no other book.
  - 136 have a verse of a book that is not a Gospel. The largest groups: Acts with Acts 32, Ephesians with Colossians 22, Revelation with Revelation 12, 2 Peter with Jude 9.
  - Five examples of the 136:
    1. `LUK 24:49 | ACT 1:4`
    2. `ACT 13:33 | HEB 1:5 | HEB 5:5`
    3. `ROM 12:19 | HEB 10:30`
    4. `EPH 2:15-16 | COL 2:14`
    5. `MAT 10:10 | LUK 10:7 | 1TI 5:18`. Section 24.2 names 1 Timothy 5:18 and Luke 10:7 as a known case with no source. This passage has it.
- The 1,184 OT to OT passages:
  - 518 have a verse of 1 or 2 Samuel or 1 or 2 Kings, and a verse of 1 or 2 Chronicles. 507 of them have no other book.
  - 666 are of another kind. 260 of these have verses of one book only. The largest groups: Exodus with Exodus 119, 2 Kings with Isaiah 61, Ezra with Nehemiah 61, 2 Samuel with Psalms 50, Genesis with 1 Chronicles 48, Psalms with Psalms 38, Exodus with Deuteronomy 33.
  - Five examples of the other kind:
    1. `EXO 20:17 | DEU 5:21`
    2. `EXO 28:5-6 | EXO 39:2-3`
    3. `2KI 20:13 | ISA 39:2`
    4. `EZR 2:8 | NEH 7:13`
    5. `PSA 60:12 | PSA 108:12`

Can a line from this data be called a quotation line? By the present rules, no. Section 4.5 takes quotation links only from the Bible Quotation Database, and only with the fit "quote". The fit rule reads the words of the BSB. The UBS database is not one of the three approved sources. It has no fit label, and its match codes compare Hebrew, Greek, and Septuagint words, not BSB words. A quotation line of section 24.3 has a direction: its color goes from the book that quotes to the book that it quotes. The file gives no direction. Of the 1,944 passages of one testament, 518 are Samuel or Kings with Chronicles, and 543 have only verses of Matthew, Mark, and Luke. I did not sort the other passages by kind. A rule of Arthur could change this. This report does not propose one.

## The choices, step 10

### Choice 1. Nothing from the UBS database

OT to OT and NT to NT stay as cross-reference lines of OpenBible.info only.

- What it needs: nothing.
- Cost: no work.
- What stays: 1 Kings and 2 Chronicles, and Ezra and Nehemiah, have no line at any limit. They have 215 and 61 UBS passages.
- The first sentence of the page: no change.
- The foot line: no change.

### Choice 2. The UBS database as a second source of the cross-reference lines

The UBS book pairs join the gray dashed lines, in the layer of the switch "Cross-references".

What it needs:

1. Arthur approves the UBS database as a source, and a section in `docs/DATA-SOURCES.md` records the licence.
2. A data file under CC BY-SA 4.0, or Arthur's decision that a count file is not an adaptation. Step 2 says that this is not clear.
3. The credit text, on the Sources page: the credit line of the README, CC BY-SA 4.0 with a link, a link to the folder, and a statement that the site counts passages for each pair of books.
4. A change of rule 3 of section 24.3: the source of a cross-reference line is OpenBible.info only.
5. A rule for a pair that has a line from both sources. `n` of OpenBible.info counts links of 20 votes or more. The UBS database counts passages. A sum mixes two units, so the counts of the line steps of section 24.7 lose their meaning.
6. New numbers for section 24.5 and section 24.7, and for the tests in `src/reference/crossrefs.test.ts`.

- Cost: two decisions, one on the source and one on the rule for `n`, then a task like Task 59.
- The first sentence of the page: no change. "A cross-reference is not a quotation." stays true.
- The foot line: the sentence on the gray lines also names the UBS database.

### Choice 3. A new kind of line, "parallel passages", with its own color and its own switch

What it needs:

1. The source approval and the `docs/DATA-SOURCES.md` section of choice 2.
2. The licence decision of choice 2, item 2.
3. The credit text of choice 2, item 3.
4. A color with a light value and a dark value. Section 18.11 of `docs/DESIGN.md` is the only source of a dark value, so this needs a decision of Arthur or of the designer.
5. A switch "Parallel passages", in the shape of the other switches, and a rule for a pair that also has a quotation line or a cross-reference line.
6. A rule for the OT to NT pairs. 101 of the 110 already have a quotation line. The simplest rule: OT to OT and NT to NT only, 241 pairs.
7. A rule for a limit. 241 lines at the limit 1 is less than the 1,014 gray lines at the limit 1 of section 24.7. Arthur decides if a limit is necessary.
8. A third group in the list of a selected book, after "Cross-references".
9. A new section of `docs/DESIGN.md`, and a task like Tasks 59 and 60.

- Cost: the most work of the four choices: one source decision, one licence decision, one color, three rules, and a task.
- The first sentence of the page: a new sentence after the sentence on cross-references, for example "Switch on Parallel passages to see where two books tell the same account or give the same words." This is a value of the chat.
- The foot line: one more sentence when the switch is on, with the name of the UBS database and the licence.

### Choice 4. The OT to NT pairs as a check of the quotation lines only

The page shows nothing new. The UBS database is a check, as the wiki of section 23.5 is a check.

- What it finds: the 9 new pairs and the 28 missing pairs of step 8. 7 of the 9 new pairs are echo links of the Bible Quotation Database. The fit rule made them echo links, so section 4.5 gives no quotation line for them. 2 pairs, Acts with Leviticus and Acts with Nehemiah, are in no link of the site.
- What it changes: nothing. Section 4.5 permits no link that a source does not give.
- Cost: none more. This report did the check.
- The first sentence of the page: no change.
- The foot line: no change.

### Recommendation

I recommend choice 3, after Arthur approves the source. Arthur asked for OT to OT and NT to NT. Of the sources that Task 58 and this task read, the UBS database is the only one that gives both, with 241 book pairs. It shows the largest parallel accounts, 1 Kings with 2 Chronicles and Ezra with Nehemiah, that have no cross-reference line at any limit. Its relation is a third kind, not a quotation and not a cross-reference. A line of its own keeps "A cross-reference is not a quotation." true, and it does not change the counts of the line steps. The cost is high: a color, a switch, a licence decision, and a task. If Arthur does not want a file under CC BY-SA 4.0 in the repository, choice 1 is the choice to take.

## Other sources, step 11

### Sefaria

I read `LICENSE.md` and `README.md` of `Sefaria/Sefaria-Export` in the browser pane on 2026-12-08. The repository has no folder `links/` now. Its README says that the data moved to a public Google Cloud Storage bucket, with the links in 13 files `links/links0.csv` to `links/links12.csv`. The old history is in `Sefaria/Sefaria-Export-Archive`. With `gh api`, I listed the folder `links/` at three old commits of the archive: `3f10136`, `9654ed0`, and `5dce97d`. No commit has a README in that folder. So I could not read the README that the task names. I read the first 100 lines of `links/links0.csv` from the bucket at 2026-12-08 18:15 UTC. The HTTP header gives 34,979,566 bytes for the whole file and the date 2026-12-01 as its last change. The SHA-256 of the 100 lines is `08fb514f3ffb47dd25dc8ef0c97149f8f9853e2024f5924bc254cbb071ca6f80`. The columns are: two citations, a connection type, two text titles, and two categories. The header spells the type column "Conection Type". The 100 lines are the header and 99 link rows. 95 rows have the type "quotation", and 4 have no type. Each of the 99 rows links an entry of "A Dictionary of the Talmud" to a text of a different work. 17 of these texts have the category Tanakh. A dictionary entry is not a Tanakh text, so the rows have no link of a Tanakh text to a Tanakh text. From 100 lines, I cannot say which types exist in the whole set. `LICENSE.md` says that the repository has no single licence: each text has its own licence, in the field `license` of its JSON file. It names Public Domain, CC0, CC-BY, CC-BY-SA, and CC-BY-NC as the usual values. It says nothing about the links. I found no licence for the links.

### ETCBC `parallels`

I read the page of `https://github.com/ETCBC/parallels` in the browser pane, and its files `LICENSE`, `yaml/generic.yaml`, and `yaml/parallels.yaml` with `gh api`, on 2026-12-08. The repository has the MIT licence, of 2019, by Dirk Roorda. The data has no licence of its own in the files that I read. Its metadata names the BHSA as the core data. Task 58 found CC BY-NC 4.0 for the BHSA. The data is in the Text-Fabric format: three edge features, `crossref`, `crossrefSET`, and `crossrefLCS`, in the folders `2016`, `2017`, `2021`, `3`, `4`, `4b`, and `c` of `tf/`. Each line of a feature joins node numbers of the BHSA, with a number. The first lines of `tf/2021/crossref.tf` have links in both directions. The project is about the Hebrew Bible, so it has no NT. A reference needs the BHSA to turn a node number into a verse. I did not do this, so I cannot say if it covers all 39 OT books.

I add no source. `docs/DATA-SOURCES.md` does not change.

## The downloads

I made a new, empty folder outside the repository: `C:\Users\alang\AppData\Local\Temp\claude\s\613861825684\scratchpad\ubs-pp\`. I downloaded the three files from the raw URLs of GitHub at the commit `b5ec693`, with `curl`, on 2026-12-08. The git blob SHA of each file is the same as the SHA that the GitHub API gives for the folder.

| File | Time, UTC | Bytes | SHA-256 |
|---|---|---|---|
| `ParallelPassages.xml` | 18:11:42 | 336,250 | `d43e7554556c1a1c5e2464e6b5ad8a4ab9118ada11060bf6b200abf3d0d0a394` |
| `README.md` | 18:11:43 | 3,182 | `c7a50b1c25b34ddf1abdc5f587b556f4faf17f6569b9973862d8bc661d9c6210` |
| `LICENSE.md` | 18:11:44 | 20,131 | `7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297` |

The size of `ParallelPassages.xml` is the 336,250 bytes that the chat saw.

The 100 lines of Sefaria are in a different new folder: `C:\Users\alang\AppData\Local\Temp\claude\s\613861825684\scratchpad\sefaria-links\`.

The count script is `C:\Users\alang\AppData\Local\Temp\claude\s\613861825684\scratchpad\scripts61\ubs.mjs`, outside the repository. It reads the file, `public/data/books.json`, `public/data/crossref-pairs.json`, `public/data/quotation-pairs.json`, `public/data/links/`, `sources/bsb/bsb.txt`, and the OpenBible.info file through `readOpenBible`. It writes nothing in the repository.

## The checks of the repository, step 13

- The reviewer agent reported FAIL with five problems in the text, and no problem in the numbers. I corrected the five problems. The reviewer reran the count script and checked the 351 rows of the tables of step 7.
- `npm run lint` exits with 0. `npm run build` passes. `npm test` passes: 354 tests in 32 files.
- `git status` shows no change in `public/`, `src/`, or `docs/CONTENT-SOURCES.md`.

## Differences from the task

- Step 11 asks for the README of the folder `links/` of Sefaria. No such README exists now or in the three old commits that I listed. I read the README of the repository.
- Step 11 asks for the first 100 lines of one links file. The repository has no links file now. I read the 100 lines from the bucket that the README names.

## Not checked

1. I did not clone the repository `ubs-open-license`, so I did not measure its size.
2. I did not compare `LICENSE.md` of the folder word for word with the legal code on the site of Creative Commons.
3. I did not read the terms of the BHS, the UBS Greek New Testament, or the Septuagint.
4. I did not check the OT verse numbers of the file against a table of verse numbers. I did not correct a verse number, so some OT verse pairs in step 8 cannot match.
5. I did not count the words of the texts against the digit strings.
6. I did not compare the verse pairs with the links with a wider rule than the first verse of each range.
7. I did not read the whole `links0.csv` of Sefaria or a different links file. So I do not know which link types exist, or if a Tanakh to Tanakh link has the type "quotation".
8. I did not open the files `CLAUDE.md` of the two Sefaria repositories.
9. I did not read the field `license` of a Sefaria text file.
10. I did not turn the node numbers of ETCBC `parallels` into verses, so I did not check which books it covers.
11. I did not look at the Parallel Passages tool of Paratext.
12. I did not sort the 666 OT passages of another kind, or the 136 NT passages with a book that is not a Gospel, by kind beyond the largest groups of step 9.
13. I did not run `npm run test:e2e`. The task says that the full browser run is not necessary.

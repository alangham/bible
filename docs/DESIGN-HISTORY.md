# Bible site: agreed design

WARNING: This file is a record. It is not the design. It is the design file as it was until 2026-12-12. `docs/DESIGN.md` is the design. Do not read this file to do a task.

Agreed with Arthur on 2026-11-13. Mockups D1, D2, and D3 are in the Claude design canvas "Bible App: landing page options". Arthur accepted them as "fine for now". Expect small changes later.

WARNING: Section 7 is a redesign that Arthur decided on 2026-11-14. Section 7 replaces sections 1, 3, and 4.1 to 4.4 for the first page and the reading page. Tasks 11 to 18 in `docs/TASKS.md` build section 7. Claude Code builds a part of section 7 only when its task says so. Where section 7 and an older section differ, section 7 is correct.

WARNING: Section 9 is the top bar that Arthur decided on 2026-11-15. It changes the bottom line of the wall in section 7.4, the top bar in section 7.5, and the translation switch in section 8.5. Task 22 in `docs/TASKS.md` builds section 9. Where section 9 and an older section differ, section 9 is correct.

Section 10 is the text size that Arthur decided on 2026-11-16. Task 24 in `docs/TASKS.md` builds it. It adds one control to the top bar and one row to the menu panel of section 9.

Section 11 is the red letters that Arthur decided on 2026-11-16. Tasks 26 and 27 in `docs/TASKS.md` build it. It changes the word on the control of section 10.4 to "Text", and it adds one sentence to the rule of section 8.1.

Section 12 is the name "Bible Wall" and the icon that Arthur decided on 2026-11-16. Task 28 in `docs/TASKS.md` builds it.

## 1. Goal

The reader feels that they are inside the Bible. The reference is "The Long Light" template from scrolltide.co: a real 3D book on a sunlit linen table, pages that curl when you drag them, and a layered paper-cut scene on each spread. Use the idea. Do not copy the template's code, text, or art.

The site keeps the nine categories from a wall image that Arthur likes. The categories make the Bible easier to understand for a new reader.

## 2. The nine categories

"History" occurs two times: one group in the Old Testament and Acts in the New Testament. This gives ten groups in nine categories.

| Group | Books | Cloth color | Text color on cloth |
|---|---|---|---|
| Law | Genesis to Deuteronomy | `#A3214F` | `#F7ECD3` |
| History | Joshua to Esther | `#7E1F26` | `#F7ECD3` |
| Poetry & Wisdom | Job to Song of Solomon | `#A44A22` | `#F7ECD3` |
| Major Prophets | Isaiah to Daniel | `#C89A2B` | `#2A1E0A` |
| Minor Prophets | Hosea to Malachi | `#566829` | `#F7ECD3` |
| Gospels | Matthew to John | `#FBF6EA` | `#2A1E0A` |
| History (Acts) | Acts | `#5C6063` | `#F7ECD3` |
| Letters of Paul | Romans to Philemon | `#1F3350` | `#F7ECD3` |
| General Letters | Hebrews to Jude | `#4B2E63` | `#F7ECD3` |
| Prophecy | Revelation | `#8A5579` | `#F7ECD3` |

Hebrews is in General Letters, as on the wall image.

## 3. Shared look

- Table surface: linen. Base `#E7DCC6`, light `#F6EEDD` from the top left, shade `#D8C9AD` at the bottom right. Sunlight comes from the top left. Shadows fall to the bottom right.
- Ink: `#2A1E12`. Secondary ink: `#4A3B2A`. Rule lines: `#B9A888`. Gold on covers: `#F3DDA0`.
- Fonts: Cormorant Garamond for titles and spines. Newsreader for body text. Load them from Google Fonts or bundle them.
- Text contrast: minimum 4.5 to 1. Minimum 3 to 1 for text of 24 px or larger.
- Controls: minimum 44 px touch size. Real `button` and `a` elements. Keyboard access for each action.
- Exception to the 44 px size: the spines on the table page in the wide layout. Arthur decided this on 2026-11-13. See section 4.1.
- Motion: obey `prefers-reduced-motion`. With reduced motion, replace each 3D move with a cross-fade.

## 4. Pages

### 4.1 Table (landing page, mockup D1)

- Title "Books of the Bible".
- Five stacks. The stack sizes are 13, 14, 12, 14, 13 books in Bible order. This is the column layout of the wall image.
  - Stack 1: Genesis to 1 Chronicles.
  - Stack 2: 2 Chronicles to Daniel.
  - Stack 3: Hosea to Malachi.
  - Stack 4: Matthew to 2 Thessalonians.
  - Stack 5: 1 Timothy to Revelation.
- Each spine shows the book name in capitals in its category colors.
- Spine thickness follows the number of chapters. Mockup rule: `26 + 3.2 * sqrt(chapters)` px, with 40 px at least. The minimum comes from POLISH.md items 3 and 13, which Arthur approved on 2026-11-14: each spine is 24 px or more on screen at 1440 by 900 px.
- Each spine has a small sideways offset so that the stack looks real.
- A legend below the stacks lists the ten groups. Select a group to light its spines and dim the others. Select it again to clear.
- Select a spine: the book slides out of the stack and lands on the table as the cover page.
- Two layouts, selected by screen width. The limit is 900 px. Arthur moved it from 768 px on 2026-11-14, because the spine names were hard to read between 768 and 900 px.
  - Wide layout, 900 px or more: five stacks in one view, as in mockup D1. The spines can be thinner than 44 px, but each spine is 24 px or more on screen at 1440 by 900 px. This is the one permitted exception to the 44 px size.
  - Narrow layout, below 900 px: one stack at a time with spines of 44 px or more. Move between stacks by swipe. Task 9 builds this layout.
  - In the narrow layout, the table page has flat spines and no 3D scene. A legend group moves the view to the first stack that has a book of that group.
- One function in the code decides which layout applies. No other code tests the screen width. Reason: design fixes will follow, and the rule can change, for example to a test of the input type. A wide touch screen gets the wide layout with thin spines for now. This is a known limit.

### 4.2 Cover (book page, mockup D2)

- The closed book lies on the table at an angle. Cloth in the category color, gold frame, book name, group name, number of chapters.
- Button "Open the book". The book opens to chapter 1.
- Below the book: three short facts.
  - Author.
  - Written: when and where.
  - What it is: one or two sentences of context.
- A chapter list. Select a chapter to open the book at that spread.
- Authorship rule, two layers. Arthur decided this on 2026-11-13.
  - Layer 1, on the cover: the Author fact and the Written fact give the traditional view only. Where tradition names no author, say so. The cover does not state the view of critical scholars.
  - Layer 2, the detail: a book that has a dispute shows a small "Scholars differ" control next to the fact. The control is always visible on that book. It opens a short detail with two parts: what critical scholars say, and what conservative scholars answer.
  - A book with no dispute has no control.
  - The detail hides nothing and adds nothing: each part needs a source.
  - The conservative part gives the view of the ESV Global Study Bible on that fact, with the reason from that page if the page gives one. For most books this is the traditional view. Where it differs from the older tradition, as for the date of Joshua, the part gives the view of the page and does not call it the tradition. Where the page gives no view on that fact, or gives two views and chooses neither, the detail has the critical part only.
  - Reason: with one layer, about 50 of the 66 covers showed a doubt about the author before chapter 1, and the conservative answer was not shown.

### 4.3 Spread (chapter page, mockup D3)

- The book is open on the table. Two pages.
- A scene covers the two pages. The text is on the right page for a short chapter. For a long chapter, the text scrolls on the right page, and the scene moves in parallax.
- Above the text: book name, chapter number, number of chapters.
- The chapter text keeps the section headings, the paragraphs, and the poetry lines of the source. It keeps the verse numbers.
- Footnotes in version 1: only the notes about manuscripts. These are the notes on Mark 16:8 and John 7:52, and the notes for the 16 verses that are not in the main text. A verse that is not in the main text shows its number and its note. The other footnotes are not in version 1.
- The chapter text must be readable on the scene at each time of day: a contrast of 4.5 to 1 or more. Use dark text on a light scene and light text on a dark scene.
- Drag a page corner, or use the arrow keys, to turn to the next or previous chapter. The page must curl.
- "Close the book" goes back to the cover.

### 4.4 Scenes

Arthur approved the nine subjects and these rules on 2026-11-14.

- Nine base scenes, one for each category. Each scene has four flat paper-cut layers that move in parallax.

| # | Category | Subject | Layers, from back to front |
|---|---|---|---|
| 1 | Law | A camp of tents in the wilderness below a mountain | sky; mountain; tents; rocks and scrub |
| 2 | History, with Acts | A walled city with a gate, and fields of grain | sky; hills; walled city with gate; fields |
| 3 | Poetry & Wisdom | A stream through grazing hills, with a tree by the water | sky; hills with a flock; tree; stream |
| 4 | Major Prophets | A watchtower on a hill above a great river | sky; river plain; watchtower; river bank |
| 5 | Minor Prophets | Farm country of vines and fig trees, with a threshing floor | sky; terraced hills; vines and figs; threshing floor |
| 6 | Gospels | A lake shore with fishing boats | sky; far hills; lake with boats; shore with nets |
| 7 | Letters of Paul | A Roman town where a church meets in a home | sky; tile roofs; houses with columns and an arch; street |
| 8 | General Letters | Travellers on a road through grassy hills, with wild flowers | sky with morning star; hills; road; flowers |
| 9 | Prophecy | Clouds with heaven opening in light, above an island coast | light; high clouds; clouds with a rainbow; island rocks |

- Scene 7 must look Roman, not Judean: columns, an arch, tile roofs. It must not look like the walled city of scene 2.
- Scenes 3, 5, and 8 all have hills. Give each a different main shape in front: the tree and stream, the vines and threshing floor, the road.
- The time of day follows the position of the chapter in its book. The first chapter is dawn. The middle of the book is day. The last chapters are dusk, and the last chapter is night. The change from chapter to chapter is gradual. A book with one chapter is day. Reason: in the reference, each spread is a later hour of one day, so the reader feels the day pass through the book.
- Stars show only at night and at dawn.
- The colors of a scene are near the cloth color of its group. Exception: the water of the Gospels scene is blue at each time of day. POLISH.md item 7, approved by Arthur on 2026-11-14.
- A fixed number from the book and the chapter sets small shifts of each layer. The same chapter always gives the same scene.
- No person that a reader can identify. Small plain figures are permitted, for example the travellers in scene 8 and the flock in scene 3.
- No scene is specific to the content of a chapter in version 1. Three books do not fit their scene: Obadiah, Jonah, and Jude. This is accepted for version 1.

### 4.5 Links, travel, and trail

- A passage with a link has a visible mark in the text.
- Links come only from the three approved sources. No person and no agent adds a link by hand. If the sources have no link between two passages, the site has no link between them. Arthur decided this on 2026-11-14.

| Source | Gives | Type of link |
|---|---|---|
| Bible Quotation Database, public domain | Places where one passage quotes a different passage, or comes close to it | Quotation link if the fit is "quote". Echo link if the fit is "close" or "weak". See the fit rule below. |
| OpenBible.info cross-references, CC BY 4.0 | Passages that share a theme, an event, a person, or wording | Echo link |
| Cross-reference lines in the Berean Standard Bible files, public domain | Passages that the publisher lists under a section heading | Echo link, on the section heading |

- The fit rule. Arthur decided this on 2026-11-14. Each link from the Bible Quotation Database has a fit label.
  - Fit "quote": the later passage repeats the words of the earlier passage in the Berean Standard Bible, or names it clearly. The link is a quotation link: strong mark, with a reason line.
  - Fit "close" or "weak": the two passages share a short phrase, one word, a theme, or the same statement in other words. The link is an echo link: light mark, no reason line.
  - No link is removed. Only the type changes. Reason: the strong mark tells the reader "this passage quotes that passage". The reader must be able to see the quotation in the text.
- If two sources give the same pair of passages, the link is one link. A quotation link takes priority over an echo link. If an echo link overlaps a quotation link at its two ends, the site shows only the quotation link.
- Details of the limit and the lists, as built and approved on 2026-11-14:
  - "1 marked verse for each 5 verses" rounds up.
  - The limit counts only OpenBible.info links. Quotation links and links from the Berean files do not count.
  - An OpenBible.info row and its reverse count as one link.
  - An OpenBible.info row where a verse links to a passage that starts at the same verse is not used.
  - A cross-reference line that names whole books links to the start of the first book.
  - In the read-with list, on a tie, the chapter with more links comes first, then Bible order. A link counts in the chapter of its first verse.
  - When an OpenBible.info row and its reverse merge into one link, the link has the higher of the two vote counts.
  - The fit rule reads only the main text of the Berean Standard Bible. It does not read the footnotes. So the links that end at Mark 9:44 and Mark 15:28 are echo links.
  - An echo link from the Bible Quotation Database stays on the site also when it shares no words with its linked verse. No link is removed.
  - Where the fit rule cannot decide a link, the link keeps the fit label that it has.
- A link shows at its two ends. Example: Hebrews 9:20 shows the link to Exodus 24:8, and Exodus 24:8 shows the link to Hebrews 9:20.
- The OpenBible.info set is very large: 301,574 links. The site shows only its strongest links as marks in the text, so that the text is not full of marks. Arthur approved this limit on 2026-11-14:
  - a link needs 20 votes or more;
  - a chapter has 1 marked verse for each 5 verses, and 2 as a minimum;
  - a verse has 2 links as a maximum;
  - the strongest links come first.
- A link with zero votes or fewer is not used for a mark or for the read-with list.
- The read-with list. Arthur approved it on 2026-11-14.
  - What it is: a short list at the top of each chapter, with the heading "Read with". It names the chapters in other books that share the most cross-references with this chapter. Each entry is a control for travel to that chapter.
  - How it is made: by arithmetic from the OpenBible.info set. For this chapter and each chapter in a different book, add the votes of all links between the two chapters. Use only links with 1 vote or more. Take the 5 chapters with the highest sums. A chapter needs 3 links or more to be in the list. No person and no agent chooses an entry.
  - A small line under the list names OpenBible.info as the source of the list.
  - Reason: the votes measure one verse against one verse. The data has 47 links between Hebrews 9 and Leviticus 16 or Numbers 19, each with 2 to 21 votes. The limit for marks removes all of them. The tie is between the chapters, and the read-with list shows it.
  - A chapter with no entry has no list.
- Quotation links have a strong mark. Echo links have a light mark. The reader can switch echo links off.
- Select a mark: a pop-up shows the reference and the text of the linked passage.
- The pop-up for a quotation link also shows a reason line: one line that says why the linked passage matters here. The pop-up for an echo link has no reason line in version 1. Reason: the reason line is interpretation, and each reason line must be checked.
- The pop-up has two actions: "Go there" and "Stay here".
- "Go there" is travel. The current book closes, the linked book comes onto the table, and it opens at the linked passage. The move must show that the reader crossed the Bible.
- The trail is always on screen after the first travel. Each stop is a control. Select a stop to go back to it in one step.
- Reason: existing apps show only the reference. A new reader does not know the linked passage, so the reference means little. Example: Hebrews 9 is hard to read without Leviticus 16, Exodus 24, and Numbers 19.
- Known result of the sources rule: the quotation data links Hebrews 9 to Exodus 24:8 and Isaiah 53:12. A link from Hebrews 9 to Leviticus 16 or Numbers 19 can be an echo link only, and only if the cross-reference data has it.

### 4.6 Timeline

Arthur decided the two bands on 2026-11-14.

- The timeline is one page on the linen table. It shows when each book was written, by the traditional view.
- Two bands, one above the other. Each band has its own time scale and its own axis with years.
  - Band 1: the 39 books of the Old Testament.
  - Band 2: the 27 books of the New Testament.
  - Reason: by the traditional dates, the Old Testament books cover about 1,000 years and the New Testament books cover about 50 years. On one scale, the New Testament is one thin line.
- Between the bands, a short line says how many years are between the two bands. Count from the end of the last range in band 1 to the start of the first range in band 2. Name no book in the line. The words are: "About N years or more with no books". Arthur approved these words on 2026-11-15, for the break of section 7.8. They replace the words of the first build. Compute N from the dates. Do not write it by hand.
- Each book is a spine in its category colors, as on the table page. It stands at its date of writing.
- The date of a book comes from the Written fact of its cover in `public/data/intros.json`. The timeline uses the traditional view only. It needs no new research.
  - A fact that gives one year: the spine stands at that year.
  - A fact that gives a range or a century: the spine stands at the middle, and a thin bar under it shows the range.
  - A fact that gives no date: the book goes in a group named "Date not known" at the end of its band.
  - Rules for the words of a fact, as built and accepted on 2026-11-14: "early" and "late" are the halves of a century or a decade. "Mid" is the middle part. A decade is a range of 10 years. Two parts of the words make one range. "Soon after" a dated event gives the year of that event.
  - Where the words give a year and a century, the year leads. Example: Obadiah stands at 586 BC, as Lamentations does.
  - A limit in the words limits the range. "Before" a dated event cuts the end of the range at that year. Example: 2 Kings ends at 538 BC. Arthur decided this on 2026-11-14.
  - A book is not written before the last event that its Written fact names. The range starts at the year of that event. Example: Daniel starts at 536 BC. Arthur decided this on 2026-11-14.
  - Where a fact gives one date and says that a second date is "also possible", the first date leads. Example: Mark.
  - The time of a person is not a period, unless `public/data/periods.json` has an entry for it. Arthur decided on 2026-11-14 that the table gets no entry for the time of Moses, of Joshua, or of Solomon. So Genesis to Joshua, Psalms, and Ecclesiastes stay in "Date not known". Reason: the date of Moses is disputed, and the site does not choose years for it.
- Books with the same date stack, so that no spine covers a different spine.
- A book whose Written fact has a "Scholars differ" detail shows a small sign. The sign has a text label for screen readers. The detail itself stays on the cover.
- Arcs join two books that have one quotation link or more between them. Echo links give no arc. An arc is thicker when the two books have more quotation links: three steps of thickness.
- Select a book: its arcs stay, the other arcs dim, and a short list names the books that it quotes and the books that quote it, with the number of quotation links for each. The list is the text form of the arcs, for a reader who cannot see them.
- A second action on the selected book opens its cover.
- The legend of the ten groups is on the page, with the same select and clear behavior as on the table page.
- Each book is a real `a` or `button` with keyboard access. Obey the reduced-motion rule.
- Narrow layout, below 900 px: the books are a list in date order, in two parts, with no arcs. The list of quoted books still shows for a selected book. Task 9 can improve it.
- Travel can use the timeline as its map in a later version. This is not in version 1.

## 5. Bible text

- Translation in version 1: the Berean Standard Bible. It is in the public domain. The full text is bundled in the repository.
- Arthur decided on 2026-11-15 to add the King James Version as a second translation. Section 8 has the decisions.
- The page must show the name of the translation. From Task 43, the translation control of the top bar does this: it shows the short name, and its name for a screen reader has the full name. The translation list has the full name, one tap from the control. Arthur decided on 2026-11-18 to remove the full name that was to the right of the control "About this book": the top bar has the name already. No licence asks for the name at that place, and the Sources page gives the credit of each translation.
- The ESV is not in version 1. Arthur decided this on 2026-11-13. The ESV is his preferred translation, but it is not a requirement.
- Reason: the ESV is available only through the Crossway ESV API. The terms forbid a published access key, and the terms expect server-side code. A static site on GitHub Pages cannot hold the key.
- To add the ESV later, the site needs a small proxy that holds the key. Keep the text service behind one interface so that a second translation can be added without a change to the pages.

## 6. Not in version 1

- User accounts, notes, highlights.
- Search.
- Audio.
- The ESV and other translations. Exception: the King James Version, by section 8.
- Hand-designed scenes for specific chapters.
- Guided routes.

## 7. Redesign of 2026-11-14

Arthur decided each item in this section on 2026-11-14, in a design chat. The section covers two pages only: the first page and the reading page. Arthur said that the other pages and conventions come later.

### 7.1 Reason

- On the built spread at 1440 px, the text column is approximately 505 px wide. This is 35% of the screen width.
- On a phone, the reader must zoom, select, and zoom out on the stacks before the reader can read a chapter.
- Arthur's rule: the reader travels through the Bible, but there is no friction when the reader reads the Word.
- The rule that governs each choice: the text is the interface. The wall is how the reader moves. All other parts stay out of the way.

### 7.2 What goes and what stays

- These parts go: the 3D book, the page turn, the paper-cut scenes, the stacks of books, the linen table, and the cover as a page of its own.
- These parts stay, with no change to their content:
  - The ten groups in nine categories of section 2. The colors change. See section 7.3.
  - The Bible text rules of sections 4.3 and 5: headings, paragraphs, poetry lines, verse numbers, and only the manuscript footnotes.
  - The two-layer authorship rule of section 4.2 and the three facts of each introduction.
  - The rules for links, the read-with list, and the timeline in sections 4.5 and 4.6.
- Section 7.7 gives the look of the links, travel, the trail, and the read-with list on the reading page.
- Section 7.8 gives the look of the timeline, the quotation diagram, and the Sources page.

### 7.3 Colors and fonts

- Background: white, `#FFFFFF`. Ink: `#1D1D1F`. Secondary ink: `#6E6E73`.
- Each group has one color. The book names and the band of the group use it. The label in a band is white for all groups.

| Group | Color | Contrast with white |
|---|---|---|
| Law | `#C2255C` | 5.66 to 1 |
| History | `#B01E35` | 6.81 to 1 |
| Poetry & Wisdom | `#CD4C26` | 4.51 to 1 |
| Major Prophets | `#9D6E00` | 4.50 to 1 |
| Minor Prophets | `#667F19` | 4.55 to 1 |
| Gospels | `#26828B` | 4.52 to 1 |
| History (Acts) | `#6E6A66` | 5.36 to 1 |
| Letters of Paul | `#1B2A41` | 14.44 to 1 |
| General Letters | `#4B2E57` | 11.49 to 1 |
| Prophecy | `#986694` | 4.50 to 1 |

- The colors start from the wall photo. The Gospels are white on the photo. They are teal here, because the background is white.
- Each color has a contrast of 4.5 to 1 or more against white. This is the limit of section 3. Arthur decided this on 2026-11-14. The designer measured the contrast with the WCAG formula. Six colors are darker than the photo for this reason: Poetry & Wisdom, Major Prophets, Minor Prophets, Gospels, History (Acts), and Prophecy. Major Prophets is a bronze, not the yellow of the photo.
- NOT VERIFIED: the axe-core check was not run on these colors.
- Size of a control. Arthur decided this on 2026-11-14. Each control is 24 by 24 px or more, on all screens. This is the target size of WCAG 2.2. The 44 px size of section 3 does not apply to the book names on the wall, the marks, the margin labels, and the controls inside a line of text. The numbers of the chapter grid are 44 px high or more. On 2026-11-14, 43 of the 66 book names on a phone were below 44 px high in the prototype.
- Fonts:
  - Inter ExtraBold, weight 800, capitals: the book names on the wall and the book name in a chapter heading.
  - Inter: the bands, the controls, the section headings, and the verse numbers.
  - Lora: the Bible text.

### 7.4 The wall (first page)

"Wall" is the new name for the first page. It replaces the table.

- The wall shows the 66 book names in Bible order. A book name is the only control for a book. It has no box and no picture.
- Poster form: each name fills the width of its column, as on the wall photo. The length of the name sets its size. The space between letters has a limit, so that a short name such as "JOB" grows in size and does not spread too far.
- A band starts each group. The band is a solid bar in the group color with the group name in white capitals. There is no legend.
- The band has round corners of 3 px in each of its four places: the wall, the heading of a book on the reading page, the pop-up, and the Quotations page. Arthur decided this on 2026-11-16, from the sheet `docs/screenshots/band-design/band-corners.png`, over 0, 2, 4, and 6 px. Reason: the band was the only shape with sharp corners, and a larger corner makes it look like a button. Task 32 builds it.
- Two layouts, selected by screen width. One function in the code decides, as built. The limit stays at 900 px.
- Wide layout, 900 px or more: five columns with the book counts of section 4.1. All 66 names and the bottom line fit in one view at 1440 by 900 px.
- Narrow layout, below 900 px: each group is a block. A band is at the top of the block, and the names are in two columns below it. The wall is 520 px wide at most, in the center. NOT VERIFIED: the designer tested the narrow layout at 390 px wide only. The prototype has its limit at 700 px.
- Each book name is 24 px high or more.
- A line at the bottom of the wall has the name of the translation and the links to the pages of the Reference section. Section 9.3 replaces this line with a top bar, and puts the wall in the center of the space below the bar.
- On a phone, the names of a block are divided so that the two columns have almost the same height. A group with one book fills the full width. Arthur decided this on 2026-11-14.
- The wall has no title.
- Hover on a book name: an underline in the group color. The name keeps its full color. Arthur decided this on 2026-11-14. Reason: the fade to opacity 0.62 of the prototype puts each group color below 4.5 to 1 on white, from 2.34 to 4.28 to 1.

### 7.5 The reading page

"Reading page" is the new name for the page with the chapter text. It replaces the spread.

- A tap on a book name opens the text. There is no page between the wall and the text. The text opens at chapter 1 on the first visit to a book, and at the last-read chapter of that book after that.
- One column, on desktop and on a phone. On desktop the column is 700 px wide, which is approximately 70 characters in a line. The reader scrolls.
- The heading of a book: the band of the group, then the book name in Inter ExtraBold capitals, then the chapter number in a light weight. All three are in the group color.
- The heading of a later chapter in the same scroll: the book name and the chapter number at a smaller size, with no band.
- The verse numbers are in the group color.
- The introduction: one control below the book heading, "About this book". It opens the three facts: What it is, Author, Written. "Scholars differ" opens the detail of section 4.2. The "Draft" label shows there until Arthur approves the introduction.
- The cross-reference line of the Berean Standard Bible files shows as a small line below its section heading.
- A thin bar stays at the top. Section 9.4 adds the translation control to this bar, and changes the bar in the narrow layout. It has two controls:
  - "Books" goes back to the wall.
  - The book name and chapter number open a grid of the chapter numbers of that book. A tap on a number opens that chapter.

### 7.6 Movement

- Continuous scroll: the next chapter follows the current chapter on the same page. At the end of a book, the next book starts with its band, its name, and its color.
- The bar at the top and the page address change to the chapter in view.
- A small link above the first heading opens the chapter before.
- The book name moves from the wall into the heading, and back, in browsers that support this move. Other browsers get a cross-fade. Obey `prefers-reduced-motion`.

- The addresses of the pages. The designer selected them on 2026-11-14. They keep the built addresses where a built page has a new page.

| Address | Page |
|---|---|
| `#/` | The wall. |
| `#/book/<id>` | The reading page at the last-read chapter of the book, or at chapter 1. |
| `#/book/<id>/<chapter>` | The reading page at that chapter. |
| `#/book/<id>/<chapter>/<verse>` | The reading page at that verse. Travel uses this address. |
| `#/timeline` | The timeline. |
| `#/connections` | The quotation diagram, the page "Connections". Until 2026-12-08 the address was `#/quotations`. Section 26.5. |
| `#/sources` | The Sources page. |

- When the reader scrolls to a different chapter, the address changes to that chapter. The change adds no entry to the browser history.

### 7.7 Links on the reading page

Arthur decided on 2026-11-14 to design the links before the build. The rules of section 4.5 have no change: the sources, the fit rule, the limit for marks, and how the read-with list is made. This section gives only the look.

- One rule for all link controls: a control has the color of the group that it goes to. Example: a link from Hebrews to Exodus is in the Law color.
- Marks. A quotation link is a solid dot. An echo link is a ring. A mark stays on the line of its verse number.
- Where the links are. Arthur decided this on 2026-11-14.
  - Wide screen: the text has no marks. The right margin shows each link as a label, on the line of its verse: the verse number, the dot or ring, and the reference of the linked passage. Where two labels meet, the lower label moves down.
  - Narrow screen: the marks are in the text, after the verse number.
  - The margin labels start at a width of 1180 px. Below that width, the marks are in the text. The limit is a value of the designer.
- The cross-reference line below a section heading is a set of controls, one for each linked passage.
  - Arthur decided this on 2026-11-14. The line shows as the Berean Standard Bible files give it, for example "(Exodus 40:1–33; Acts 7:44–47)". Each reference that has a link is a control. A reference with no link is plain text.
  - In the pop-up of a control in this line, the reference shows as the line gives it, for example "Exodus 40:1–33".
  - Arthur decided this on 2026-11-14. The text in that pop-up is every verse of the passage that the line names, as for other links. For a reference to whole chapters or whole books, the text is the first verse, with the label "First verse". The text area of the pop-up keeps a maximum height, and a long passage scrolls inside it.
- Pop-up. A tap on a mark, a label, or a section control opens it. It shows: the band of the linked group, the reference in capitals, the type of link and the passage that it comes from, the text of the linked passage, the reason line for a quotation link, the source, and the actions "Go there" and "Stay here". On a wide screen, it opens near the control. On a narrow screen, it opens from the bottom of the screen.
  - The side on a wide screen, which Arthur decided on 2026-11-15: the pop-up opens below the control when all of its content fits there. If the content does not fit below, and the space above is larger, the pop-up opens above the control. Reason: the label of section 8.4 makes the pop-up taller, and the button "Go there" was half visible in some positions. Task 21b has the rule.
  - The pop-up opens before the text of the passage arrives. When the text arrives, the pop-up can move one time from below the control to above it. Arthur decided on 2026-11-15 to keep this as built. The site adds no wait before the pop-up shows.
- Travel. "Go there" opens the linked chapter at the linked verse. The change is direct, with no move between the two pages. The paragraph of the linked verse has a light background for a short time. Arthur decided this on 2026-11-14.
  - The line in section 4.5 that says "The move must show that the reader crossed the Bible" does not apply to the redesign. Arthur said that he did not miss this move.
  - Arthur's rule: after "Go there", the reader must have a way to get back.
- Trail. After the first travel, a thin line below the top bar lists the stops. Each stop is a control in the color of its group. The last stop is the current stop, and it has an underline.
  - The way back: when the trail has two stops or more, the trail starts with the control "Back". "Back" opens the stop before the last stop, at its verse, and removes the last stop.
  - Arthur decided this on 2026-11-14. The trail changes only by travel: "Go there", a read-with entry, or a stop in the trail. The Back control of the browser, the chapter grid, and a scroll do not change the trail on a reading page.
  - Arthur decided these rules on 2026-11-16, after he found two faults of the trail as built. Task 23 builds them.
    - When the reader selects a stop in the trail, the stops after it are removed. Example: the trail is "Matthew 1 > Romans 1:16 > Mark 8:38". The reader selects "Romans 1:16": the trail is "Matthew 1 > Romans 1:16". The reader selects "Matthew 1": the trail is "Matthew 1".
    - A trail with one stop shows that stop, with no "Back".
    - The trail clears when the wall opens, by each way to the wall: "Books", the Back control of the browser, a link, or the address.
    - A page of the Reference section does not clear the trail. A reload does not clear the trail.
    - A travel from a place that is not the last stop adds that place and then the target. This is as built, and it is a true record: the reader went to that place by the chapter grid, by a scroll, or by the Back control of the browser.
- Read-with list. One line below the chapter heading, with the label "Read with". Each entry is a control for travel to that chapter. The source line "From OpenBible.info" is at the end.
- Echo links. A control at the right of the top bar switches the echo links on and off.

### 7.8 Reference section

Arthur decided the three items of this section on 2026-11-14. The design of the pages is not complete.

- The timeline, the quotation diagram, and the Sources page are one section. The working name of the section is "Reference". The working names of the pages are "Timeline", "Quotations", and "Sources".
- The timeline and the quotation links are two pages.
  - The timeline shows only when each book was written. It has no arcs.
  - The quotation diagram shows which books quote which books. Arthur gave the hierarchical edge bundling diagram of D3 as the model: the 66 books are around a circle, in their groups, and curved lines join the books that have quotation links.
- The timeline has no "Date not known" group. This replaces the decision of 2026-11-14 in section 4.6. A book with no exact date stands at an estimate and has a mark for the estimate. Arthur said on 2026-11-14 that the mark is an asterisk only if an asterisk is the best option.
  - The mark that the designer selected: the name is in light letters, weight 500, where the other names have weight 800. Its range bar is a dashed line, or its dot is an open dot. On a narrow screen, the date text ends with the word "estimate". A line on the page says that a name in light letters has an estimated date. For a screen reader, the name has the words "estimated date".
  - Before Task 17, 17 books were in "Date not known" in `public/data/dates.json`. Task 17 replaced that group with the estimates that Arthur approved in `docs/TIMELINE-ESTIMATES.md`.
  - For 8 of them, the Written fact has a year: Judges, Ruth, Ezra, Zechariah, Luke, Hebrews, 2 John, and 3 John. The estimate can use that year by a rule. It needs no new fact. In the prototype, the estimate is the one year that the fact gives. This rule is a value of the designer.
  - For 9 of them, the Written fact has no year: Genesis, Exodus, Leviticus, Numbers, Deuteronomy, Joshua, Job, Psalms, and Ecclesiastes. The estimate needs years for the time of Moses, of Joshua, of Solomon, and of Ezra. These years must come from an approved source, and Arthur must approve them. NOT VERIFIED: the designer's sketches use years from memory for these 9 books.
- The form of the timeline on a wide screen. Arthur decided this on 2026-11-14. One line with a break. The Old Testament books have one scale. A mark on the line shows the years with no books. A text below the mark gives the words "About N years or more with no books". Arthur approved these words on 2026-11-15. N is computed from the dates by the rule of section 4.6. With the dates of Task 17, N is 370. The narrow layout uses the same words in its break row. The New Testament books have a larger scale. Each book name is a control that opens the book. A thin bar under a name shows a range of years.
- The timeline on a narrow screen: a list in date order. The break is one line in the list.
- The quotation diagram in the prototype. These details are values of the designer, without a decision by Arthur:
  - The color of a line goes from the color of the book that quotes to the color of the book that it quotes. Three steps of thickness show the number of quotation links.
  - A tap on a book name lights its lines, dims the other lines, and shows a list: the books that it quotes and the books that quote it, with the number of quotation links for each. The list is the text form of the lines. A control in the list opens the book.
  - On a narrow screen, a list control selects the book, because the names around the circle are small.
- The quotation diagram on the site. Arthur decided these three rules on 2026-11-14.
  - Gray names. When a book is selected, a book name with no line to the selected book keeps full opacity and has the color #6E6E73. This replaces the faded names of the prototype.
  - The first sentence of the Quotations page is "Which books of the New Testament quote which books of the Old Testament."
  - The size of the book names in the narrow diagram. In the narrow layout, a book name is smaller than the target size of 24 px. This is accepted, because the list control above the diagram selects the same book at 44 px. This is the exception "Equivalent" of WCAG 2.5.8. The accessibility test accepts it by the attribute `data-target-equivalent`.
- The date text of an estimate. Arthur decided this rule on 2026-11-15. A date text keeps the limit word of its fact, and it keeps "about" where the fact has it. Eight books have such a text: Judges "by 970 BC", Ruth "after about 1010 BC", Job "by 600 BC", Zechariah "from about 520 BC", Luke "about AD 62 or later", Hebrews "before AD 70", 2 John "by AD 99", and 3 John "by AD 99". Job's text is from Arthur's decision of 2026-11-14. Its year comes from Easton, not from the Written fact. The other dates show their years. `docs/CONTENT-SOURCES.md`, section "Estimates", gives the fact of each text.
- The links to the section in the prototype: a line at the bottom of the wall has the name of the translation and the links "Timeline", "Quotations", and "Sources". The top bar of each Reference page has "Books" and the three page names. This is a value of the designer.
- The timeline shows no ring where scholars differ on the date. Arthur decided this on 2026-11-14. This replaces the sign of section 4.6. Reason: 47 of the 66 books have a "Scholars differ" detail for the date, so the sign tells the reader very little. One line below the timeline says that scholars differ on many dates, and that "About this book" gives the detail.
- The fonts section of the Sources page credits Inter and Lora, with their copyright lines and their licences. Task 17 changes it when it removes the fonts of the first build.

### 7.9 Prototype

- A working prototype of sections 7.3 to 7.8 is the Claude artifact "Bible wall prototype". A copy is in `docs/prototype/`. Read `docs/prototype/README.md` first. It uses the real text, links, and introductions from `public/data/`.
- Screenshots of the prototype are in `docs/screenshots/redesign/`.
- The prototype is plain HTML and JavaScript in one file. It is a reference for the look and the movement. It is not code for the site.
- Selected by the designer for the prototype, without a decision by Arthur: the chapter grid, the link to the chapter before, the move of the book name, the size values, and the details of section 7.7 that have no date.

### 7.10 Open items

1. The estimates for the 17 books on the timeline. Task 16 in `docs/TASKS.md` proposes them, and Arthur approves them.
2. The narrow layout between 520 and 900 px wide. The designer did not test it. Task 12 reports on it.
3. The bookmark and last-read idea is item 4 of `docs/BACKLOG.md`. The last-read chapter of each book is part of section 7.5 and is not a backlog idea.
4. A check on a real phone.
5. The keyboard focus after "Back" in the trail. When "Back" leaves one stop, the control "Back" goes away, and no control has the focus. A keyboard user must start again from "Books". The fault is older than Task 23. The designer confirmed it on the build of Task 23, at 1440 by 900 px and at 390 by 844 px. Arthur decided on 2026-11-16 to keep this as built. A possible correction for a later task: the focus goes to the last stop of the trail.

## 8. The King James Version

Arthur decided this section on 2026-11-15. The evidence is in `docs/reviews/task-19-kjv-report.md`. Tasks 20 and 21 in `docs/TASKS.md` build it.

### 8.1 The rule

- The King James Version is a second translation of the site, beside the Berean Standard Bible.
- A translation changes only the words. From section 11, the marks of the words of Jesus go with the words: each translation has its own red letters. The reading page of the King James Version shows the section headings and the cross-reference lines of the Berean files above the words of the King James Version.
- The links, the read-with lists, the introductions, and the dates are the same for the two translations.
- The site writes no new content for the King James Version.
- The publisher of the Berean Standard Bible uses the same rule in its own file of the King James Version, `https://openbible.com/docx/kjv.docx`. The site does not use that file. The file is evidence only.

### 8.2 The words

- Source: edition A of the report. It is the standardized text of 1769 from eBible.org, `https://eBible.org/Scriptures/eng-kjv2006_usfm.zip`. The pages of eBible.org state "Public Domain". The record is in section 9 of `docs/DATA-SOURCES.md`.
- The site does not change a word of the source.
- One exception, which Arthur decided on 2026-11-15: in 13 verses, the source splits one word into two, for example "can not" in 2 Timothy 2:13. The Strong's numbers of the source cause the split. The site joins the word in these 13 verses. The change removes a space and changes no letter. Task 20b has the list.
- The site does not show these parts of the source files: the Strong's numbers, the footnotes, the paragraph signs "¶", the marks for the words of Jesus, the paragraphs and the poetry lines, and the `\s1` lines. The `\s1` lines are the letter headings of Psalm 119 and the lines at the end of 14 letters.
- The words that the translators added show in italics, as in a printed copy. The source marks them with `\add`.
- A Psalm title is in italics on the site. In a Psalm title, the added words show upright, so that the reader can see them.
- In the pop-up, all the words of a verse are upright, and a Psalm title is part of verse 1. So the pop-up shows a Psalm title upright, with its added words in italics. Arthur decided on 2026-11-15 to keep this as built.
- A Psalm title of the source is a `\d` line. It shows as the title of its Psalm, where the Berean data has the title of that Psalm.
- The King James Version has words for the 16 verses that the main text of the Berean Standard Bible does not have. The King James Version pages show these verses as text, with no note.

### 8.3 The structure

The structure of each chapter comes from the Berean data in `public/data/text/`.

- Section headings: the same headings before the same verses. Exception: the King James Version pages do not show the 37 speaker headings of the Song of Solomon. Six of them are in the middle of a verse, and a set with holes misleads the reader.
- Cross-reference lines: the same lines at the same places.
- Text blocks: a text block of the King James Version has the style of its Berean block, and it holds the verses that start in that Berean block. The words of a verse are never cut. A Berean block in which no verse starts has no block in the King James Version. So a poetry verse shows as one line, and a paragraph starts only at the start of a verse.
- Blank lines between stanzas: the same as in the Berean data.
- Notes: the King James Version pages show no footnote and no manuscript note.

### 8.4 Links and reason lines

- The King James Version pages show the same marks, margin labels, and pop-ups. The pop-up shows the linked passage in the translation that the reader reads.
- The reason line of a quotation link quotes words of the Berean Standard Bible. On the King James Version pages, the reason line shows unchanged, with a short label that the quoted words are from the Berean Standard Bible. The label: "The quoted words are from the Berean Standard Bible."

### 8.5 The translation switch

Arthur decided this on 2026-11-15, from renders of three options. The renders are in `docs/screenshots/kjv-design/`.

Sections 9.3 to 9.5 replace the form and the two places of the translation switch: the reader selects the translation in the translation list, which opens from the top bar of the reading page. The rules of this section for the storage, the first visit, the address of a page, and the verse at the top of the page stay.

- The translation switch is a control with the two full names: "Berean Standard Bible" and "King James Version". The selected name has the ink color and an underline. The other name has the secondary ink color.
- The switch is in two places: in the line at the bottom of the wall, and at the top of the panel of the chapter grid on the reading page. A line separates it from the chapter grid.
- The top bar does not change. Reason: at 390 px wide, the top bar has no space for a switch.
- The site keeps the selection in the storage of the browser. The first visit shows the Berean Standard Bible.
- The translation is not in the address of a page. A link to a chapter opens in the translation that the reader selected.
- When the reader changes the translation on the reading page, the panel closes and the verse at the top of the page stays at the same place.
- Selected by the designer, without a decision by Arthur: the sizes and the spaces of the switch, and the words of the label in section 8.4.

### 8.6 The credit on the Sources page

- The Sources page names the source of the King James Version, its public-domain statement, and the right to print in the United Kingdom, from `sources/kjv/copr.htm`.
- The page states what the site does not show from the source files, and the exception of section 8.2.
- From Task 31b, the page names each kind of line of the source files that the site does not show: the title lines of the books, the names of the Hebrew letters in Psalm 119, and the line at the end of 14 letters. It names the paragraph signs also. Arthur decided this on 2026-11-16, after the accuracy reviewer of Task 31 found the gap. The lines of the file head with the name of the book are not in the list: the site names the book from its own list of books.
- The page states that the section headings, the cross-reference lines, the paragraphs, and the lines of poetry on the King James Version pages are those of the Berean Standard Bible files, and that they are not part of the King James Version. The page does not give the King James Version pages the Berean name.

### 8.7 Not decided

1. Arthur asked the Berean publisher on 2026-11-15 if the site can use its set of headings for the King James Version. This section does not wait for an answer.
2. On a phone, the top bar of the reading page breaks into two lines for five long book names. The designer found this on 2026-11-15. It is a fault of the site before the King James Version. Section 9.4 corrects it, and Task 22 builds the correction.

## 9. The top bar of 2026-11-15

Arthur decided this section on 2026-11-15, from renders. The renders are in `docs/screenshots/bar-design/`: the wall at 1440 by 900 px, at 1920 by 1080 px, and at 390 by 844 px, and the reading page at 1440 by 900 px and at 390 by 844 px. The renders are a sketch on the built site of Task 21b. Task 22 in `docs/TASKS.md` builds this section.

### 9.1 Reason

- Arthur will add items to the line at the bottom of the wall. A bar at the top has a place for them.
- On a phone, the reader must scroll to the bottom of the wall to change the translation.
- The site will possibly get more translations at a later time. A row of full names has space for two names only.
- The reader changes the translation on the page that shows the words.

### 9.2 The rule

- The wall and the reading page each have a top bar. The bar is 52 px high. It has the look of the top bar of the reading page as built. It stays at the top of the window when the reader scrolls.
- The bar has three parts: left, center, and right.
- In the wide layout, the right part shows its items. In the narrow layout, the right part is one control with the word "Menu".
- `src/screenLayout.ts` decides the layout, as built. The limit stays at 900 px.

### 9.3 The wall

- The line at the bottom of the wall is removed.
- The wall has no translation control. Arthur decided this on 2026-11-15. Reason: the wall shows only the book names, and the book names are the same in each translation.
- Wide layout: the right part of the bar has the links "Timeline", "Quotations", and "Sources". The left part and the center are empty.
- Narrow layout: the right part of the bar has "Menu". The left part and the center are empty.
- Wide layout: the wall is in the center of the space below the bar. The space above the columns is equal to the space below them, and each is 24 px or more. When the window is lower than the bar and the wall together, the wall starts 24 px below the bar and the page scrolls.
- Measured in the sketch: the columns are 761 px high. At 1440 by 900 px, the space is 44 px above and below, and the bar and all 66 names are in one view. At 1920 by 1080 px, the space is 134 px above and below.
- Narrow layout: the wall starts below the bar and the page scrolls, as built.
- When the page scrolls to a book name, the name stops below the bar.

### 9.4 The top bar of the reading page

- Left part: "Books", as built.
- Center: the control that opens the chapter grid, as built. Then a thin vertical line. Then the translation control.
- Right part, wide layout: the echo links switch, as built.
- Right part, narrow layout: "Menu".
- The translation control shows the short name of the selected translation and a caret. The short names are "BSB" and "KJV", and "WEB" from section 13. For a screen reader, the name of the control is the word "Translation", the full name, a comma, and the short name. Example: "Translation: Berean Standard Bible, BSB". The short name is not in parentheses: axe-core 4.14 removes text in parentheses before it compares the name with the words on the control. Arthur decided this name on 2026-11-16.
- Narrow layout: the control that opens the chapter grid shows the book name and the chapter number, without the word "Chapter". Example: "John 3". For a screen reader, its name is the same words, without the word "Chapter".
- In the two layouts, the text of that control in the page has a space character between its parts: "John Chapter 3" and "John 3". Then its name for a screen reader does not depend on the browser. The look does not change.
- Narrow layout: the bar is always one line. If the items do not fit, the book name ends with "…". "Books", the chapter number, the translation control, and "Menu" are never cut.
- Measured in the sketch: "2 Thessalonians 3" and "Song of Solomon 8" show with no cut at 390 px and at 375 px. At 360 px and at 320 px, the book name ends with "…".
- This corrects item 2 of section 8.7.
- The translation switch of section 8.5 is removed from the panel of the chapter grid. The panel has only the chapter grid.

### 9.5 The translation list

- The translation control opens the translation list.
- The list has one row for each translation, in the order of the translations in the code. A row has a place for a check mark, the full name, and the short name at the right in the secondary ink color.
- A row has the weight 500, as the renders show. The row of the selected translation has the check mark and the weight 600. The selection does not show by color only.
- Wide layout: the list is a pop-up below the control. It starts 4 px below the bar, 56 px from the top of the window. The render shows it at 48 px, where it covers the line of the bar. Arthur decided on 2026-11-16 to keep 56 px, as built. It is 340 px wide, with its center below the center of the control, and it stays 12 px or more from each side of the window. It is white, with round corners of 12 px and a shadow. A row is 44 px high. A row has a light gray background when the pointer is on it. The page has no shade. A click outside the list closes it.
- Narrow layout: the list is a panel below the bar, with the full width, and with the shade of the panel of the chapter grid. A row is 48 px high.
- When the reader selects a row, the list closes, the focus goes back to the translation control, and the page shows the words of that translation. The rule of section 8.5 for the verse at the top of the page applies. If the reader selects the translation that is already selected, the list closes and nothing changes.
- The storage, the first visit, and the address of a page are as in section 8.5.

### 9.6 "Menu"

- "Menu" is in the narrow layout only. It opens the menu panel: a panel below the bar, with the full width, and with the shade of the panel of the chapter grid. A row is 48 px high and has the weight 500.
- On the wall, the menu panel has three rows: "Timeline", "Quotations", and "Sources". Each row is a link to its page.
- On the reading page, the menu panel has the row "Echo links" with the word "On" or "Off" at the right, then a thin line, then the three links.
- The row "Echo links" is the echo links switch. A tap changes the state, and the panel stays open.
- This gives the narrow reading page links to the Reference section. The wide reading page has no such links. Arthur accepted this on 2026-11-15.
- The cost that Arthur accepted on 2026-11-15: in the narrow layout, the echo links switch is two taps away.

### 9.7 Rules for the three panels

The three panels are the panel of the chapter grid, the translation list, and the menu panel.

- Only one of them is open at a time. When one opens, the open one closes.
- When the layout changes between wide and narrow, the open panel closes. A panel does not open again without an action of the reader.
- The Escape key closes the open panel, and the focus goes back to the control that opened it. A tap on the shade closes it.
- The caret of a control points up when its panel is open, as the caret of the chapter grid control does.
- When the trail shows below the top bar, a panel starts below the trail, as the panel of the chapter grid does.
- Each control and each row is 24 by 24 px or more, shows the focus, and operates with the keyboard.
- The name of a control for a screen reader contains the words that the reader sees on the control. This is WCAG 2.5.3. Arthur decided this on 2026-11-16, after the axe-core check of Task 22 failed on the translation control. The rule applies to the translation control and to the control that opens the chapter grid.

### 9.8 Selected by the designer, without a decision by Arthur

- The sizes and the spaces of the bar, the list, and the menu panel.
- The words "Menu", "On", and "Off".
- The pop-up form of the translation list in the wide layout, and its panel form in the narrow layout.
- The empty left part and center of the bar of the wall.
- The words for a screen reader.

### 9.9 Not decided

1. The items that Arthur will add to the bar. He did not name them. The first item is the text size control of section 10.
2. More translations. Arthur decided on 2026-11-16 to add the World English Bible as a third translation. Section 13 has the decisions.
3. The top bar of the pages of the Reference section. It does not change in this section.
4. Links to the Reference section on the wide reading page.

## 10. The text size of 2026-11-16

Arthur decided this section on 2026-11-16, with no renders. He will look at the built site, and a size is easy to change. Task 24 in `docs/TASKS.md` builds this section.

### 10.1 Reason

- The size of the Bible text is fixed. On a phone, a reader has no good way to make it larger: a pinch makes the text wider than the screen.
- Arthur will share the site with church members. Some of them need larger text.

### 10.2 The three sizes

- The site has three text sizes: "Standard", "Large", and "Largest". "Standard" is the size before this section. The site has no smaller size. Arthur decided this.
- Each step adds 3 px to the Bible text.

| Text size | Narrow layout | Wide layout |
|---|---|---|
| Standard | 18 px | 21 px |
| Large | 21 px | 24 px |
| Largest | 24 px | 27 px |

- The first visit shows "Standard".
- With "Standard", each page looks exactly as before this section, apart from the new control.

### 10.3 What changes with the text size

- All text of a chapter below its heading area: the paragraphs, the poetry lines, the verse numbers, the section headings, the cross-reference line, and the notes. Each of them gets larger in the same proportion as the Bible text.
- In the pop-up: the passage text and the reason line, in the same proportion.

These do not change: the top bar, the trail, the three panels, the heading of a chapter with its band, "About this book" and the introduction, the name of the translation, the read-with list, the labels in the margin, the marks of the links, the other parts of the pop-up, the wall, and the pages of the Reference section.

### 10.4 The control

- Wide layout: the text size control is in the right part of the top bar of the reading page, to the left of the echo links switch. It shows the words "Text size" and a caret. It opens the text size list: a pop-up with three rows, with the look of the translation list. The row of the selected size has the check mark and the weight 600.
- Narrow layout: the menu panel of the reading page has the row "Text size", below the row "Echo links". The row has the words "Text size" and three controls with the names of the sizes. One tap selects a size, and the panel stays open. The selected size has the ink color, the weight 600, and a line below its name.
- The wall has no control for the text size.
- The name of each control for a screen reader contains the words that the reader sees, by the rule of section 9.7.

### 10.5 Rules

- The browser keeps the selection in its storage, with the key `bible-text-size`. One selection applies to the two layouts. The text size is not in the address of a page.
- When the reader changes the text size on the reading page, the verse at the top of the page stays at the same place, as for a change of the translation.
- In the wide layout, the labels in the margin stay on the lines of their verses after a change.
- The text size list is a fourth panel. The rules of section 9.7 apply to it.
- Section 11.5 changes the word on the control to "Text", and adds the row "Red letters" to its list. From then, the names are the text control and the text list.

### 10.6 Selected by the designer, without a decision by Arthur

- The names "Standard", "Large", and "Largest", and the words "Text size".
- The step of 3 px.
- The list of what changes in section 10.3.
- The form of the control in each layout.

### 10.7 Not decided

1. At 24 px on a phone, poetry lines break more. Arthur looks at the built site. If a size is wrong, the correction is one number.

## 11. Red letters of 2026-11-16

Arthur decided this section on 2026-11-16, from the report of Task 25 and from renders. The report is `docs/reviews/task-25-words-of-jesus-report.md`. The renders are in `docs/screenshots/red-design/`. Tasks 26 and 27 in `docs/TASKS.md` build this section.

### 11.1 Reason

- Many readers know Bibles that print the words of Jesus in red.
- The King James Version has no quotation marks. Red letters show where Jesus starts to speak and where He stops.
- The source files of the two translations have marks for the words of Jesus. The site writes no content for this.

### 11.2 Which words are red

- Each translation uses the marks of its own source files: `sources/bsb/usfm/` for the Berean Standard Bible, and `sources/kjv/usfm/` for the King James Version. The marker is `\wj`.
- So the rule of section 8.1 gets one addition: a translation changes the words, and the marks of the words of Jesus with them. All other structure stays that of the Berean data.
- The two sets give the same class to all but 46 of the 31,086 verses that the two have. In those 46 verses, each translation shows its own marks. The report lists them.
- The King James Version files mark 8 verses that the main text of the Berean Standard Bible does not have. They are red on the King James Version pages.
- No person and no agent adds a mark or removes a mark, with the one exception of section 11.3.
- The Berean files have 1,420 marks. 47 of them do not fit the words of the site exactly, because of spaces and the fault characters `[’’]`. The build puts each of them in place with a search that ignores the spaces and these characters. The site shows all 1,420 marks.
- The King James Version files have 2,038 marks. All of them fit the words of the site exactly.

### 11.3 One exception: Mark 12:37 in the King James Version

- The source file marks all words of the verse: "David therefore himself calleth him Lord; and whence is he then his son? And the common people heard him gladly."
- The last sentence, "And the common people heard him gladly.", is words of the writer.
- On the site, the mark ends after "his son?". The source file does not change. `docs/DATA-SOURCES.md` records the exception, as it records the 13 split words.

### 11.4 The look

- The color of red letters is `#8B1A1A`. Its contrast against white is 9.3 to 1. It is darker than each group color, so a reader does not mistake it for a link.
- Arthur selected this color on 2026-11-16, over the bright red `#C8102E`, which is almost the Law color `#C2255C`.
- Red letters show in the text of a chapter, and in the passage text of the pop-up.
- These do not become red: the verse numbers, which keep the color of their group, the marks and the labels of the links, the headings, the cross-reference lines, and the notes.
- The quotation marks that the Berean marks have inside them are red. The words that the King James Version translators added stay in italics, and are red inside a mark.
- With red letters off, all words have the ink color, as before this section.

### 11.5 The switch

- The reader switches red letters on and off with the red letters switch. The first visit has red letters on.
- Narrow layout: the menu panel of the reading page has the row "Red letters", with "On" or "Off" at the right, below the row "Text size". A tap changes the state, and the panel stays open.
- Wide layout: the control of section 10.4 now shows the word "Text", not "Text size". Its list has the three text sizes, then a thin line, then the row "Red letters" with "On" or "Off" at the right. A click on the row changes the state, and the list stays open.
- The names from this section: the control is the text control, and its list is the text list.
- The browser keeps the selection in its storage, with the key `bible-red-letters`. One selection applies to the two layouts and the two translations.

### 11.6 The credit on the Sources page

- The Sources page gets one paragraph: the red letters are the words of Jesus as the files of each translation mark them, the two translations differ in some verses, and the one exception of section 11.3.

### 11.7 Selected by the designer, without a decision by Arthur

- Red letters are on at the first visit.
- The place of the switch in each layout, and the word "Text" on the control.
- The list of what does not become red, in section 11.4.
- The form of the marks in the site data: Form A of the report.

### 11.8 Not decided and not checked

1. The report compares the two sets verse by verse. In the 613 verses where each set marks a part of the verse, no one compared the marked parts.
2. The designer found the fault of Mark 12:37 in a list of the report. No one searched all marks for a fault of the same kind.
3. No test with a reader who does not see red and green well. The switch gives black text.

## 12. The name and the icon of 2026-11-16

Arthur decided this section on 2026-11-16. The sheet of the icon options that he decided from is `docs/screenshots/icon-design/icon-options.png`. Task 28 in `docs/TASKS.md` builds this section.

### 12.1 The name

- The name of the site is "Bible Wall". Before this section, it was "Books of the Bible".
- Reason: "Books of the Bible" has 18 characters. It is too long for a browser tab on a phone, and for the label below an icon on a phone home screen. "Bible Wall" has 10 characters, it has the word "Bible", and it names the wall, which only this site has.
- No page shows the name to the eye. The name is in the title of the browser tab, in the label of a home screen icon, and in a hidden heading on the wall for a screen reader.
- The address of the site and the name of the repository do not change.
- The words "Books of the Bible" stay where they are the name of the wall image that Arthur likes, in the documents.

### 12.2 The title of the browser tab

- The wall: "Bible Wall".
- The reading page: the book name and the chapter number of the top bar, then " · ", then the name. Example: "John 3 · Bible Wall". The title follows the chapter of the top bar when the reader scrolls.
- The pages of the Reference section: "Timeline · Bible Wall", "Quotations · Bible Wall", and "Sources · Bible Wall".
- Each other page: "Bible Wall".
- Reason: on a phone, a tab shows only the start of its title. The place is the useful part.

### 12.3 The icon

- The icon is option B2 of the sheet: ten blocks in three columns, one block for each group, in Bible order and in the group colors of section 7.3, with white lines between them. The blocks fill a tile to its edges.
- It replaces the icon of Vite, the build tool, which came with the project setup.
- The blocks are on the pixel grid of a 16 px icon: the tile is 16 units wide, the columns are 5, 4, and 5 units wide, and each line is 1 unit.
- The designer made the files. They are in `public/`:

| File | Use |
|---|---|
| `favicon.svg` | The browser tab. The tile has round corners. |
| `favicon-32.png`, `favicon-16.png` | The browser tab, for a browser that does not use the SVG file. |
| `apple-touch-icon.png` | The home screen of an iPhone, 180 px. A full square: the phone cuts the corners. |
| `icon-192.png`, `icon-512.png` | The home screen of an Android phone. Full squares. |
| `icon-maskable-512.png` | An Android phone that cuts the icon to a circle. The blocks are smaller, on white, so that the circle cuts no block. |
| `manifest.webmanifest` | The name "Bible Wall" and the icons, for a phone home screen. |

- The manifest has `"display": "browser"`. A home screen icon opens the site in the browser, as a bookmark does. The site does not become an app with no browser controls.

### 12.4 Selected by the designer, without a decision by Arthur

- The titles of the browser tab in section 12.2, and the sign " · ".
- The hidden heading on the wall gets the new name.
- The files of section 12.3, the white color of the theme, and `"display": "browser"`.

### 12.5 Not checked

1. The designer made the icon images with Chrome. No one tested Safari, an iPhone, or an Android phone.
2. Two quick web searches on 2026-11-16 found no app or site with the name "Bible Wall". The search was not complete.

## 13. The World English Bible of 2026-11-16

Arthur decided this section on 2026-11-16, from the report of Task 29. The report is `docs/reviews/task-29-web-report.md`. The renders are in `docs/screenshots/web-design/`: the translation list with three rows at 1440 by 900 px and at 390 by 844 px, and the top bar with "WEB" at 390 px and at 375 px. The renders are a sketch on the built site of Task 28. Tasks 30 and 31 in `docs/TASKS.md` build this section.

### 13.1 The rule

- The World English Bible is a third translation of the site, beside the Berean Standard Bible and the King James Version.
- Arthur asked first for the New American Standard Bible. Its publisher permits no complete book of it on a site without written permission. So Arthur selected a translation in the public domain.
- The rule of section 8.1 applies: a translation changes only the words, and the words-of-Jesus marks with them. The reading page shows the section headings, the cross-reference lines, and the text blocks of the Berean data. The links, the read-with lists, the introductions, and the dates are the same for each translation. The site writes no new content for the World English Bible.
- Where sections 8, 9, and 11 say "the two translations", the rule now applies to the three translations.

### 13.2 The words

- Source: edition A of the report. It is the edition `engwebp` of eBible.org, the World English Bible with no Deuterocanon, `https://eBible.org/Scriptures/engwebp_usfm.zip`. The pages of eBible.org state that the World English Bible is in the public domain, and that "World English Bible" is a trademark of eBible.org. The record is in section 11 of `docs/DATA-SOURCES.md`.
- This edition has "LORD" and "GOD" for the name of God. Edition B has "Yahweh". Arthur selected "LORD" on 2026-11-16. Reason: the Berean headings of the site say "LORD", for example "The LORD Is My Shepherd" above Psalm 23, and the two other translations use "LORD".
- The site does not change a word of the source. The World English Bible has no list of exceptions. Reason: the pages of eBible.org ask that a text with a changed word does not have the name "World English Bible".
- The site does not show these parts of the source files: the Strong's numbers, the footnotes, the cross-reference notes, the paragraphs and the poetry lines, the 33 speaker lines of the Song of Solomon, and the 5 lines "BOOK 1" to "BOOK 5" of the Psalms. The Berean data has the headings "BOOK I" to "BOOK V".
- The source files do not mark the words that the translators added. So the World English Bible pages have no words in italics, apart from a Psalm title.
- A Psalm title of the source is a `\d` line. It shows as the title of its Psalm, where the Berean data has the title of that Psalm. That is in 116 Psalms.
- Psalm 119 has 22 `\d` lines in the source. They are the names of the Hebrew letters, for example "ALEPH" before verse 1. The site does not show them. The Berean headings of the site have the letter names already.
- Zechariah 12: the Berean data has a title block, and the source has no `\d` line. The World English Bible page has no title block there, and verse 1 is in the next text block. The King James Version page does the same.
- The World English Bible has words for 12 of the 16 verses that the main text of the Berean Standard Bible does not have. The pages show these verses as text, with no note.

### 13.3 The verse numbers

Arthur decided on 2026-11-16: the site keeps the verse numbers of the source, and changes nothing.

- Five verse numbers have no words in the source: Luke 17:36, Acts 8:37, Acts 15:34, Acts 24:7, and Romans 16:25. Each has a footnote in place of words. The World English Bible pages show nothing for them: no verse number and no note. The site data has no item for them. So the site data has 31,098 verses: the 31,103 verse numbers of the source, less these 5.
- Romans 14 has verses 24 to 26 in the source. The Berean Standard Bible has these words as Romans 16:25 to 16:27. On the World English Bible page, the three verses are one text block of the paragraph style, after the last text block of Romans 14. They have no heading of their own.
- Romans 16 ends at verse 24 on the World English Bible page.
- The Berean data has the heading "Doxology" before Romans 16:25, with the cross-reference line "(Jude 1:24–25)". On the World English Bible page, no verse is after that heading. The rule: a section heading with no verse after it in its chapter does not show, and its cross-reference line does not show. This applies to one heading.

### 13.4 Links

- The World English Bible pages show the same marks, margin labels, and pop-ups. The pop-up shows the linked passage in the translation that the reader reads.
- The label of section 8.4 shows on the World English Bible pages also: "The quoted words are from the Berean Standard Bible."
- One rule is new: on the pages of a translation, a link does not show when one of its two passages starts at a verse that the data of that translation does not have. The link data does not change. No person and no agent removes a link.
- The rule applies to 2 of the 3,878 links, on the World English Bible pages only. Both are echo links to Romans 16:25: `o3395` from Matthew 13:35, and `h1733` between the heading "Doxology" of Romans 16 and the heading "Doxology" of Jude. From Task 64, with the OpenBible.info data of 2026-12-07, Arthur's decision of 2026-12-08.
- Before Task 64: the rule applied to 3 of the 3,866 links: `o3385` from Matthew 13:35, `o3515` from 1 Timothy 3:16, and `h1733`. The data of 2026-12-07 renumbers the links of OpenBible.info, and its link from 1 Timothy 3:16 to Romans 16:25 has 24 votes, 25 before. Other links of the same verses rose, so the limit of section 4.5 no longer keeps it, and the link data has no such link.
- What the reader sees on the World English Bible pages: Matthew 13:35 has one echo link fewer. Before Task 64, 1 Timothy 3:16 also had one echo link fewer. In Jude, the cross-reference line "(Romans 16:25–27)" shows as words, with no control. The designer ran the built site of Task 28 with the link `h1733` left out of the link data of Jude, and the line showed in this form.
- The rule applies to no link on the pages of the two other translations. The designer checked this on 2026-11-16 against the site data. In the Berean data, 2 links start at a verse that the main text does not have, Mark 9:44 and Mark 15:28. The Berean data has an item with a note for each, so these links show, as before.
- A page address with a verse that the translation does not have opens its chapter at the top. Example: `#/book/romans/16/25`.
- When the reader changes the translation and the new text does not have the verse at the top of the page, the page keeps the verse before it. Task 21 has this rule.
- The designer ran the first of these two on the built site of Task 28, with the address `#/book/romans/14/25` and the Berean Standard Bible: the chapter opened at the top, with no error. The designer read the second in the code and did not run it. Task 31 tests the two.

### 13.5 Red letters

- The World English Bible uses the words-of-Jesus marks of its own source files, by section 11.2. The source has 2,290 marks in 2,059 verses, and the report found no fault in them.
- The site shows all of them. The World English Bible has no exception.
- In 27 verses, the World English Bible or the Berean Standard Bible has marks and the other has none. The report lists them. Example: the Berean Standard Bible marks Hebrews 10:5 to 10:9, and the World English Bible does not.
- One red letters selection applies to the three translations.

### 13.6 The name, the translation control, and the translation list

- The full name is "World English Bible". The short name is "WEB". eBible.org gives this edition the abbreviation "WEBP", and gives "WEB" to edition B. Arthur decided on 2026-11-16 to use "WEB": no reader knows "WEBP". The Sources page names the exact edition.
- The value in the storage of the browser is `web`. The data folder is `public/data/text-web/`.
- The translation list has three rows, in this order: "Berean Standard Bible", "King James Version", "World English Bible". The first visit shows the Berean Standard Bible, as before.
- For a screen reader, the name of the translation control is "Translation: World English Bible, WEB".
- The look of the list is that of section 9.5, with one more row. Measured in the sketch: the pop-up of the wide layout is 340 px wide and 144 px high. A row of the narrow layout is 48 px high.
- Measured in the sketch: with "WEB", the translation control is 4.6 px wider than with "BSB". At 390 px, "2 Thessalonians 3" and "Song of Solomon 8" show with no cut. At 375 px, "2 Thessalonians 3" shows with no cut, and "Song of Solomon" ends with "…". The rule of section 9.4 applies: the bar is one line, and only the book name is cut.

### 13.7 The credit on the Sources page

- The first sentence names the three translations.
- The page names the edition and its source, the public domain statement, the trademark statement, and the abbreviation "WEBP".
- The page states that the site shows the words without change, and what the site does not show from the source files. From Task 31b, this is each kind of line also: the title lines of the books, the names of the speakers in the Song of Solomon, the lines "BOOK 1" to "BOOK 5", and the names of the Hebrew letters in Psalm 119. The rule of section 8.6 applies.
- The page states the verse numbers of section 13.3.
- The statement of section 8.6 about the structure of the Berean Standard Bible files applies to the World English Bible pages also.
- The paragraph of section 11.6 says "the three translations".
- Tasks 31 and 31b have the words.

### 13.8 Selected by the designer, without a decision by Arthur

- The form of Romans 14:24 to 14:26 on the page: one text block of the paragraph style.
- The rule for the heading "Doxology" of Romans 16, in section 13.3.
- The rule for the links of section 13.4: 2 links from Task 64, 3 links before Task 64.
- The value `web` and the name of the data folder.
- The words of the credit on the Sources page.

### 13.9 Not decided and not checked

1. An option that the designer did not take: the World English Bible pages show the heading "Doxology", its cross-reference line, and the 3 links at Romans 14:24, where the words are. This needs a rule that moves a heading of the Berean data, and a map of the verse numbers 16:25 to 16:27 to 14:24 to 14:26. Arthur can ask for it. From Task 64 the rule of section 13.4 applies to 2 links, so this option is for 2 links. Before Task 64: 3 links.
2. The pages of eBible.org do not say whether the name "World English Bible" can go with the headings and the paragraphs of a different source. Arthur did not ask eBible.org.
3. The designer did not read the source files. Each number of this section about the source is from the report of Task 29.
4. The report did not count the words-of-Jesus marks that go on over a verse number. Task 30 gives the number.
5. As in section 11.8: no one compared the marked parts of the verses where each translation marks a part of the verse.
6. No test on a real phone.

## 14. About the translations of 2026-11-17

Arthur decided this section on 2026-11-17, from renders. The renders are in `docs/screenshots/translations-design/`: the translation list at 1440 by 900 px and at 390 by 844 px, and the top of the Sources page at the same two sizes. The renders are a sketch on the built site of Task 32. Task 33 in `docs/TASKS.md` builds this section.

### 14.1 Reason

- Arthur read the site as a lay reader. The translation list gives three names, and a lay reader does not know the difference between them.
- The answer has two parts. Part 1 is in the translation list, because the reader has the question at the moment of the selection. Part 2 shows the same verse in the three translations, because a lay reader sees the difference faster in the text than in a description.

### 14.2 The line of each translation

Each translation has one short line. The line is in one place in the code, and the translation list and the Sources page show the same words.

| Translation | The line |
|---|---|
| Berean Standard Bible | Today’s English, in a literary style. Between literal and thought for thought. |
| King James Version | Older English, in the text of 1769: thee, thou, believeth. |
| World English Bible | Today’s English, in an informal, spoken style. A fairly literal translation. |

Arthur decided the lines of the Berean Standard Bible and of the World English Bible on 2026-11-17, after Task 33. Task 34 builds them. The lines of Task 33 were "Today’s English. A new translation." and "Today’s spoken English. An update of the American Standard Version of 1901." Arthur read them on the site as a lay reader: a reader who does not know the American Standard Version does not see the difference between the two translations. He asked for the word "literal" in the line of the World English Bible.

The two lines have the same form, so that the reader can compare them: the style of each translation in the words of its publisher, "literary" and "informal, spoken", and then the place of the translation between a literal translation and a thought for thought translation.

Arthur decided the second part of the line of the Berean Standard Bible on 2026-11-17, after Task 34, from the report of Claude Code on the page "Compare Translations" of the publisher. Task 35 builds it. The line of Task 34 was "Today’s English, in a literary style. A new translation." The words "A new translation." are not in the new line: with them, the line is three lines of text in the translation list.

The source of each part of a line:

- "Between literal and thought for thought": the page `https://bereanbibles.com/about-berean-study-bible/compare-translations/` says: "The Berean Bible lies somewhere near the middle of the range from “Word for Word” (Literal) Translations to “Thought for Thought” (Dynamic) Translations." Its chart has the BSB as the first name under "THOUGHT FOR THOUGHT (Dynamic)", next to the ESV, which is the last name under "WORD FOR WORD (Formal)". Claude Code read the page in Task 34 and gave these words in its report. The designer cannot open this page.
- "in a literary style": the page `https://berean.bible/print.htm` says that the text is "the result of a careful translation and styling process to maintain core meanings and produce an English text of high literary quality, effective for public reading, study, memorization, and evangelism." The designer read the page on 2026-11-17.
- "in the text of 1769": `sources/kjv/copr.htm` says "using the standardized text of 1769".
- "thee, thou, believeth": these words are in the King James Version data of the site.
- "in an informal, spoken style" and "A fairly literal translation": the preface of the edition, `https://ebible.org/engwebp/FRT01.htm`, says: "The style of the World English Bible, while fairly literally translated, is in informal, spoken English." The designer read the page on 2026-11-17.
- "Today’s English" and "Older English" are a description of the words that the reader sees. They have no source page. The page of the Berean publisher does not have the words "modern English". The preface of the World English Bible says that the update changed old words to "contemporary equivalents".
- The lines do not have the year 1611. The source files of the site do not have it.
- The line of the World English Bible does not have the American Standard Version. The Sources page does not have it also. `docs/DATA-SOURCES.md` keeps the record.

The line of the Berean Standard Bible of Task 34 did not say how literal that translation is. With "fairly literal" only in the line of the World English Bible, a reader can think that the Berean Standard Bible is not literal. The line of Task 35 corrects this.

### 14.3 The translation list

- Each row shows the name and the short name, as before, and the line of the translation below the name. The line is in the secondary ink color, at 13 px.
- A row is as high as its content. Measured in the sketch: a row with a line of one line of text is 57 px high, and a row with a line of two lines of text is 74 px high. The pop-up of the wide layout is 340 px wide, as before. With the lines of Task 34 and of Task 35, each of the three rows is 74 px high at 1440 px and at 390 px.
- Below the three rows, after a thin line, the list has the row "About the translations" with the sign "›". It is a link to the Sources page. It is 44 px high or more.
- The rules of section 9.7 for the panels do not change.

### 14.4 The section "The three translations" on the Sources page

- It is the first section of the Sources page, before "The Bible text".
- Its words: "The site has three translations of the Bible into English. The translation list in the top bar of a chapter selects one. Here is one verse, 1 Corinthians 13:4, in each translation."
- Then, for each translation in the order of the translation list: the name, the short name, the line of section 14.2, and the words of 1 Corinthians 13:4 in that translation, in the font of the Bible text.
- The words of the verse are those of the site data, with no change. The added word of the King James Version is in italics, as on the reading page. A unit test compares the words on the page with the site data.
- The section writes nothing about the Bible. The verse is the content.

### 14.5 Approved by Arthur, and selected by the designer

- Arthur approved the three lines and the words of the section in 14.4 on 2026-11-17, as Task 33 built them. Then he read the site, and he changed two lines the same day, and the line of the Berean Standard Bible a second time. The three lines of section 14.2 are his decision. The words of the section in 14.4 are approved, with no change.

Selected by the designer, without a decision by Arthur:

- The verse 1 Corinthians 13:4. Arthur saw it in the sketch.
- The sizes and the spaces.

### 14.6 Not decided and not checked

1. The way back. After "About the translations", the reader returns to the chapter with the Back control of the browser. The Sources page has no control that goes back to the chapter.
2. In the King James Version and in the World English Bible, 1 Corinthians 13:4 ends with a comma, because the sentence goes on in verse 5. The section shows the verse as it is.
3. No test on a real phone.

## 15. The map of the places of a book, of 2026-11-17

Arthur decided the direction and the look on 2026-11-17, then the six points of section 15.7, then the page of section 15.8, then the rule of section 15.10. Task 36 in `docs/TASKS.md` is a report on the data. Task 37 builds the map data from section 15.9. Tasks 38 to 40 build the map page from sections 15.8, 15.10, and 15.11: Task 38 the page with its first view, Task 39 the zoom, and Task 40 the line "Where". Where a later section differs from an earlier one, the later section is the rule.

The sketches are in `docs/screenshots/map-design/`: the map of Exodus and of Acts at 1440 by 900 px and at 390 by 844 px, and the line "Where" in "About this book". The sketches are made on the built site of Task 35, with the real data. The page around the map in the sketches is not designed: the top bar is that of the Sources page.

### 15.1 Reason

- Arthur asked on 2026-11-17 for a line "Where" in "About this book", with one link to a map. This is item 1 of `docs/BACKLOG.md`, from 2026-11-13.
- A link to Google Maps does not fit the site: the standard view and the satellite view do not look good.
- Beautiful design is a principle of this project. The map is drawn by the site, in the look of the site, as a map at the back of a printed Bible.

### 15.2 Decided by Arthur

- "About this book" gets a fourth line, "Where", with one link to the map of the book. The line has no words about the book.
- The map shows the places that the book names. It is not a map of where the author wrote the book.
- The place of writing stays in the line "Written". That line has it now for the letters that Paul wrote in prison. Example: Ephesians, "while Paul was in prison in Rome". Arthur asked for this fact, and the site has it there. The designer did not count the books whose line "Written" names a place of writing.
- The look of the sketches: white sea, land in a light paper color, a thin coast line, the rivers and the lakes, and no roads, borders, or satellite picture. The places of the book are in the group color of the book.

### 15.3 The signs of the sketches

- A solid dot: a place with a sure position. An open dot: a place with a position that is not certain. This is the sign of the timeline for an estimate.
- A triangle: a mountain. A name in capitals with spaces between the letters: a region, with no dot. A name in italics, in the font of the Bible text: a sea, a river, or a spring.
- The three places that the book names most have a name in bold.
- A scale bar in miles.
- Below the map: the two signs with their meaning, the number of places, the places that are outside the map, and the credit.

### 15.4 The data of the sketches

- Places: the Bible Geocoding Data of OpenBible.info, `https://github.com/openbibleinfo/Bible-Geocoding-Data`, the files `data/ancient.jsonl` and `data/modern.jsonl`, at commit `7eb18a5` on 2026-11-17. Its page says that the data has a Creative Commons Attribution 4.0 licence, and that its OpenStreetMap data has the ODbL 1.0 licence.
- Coast, rivers, and lakes: Natural Earth, at the scale 1:10 million, from `https://github.com/nvkelso/natural-earth-vector`, at commit `ca96624` on 2026-11-17. Its site says that all versions of its map data are in the public domain.
- The designer read these two statements on 2026-11-17. No licence check is complete, and no record is in `docs/DATA-SOURCES.md`. Task 36 does this.
- The rule of the sketches: a place of a book is a place of `ancient.jsonl` with a verse in that book. Its position is the position of its modern location with the highest score. A score below 500 gives the open dot. The designer selected 500. The data has a different meaning or a better limit possibly: Task 36 reports.
- No person selected a place or a position.
- Numbers of the designer, from the same files: the data has 1,342 ancient places, and 1,285 have verses. Exodus names 33 places, 31 have a position, and 15 of these have a score below 500. Acts names 107 places, all have a position, and 4 have a score below 500. Joshua names 432 places. Five books name no place: Philemon, James, 1 John, 2 John, and 3 John.

### 15.5 What the sketches do not have

- No route. The path of the Exodus and the journeys of Paul are a statement of a person, and the data does not have them. A route needs a source and a decision of Arthur.
- No hills. A map in a printed Bible has shaded hills.
- No places in a city, for example the Beautiful Gate. The sketches leave out the types of place that are a room, a gate, a structure, a field, or a hill.

### 15.6 Not decided and not designed

Status on 2026-11-17: this list is the list of the first sketches. Points 1, 2, 3, 5, 6, and 9 are decided in sections 15.7 to 15.9. Point 4 is decided in section 15.8, and its details are in section 15.10. Points 7 and 8 are as they were. Points 10 and 11 are open.

1. The set of regions. A printed Bible has about ten maps, not 66. The plan is a small set of regions, and each book opens one. Task 36 proposes the set from the data.
2. A book with no place, and a book with one place. Five books have none.
3. A book with very many places, for example Joshua with 432.
4. The phone. At 390 px, the map of Acts shows 28 names of 95. A phone needs a zoom, or a higher map that moves sideways.
5. Where the map page is, its top bar, and how the reader returns to the chapter.
6. The name on the map when the three translations use different names for a place.
7. A region has one point in the data. In the sketches, the name of a region is at that point. Example: the point of Judea is the point of Jerusalem.
8. The coast and the rivers are those of today. Example: the Dead Sea is in two parts. The sketches leave out the canals and the reservoirs.
9. The limit for "not certain".
10. A link from a place name in the text to the map. Not planned.
11. No test on a real phone.

### 15.7 Decided by Arthur on 2026-11-17, from the report of Task 36

The report is `docs/reviews/task-36-map-report.md`. Its step 10 has six proposals. Arthur approved these decisions:

1. The limit for "not certain" is a score of 500. A place with a score below 500 has the open dot.
2. The set of regions is that of step 6 of the report. The rule that gives a book its region is not that of the report. The rule: a book opens the smallest region that holds 90% of its verses that name a place. Reason: with a count of places, one place in one verse moves a book. Example: Matthew names Babylon and Egypt, and the rule of the report gives it the region from Egypt to Persia. With the count of verses, Matthew opens the land of Israel. The designer ran the rule on the data: 14 books change their region.
3. The map leaves out the places that the data puts inside a settlement, by the rule of step 7 of the report. The report counts 50. The map does not use a list of types.
4. The name on the map is the name of the data, with no number, the same in each translation. The cost: the map and the text differ for some places. Example: the map has "Lod", and Acts has "Lydda" in the three translations. The other choice of the report, the name of the selected translation, needs a list of name forms that a person makes.
5. A book with no place has no line "Where": Philemon, James, 1 John, 2 John, and 3 John. A book with one place has the line and a map with that place. Example: Proverbs names Egypt in one verse. Egypt is a region, so its map has one name and no dot.
6. The site keeps the 19 positions that come from an OpenStreetMap node, and it gives a credit to OpenStreetMap on the Sources page and below the map. The designer read a guideline of the OpenStreetMap Foundation, `https://osmfoundation.org/wiki/Licence/Community_Guidelines/Geocoding_-_Guideline`: a single geocoding result is an insubstantial extract with no share-alike duty, and a credit is necessary. The designer is not a lawyer, and no person read the text of the ODbL.

### 15.8 The map page: approved by Arthur on 2026-11-17

Arthur approved this section from the sketches, with five regions and with one dot for each point. The sketches are in `docs/screenshots/map-design/`, with names that start with `page-`. They use the rules of section 15.7, with one difference: the sketch finds the places inside a settlement with a rule of the designer, which gives 54 places and not 50.

1. The address of the map page is that of the book with the word `map`. The top bar has one control at the left, the name of the book with the sign "‹". It returns to the last-read chapter of the book.
2. Wide layout: two columns. The left column, 340 px wide, has the band, the name of the book, "The places of this book", the name of the region, the signs with their meaning, the number of places, the places outside the map, and the credit. The right column is the map, 960 px wide, as high as the window permits.
3. Narrow layout: the same parts, one below the other. The map has the full width. It is 300 px to 520 px high: as high as its region needs, and 520 px at most.
4. The map fills its frame. The region of the book is in the center, and the frame shows more land around it when the frame has a different shape.
5. Zoom: two controls, "+" and "−", at the lower right of the map, each 36 by 36 px. The reader moves the map with a drag. On a phone, two fingers zoom also. At each step of the zoom, the map shows the names that have space. The sketches show a zoom of 3 and of 4.
6. Five regions, not six. In the sketch, the region "the world of the Bible" shows Europe and Africa, and the places of Judah are on top of each other. The site does not have this region. A book that has no region with 90% of its verses opens the region with the most of its verses. The designer computed the five books: Esther 88%, Ezekiel 87%, Jonah 82%, and Nahum 81% of their verses are in the region from Egypt to Persia, and Job 43%.
7. A place of the book that is outside the first view of the map is in the list "outside this map". The list shows 8 names and then the number of the others.
8. The places at one point. Example: Jerusalem, Jebus, and Zion have one point, and a sketch of Joshua shows the name "Jebus" and not "Jerusalem". The rule: one dot for the places at one point, with the name that has the most verses in the book. The rule is for the places with a dot or a triangle. A region and a water have a name and no dot, and they keep their name.

### 15.9 The map data: the rules of Task 37

These rules come from sections 15.7 and 15.8. The details are of the designer. No person selects a place, a position, a name, or a kind: a rule does.

**The five regions.** The boxes are those of step 6 of the report of Task 36. The names are of the designer. Arthur saw three of them in the sketches: "The land of Israel", "Egypt to Persia", and "Rome to Jerusalem".

| Id | Name on the page | Longitude east | Latitude north |
|---|---|---|---|
| `r1` | The land of Israel | 34.0 to 36.7 | 29.4 to 33.7 |
| `r2` | Egypt, Sinai, and Canaan | 29.5 to 37.0 | 27.5 to 34.2 |
| `r3` | Greece and Asia Minor | 20.5 to 31.5 | 35.0 to 42.0 |
| `r4` | Egypt to Persia | 29.0 to 49.0 | 27.5 to 38.5 |
| `r5` | Rome to Jerusalem | 12.0 to 38.0 | 30.0 to 44.0 |

**The places of a book.**

1. A place of a book is an entry of `ancient.jsonl` with one verse or more in that book. The number of verses of a place in a book is the number of its entries in `verses` for that book.
2. The location of a place is the entry of its `modern_associations` with the highest score. If two have the highest score, it is the first of them in the file. The readme of the data says that `custom_lonlat` is a position that the makers of the data made independently when the coordinates come from a commercial source. So the position of the place is the `custom_lonlat` of its location if the location has one, and its `lonlat` if not. If the location has no position, the place has no position. The designer counted 5 places with a `custom_lonlat`. Arthur did not decide this rule: the designer added it on 2026-11-17, for the rules of use.
3. A place with a score below 500 is "not certain".
4. The map leaves out a place that the data puts inside a settlement, by the rule of step 7 of the report.
5. The name is the `friendly_id` of the place with no number at its end.
6. The kind of a place comes from its `types`, by the first of these rules that applies:
   - "water": it has the type "body of water", "river", "spring", or "wadi", and it does not have the type "settlement".
   - "region": it has the type "region" and not the type "settlement", or it has the type "people group".
   - "mountain": it has the type "mountain", "mountain range", or "hill".
   - "place": each other place.
7. Decided by Arthur on 2026-11-17, from the built page of Task 38: the map data leaves out the places with the name "East", "North", or "South". The data has five: East, North, South 1, South 2, and South 3. They are in no list and in no count. Reason: the name is a direction and not a place. The data says of East: "this isn’t necessarily depicting a specific location". On the built map of Matthew, the name "EAST" was near the Jordan, and "South" was in the list of the places outside the map. This is the one exception to the rule that no person selects a place. The designer looked at the 122 names of the kind "region" in the book files and found no other name of this type. The designer computed the result: 13 books lose one or two places, and no book changes its region. Task 38b builds the data again.

**The region of a book.** Use the places of the book with a position. Include the places inside a settlement: without them, Nehemiah moves from the land of Israel to the second region, because most of its places are gates of Jerusalem. A place is in a region if its position is in the box, with the limits. The area of a region is its width in degrees, times the cosine of its middle latitude, times its height in degrees. The book opens the smallest region that holds 90% or more of the sum of the verses of these places. If no region does, the book opens the region that holds the most of that sum.

The result of the designer, from the same files:

| Region | Books |
|---|---|
| `r1` | 15: Joshua, Ruth, 1 Samuel, 2 Samuel, 1 Chronicles, Nehemiah, Ecclesiastes, Song of Solomon, Lamentations, Obadiah, Matthew, Mark, Luke, John, 2 Peter |
| `r2` | 14: Exodus, Leviticus, Numbers, Deuteronomy, Judges, 1 Kings, Psalms, Proverbs, Joel, Amos, Haggai, Malachi, Hebrews, Jude |
| `r3` | 7: Ephesians, Philippians, Colossians, 1 Thessalonians, 2 Thessalonians, 1 Timothy, Titus |
| `r4` | 18: Genesis, 2 Kings, 2 Chronicles, Ezra, Esther, Job, Isaiah, Jeremiah, Ezekiel, Daniel, Hosea, Jonah, Micah, Nahum, Habakkuk, Zephaniah, Zechariah, Galatians |
| `r5` | 7: Acts, Romans, 1 Corinthians, 2 Corinthians, 2 Timothy, 1 Peter, Revelation |
| none | 5: Philemon, James, 1 John, 2 John, 3 John |

Five books have no region with 90%: Esther, Job, Ezekiel, Jonah, and Nahum. Each opens `r4`.

**The coast, the rivers, and the lakes.**

1. The map fills its frame, so the frame shows land outside the box of the region. The frame of the page has a ratio of width to height from 0.75 to 2.0. The data box of a region is the smallest box with the same center that holds the first view at each ratio in this range, with 0.2 degrees more on each side. With `c` the cosine of the middle latitude, `w` the width of the box times `c`, and `h` its height: the data box has the width `max(w, 2.0 × h) ÷ c` and the height `max(h, w ÷ 0.75)`, before the 0.2 degrees.
2. Land: `ne_10m_land` and `ne_10m_minor_islands`. Lakes: `ne_10m_lakes`, with no feature of the class "Reservoir". Rivers: the features of the class "River" of `ne_10m_rivers_lake_centerlines`, with no name that has "Canal" or "Channel". Each river keeps its `scalerank`.
3. No simplification. The reader can zoom in, and a simplification that the eye does not see in the first view is clear after a zoom.
4. The numbers of the designer for the five data boxes, with no margin and with a different file format: approximately 5,000, 10,000, 37,000, 54,000, and 107,000 bytes with gzip.

**The credit.** The Sources page gets a section for the places data, OpenStreetMap, and Natural Earth when the data files go on the site, before the map page is there. The licence of the places data asks for a credit and for a statement of the changes.

Decided by Arthur on 2026-11-17, from the report of Task 37: the Sources page names the Open Database License and has no link to its text. The copyright page of OpenStreetMap asks for a direct link to the licence from a person who distributes its data "in data form". The attribution guideline of OpenStreetMap says that a group of geocoding results does not need a credit attached to it. 19 positions of the book files come from OpenStreetMap. No person on the project read the text of the licence.

### 15.10 The map on the page: approved by Arthur on 2026-11-17

Arthur approved the priority rule of item 2 and the changes of items 4, 6, and 7, from the new sketches. Item 5 is a value of the designer. Arthur saw the words of item 8 in the first sketches.

The designer found two defects in the sketches of section 15.8 and made new sketches. They are in `docs/screenshots/map-design/`, with names that start with `page2-`: Acts at two sizes, Joshua with and without zoom, Matthew, and Ezekiel.

1. The defect: in the first sketches, each dot keeps its space, and then the names get the space that stays. A place with many small places around it gets no name. Example: Matthew names Jerusalem in 15 verses, and the sketch of Matthew by this rule has no name "Jerusalem". The phone sketch of Acts has no name "Rome".
2. The priority rule: the map takes the places in the order of their verses in the book, most first. A place gets its dot and its name if they do not touch a dot or a name that is there. A place whose dot would be on a dot or below a name is not shown at this zoom. A zoom shows it. The first view of Joshua then shows 87 dots, not 312, and the first view of Matthew shows "Jerusalem".
3. The cost: the first view does not show a dot for each place. The line "421 are on this map" stays true for the map with its zoom.
4. The zoom controls move to the upper right of the map. At the lower right, they are on Jerusalem in the phone map of Acts.
5. Each step of the zoom doubles the scale. The last step is the first one where one mile is 20 px or more.
6. Two colors change for the contrast of 4.5 to 1 that the site keeps for text. The names of the waters are `#4a6f84`, not `#6f8fa0`. The name of a region that is not certain has the secondary color in the weight 400, not a lighter color.
7. Two sentences more below the counts, when they apply: the places inside a city that the map leaves out, by name, and the places with no position, by name. Example: Acts names 107 places, 100 are in the first view, 5 are outside it, and 2 are inside a city.
8. The line "Where" in "About this book" has one link, "The places of this book ›".
9. Known limits. At a large zoom, the coast and the lakes of Natural Earth are lines with clear corners: the data is made for the scale 1:10 million. A finer coast needs a new source. The page has no list of the places for a reader who cannot see the map. No test on a real phone.

### 15.11 The map page: the rules of Tasks 38 to 40

These rules give the details of sections 15.8 and 15.10. They are of the designer, from the script of the sketches. The sketches with names that start with `page2-` show the result.

**The address and the bar.**

1. The address is `#/book/<book id>/map`. The title of the browser tab is "Places of", the name of the book, and the name of the site. Example: "Places of Acts · Bible Wall".
2. The bar is 52 px high, with the look of the top bar. It has one control at the left: the sign "‹" and the name of the book. It opens the book as the wall does: at the last-read chapter, or at chapter 1.
3. An address of a book with no place shows the bar and one sentence. Example: "Philemon names no place." An address of no book shows the page of a book that the site does not have, as the reading page does.

**The parts of the page.** In this order: the band of the group, the name of the book as the reading page shows it, the heading "The places of this book", the line "Map:" with the name of the region, the map, the three signs with their meaning, the counts, and the credit.

1. The three signs, in the group color: a solid dot with "A place that the book names", an open dot with "The position is not certain", and a triangle with "A mountain or a hill".
2. The counts. "On this map" means in the first view. A list of names has the order of the data file of the book. A list shows 8 names at most, and then ", and 3 more." with the number of the other places: the places of the list that the names shown do not stand for. Then the numbers of a sentence add up. A name that is in a list two times shows one time, and the number of the sentence stays the number of the places. The data has different places with one name. Example: Joshua has three places with the name "Hazor".
   - "Acts names 107 places. 100 are on this map." For one place: "Proverbs names 1 place. It is on this map."
   - If places are outside the first view: "5 places are outside this map: Haran, Mesopotamia, Babylon, Chaldea, Ethiopia." For one: "1 place is outside this map: Egypt."
   - If the file has places inside a settlement: "2 places are inside a city, and the map does not show them: Beautiful Gate, Solomon’s Portico." For one: "1 place is inside a city, and the map does not show it: Uzza."
   - If the file has places with no position: "The data has no position for 2 places: Hobah, Kedesh." For one: "The data has no position for 1 place: Hobah."
   - The names in these examples are examples. The numbers and the names come from the data.
   - The lists `inSettlement` and `noPosition` of a book file have the order of the places of the file: the most verses first. The designer compared the 61 book files of Task 37 with a script of the designer: each field agrees.
3. The credit: "Places: OpenBible.info. Coast and rivers: Natural Earth. Some positions: © OpenStreetMap contributors." The three names are links, to the same addresses as on the Sources page.

**The layout.**

1. The frame of the map has a ratio of width to height from 0.75 to 2.0. If a rule below gives a height outside this range, the height is the nearest limit.
2. Wide layout: the text column is 340 px wide and starts 80 px from the left. The map starts 40 px to the right of it and is 960 px wide at most, with 20 px to the right of it. The space at the left of the text column is 80 px, or half of the free space if that is more. The free space is the width of the window minus 1,340 px. So the two columns are in the center from a window of 1,500 px, and the space does not jump at a width. The first rule of the designer put the columns in the center above 1,440 px, and the space at the left went from 80 px to 50 px at 1,441 px. The map starts 28 px below the bar, and its height is the height of the window below the bar minus 56 px. The text column scrolls with the page if it is higher than the window.
3. Narrow layout: the text parts have the margins of the reading page. The map has the full width of the window. Its height is its width divided by the ratio of its region, but not more than 62% of the height of the window, and not less than 300 px. Example at 390 by 844 px: Joshua 520 px, Acts 300 px.
4. The ratio of a region is its width in degrees, times the cosine of its middle latitude, divided by its height in degrees.

**The drawing.**

1. The projection: x is the longitude times the cosine of the middle latitude of the region, and y is the latitude. The first view has the box of the region in its center, as large as the frame permits. The frame shows the land around the box.
2. The sea is white. The land is `#f4f1eb`, with a coast line of 0.9 px in `#cfc8bb`. The rivers are lines of 1.1 px in `#a9c0cc`. The lakes are white, with a line of 0.9 px in `#a9c0cc`. The lines keep their width at each zoom. The frame has a line of 1 px in the color of the lines of the site, in the wide layout on its four sides and in the narrow layout above and below.
3. The rivers with a `scalerank` of 6 or less show always. The other rivers show when one degree of latitude is 80 px or more.
4. A dot has a radius of 3.5 px in the wide layout and 3 px in the narrow layout. A solid dot has the group color and a white line of 1 px. An open dot is white, with a line of 1.4 px in the group color. A triangle is 3 px wider than the dot and 2 px higher, with its center on the position: 10 by 9 px in the wide layout, and 9 by 8 px in the narrow layout. It is solid if the position is sure, and white with a line in the group color if not. The list of the signs shows the triangle in this size. In the priority rule, a triangle has a radius of half its width: 5 px in the wide layout, and 4.5 px in the narrow layout. So the distance rule for two marks uses the sum of their two radii plus 2 px, and the name of a mountain is 5 px from the edge of the triangle. Task 38 built a triangle with the size of the dot, which is too small beside the dots.
5. The names. A name has no edge. The coast line, the river lines, and the lines of the lakes do not show below a name: each line stops at the box of the name, which is 2 px wider at the left and at the right, with round corners of 3 px. The color of the land and of the water below a name does not change. Arthur decided this on 2026-11-17 from four versions on the built page, in `docs/screenshots/map-design/halo-compare-acts.png`: it is version 4. Reason: the first rule gave each name a white edge, so that a line does not cut a name. On the land, the edge was a white mark around each name. The build made it 3 px on each side, and the sketches had 1.5 px.
   - A place and a mountain: Inter, 12.5 px in the wide layout and 11 px in the narrow layout, weight 500, in the ink color. If the position is not certain, in `#6b6b6b`. The three places with a dot or a triangle that the book names most are 1 px larger, in the weight 700, but only a place that the book names in 3 verses or more. The limit of 3 verses is from the built page of Task 38b: in Daniel, Dura with 1 verse was bold, and in Exodus, Baal-zephon with 2 verses was. With the limit, a short letter has no bold name. Task 38 built this for the dots only: in Exodus, Mount Sinai with 12 verses was not bold, and Baal-zephon with 2 verses was.
   - A region: capitals, Inter, 10.5 px and 9.5 px, weight 600, 1.6 px between the letters, in `#6b6b6b`. If the position is not certain, weight 400.
   - A water: Lora italic, 13.5 px and 12 px, in `#4a6f84`.
   - Reason for `#6b6b6b` and `#4a6f84`: a contrast of 4.5 to 1 or more on the land color and on white. The designer computed 4.73 and 4.78 on the land color.
6. The scale bar is at the lower left, 14 px from the edges. Its length is 5, 10, 25, 50, 100, 200, 300, 500, or 1000 miles: the first of these that is 50 px or more. One degree of latitude is 69.09 miles.

**Which places show: the priority rule.** The site computes this one time for each scale, for the whole first view. A move of the map does not change it.

1. First, the places at one position. Of the places with a dot or a triangle that have the same position, only the one with the most verses stays. Of the places that have the same name and the same position, of the same kind or of different kinds, only the one with the most verses stays. Example: Joshua has a region "Galilee" and a place "Galilee" at one position, and the region has more verses, so the map shows the name of the region and no dot. The others do not show at any zoom. If two have the same number of verses, the first in the file stays. The second rule is from the report of Task 37: the data has a name two times at one position in 24 cases. Example: Exodus has "Red Sea" two times at one position, and without the rule the map shows the name two times.
2. Take the places in the order of the file: the most verses first.
3. A place with a dot or a triangle does not show at this scale if its center is nearer than two radii plus 2 px to the center of a dot that shows, or if its dot touches a name that shows.
4. If it shows, it gets its name at the first of these positions that is free: right, left, above, below, upper right, lower right, upper left, lower left. The name is 5 px from the edge of the dot. If no position is free, the dot shows with no name.
5. A region gets its name at the first of these positions that is free: on its point, above, below, right, left. A water: on its point, above, below. If no position is free, the name does not show at this scale.
6. A position is free if the name, with 2 px around it, is in the first view and touches no dot that shows and no name that shows. In the first view with no zoom, the name must not be below the zoom controls or the scale bar. After a zoom, the controls and the scale bar can cover a name, and the reader moves the map.
7. The site measures the width of a name in the browser. The script of the sketches used an estimate, so the built page can differ from the sketches in small ways.

**The switch for the places that are not certain, Task 39b.** Decided by Arthur on 2026-11-17: the first view of Joshua is too full. The comparison is `docs/screenshots/map-design/joshua-toggle-compare.png`.

1. The switch is one line below the line "Map:", above the signs: the words "Places that are not certain" at the left, and a switch at the right. In the wide layout, the line is as wide as the text column. In the narrow layout, it has the margins of the text, so the reader sees it with the map and does not scroll. Arthur decided this on 2026-11-17 from four designs, in `docs/screenshots/map-design/switch-options-desktop.png` and `switch-options-phone.png`: it is design D.
   - The switch is 38 px wide and 22 px high, with round ends, and a white circle of 18 px that is at the right when the switch is on and at the left when it is off. On: the group color of the book. Off: `#8e8e93`, which has a contrast of 3 to 1 or more on white.
   - The words have the ink color, Inter, 15 px, weight 500.
   - The full line is the control. For a screen reader it is a switch with the name "Places that are not certain". It has the focus ring of the site.
   - The circle moves in 120 ms, and with no animation when the reader asked for less motion.
   - The first design, built in Task 39b, was a line of text with the word "on" or "off", below the signs, with the look of the echo links switch. Arthur needed 2 minutes to find it: it did not look like a control.
2. The first state is "on": the places show. Reason: with the switch off, the first view of Exodus has 2 dots.
3. The browser keeps the state, as it does for the red letters. The key is `bible-map-uncertain`. The state is the same for each book.
4. Only a book with a dot or a triangle that is not certain has the switch.
5. With the switch off, a place with a dot or a triangle whose position is not certain is not on the map at any step: no dot, no triangle, and no name. The site takes these places out first, and then it uses the rules of "Which places show". A water and a region stay on the map always. Arthur decided this on 2026-11-17, from the built page of Task 39c. Reason: a water and a region have no open sign on the map. With the first rule, the switch took away the name "Red Sea" in Acts, and a reader did not know why. The sign of the switch in the list is the open dot.
6. With the switch off, one sentence more follows the first sentence of the counts: "194 of them have a position that is not certain, and the map does not show them." For one: "1 of them has a position that is not certain, and the map does not show it." The number is the number of such places in the first view: the places with a dot or a triangle only.
7. The numbers of the designer, from the built page of Task 39c with the data of these places removed, at the first view with the switch off. At 1440 by 900 px: Joshua 67 dots and 62 names, Exodus 1 and 16, Acts 43 and 60. At 390 by 844 px: Joshua 46 and 41, Exodus 1 and 15, Acts 23 and 29. The number of the sentence: Joshua 188 and 188, Exodus 11 and 11, Acts 3 and 2. The numbers of the first rule, which hid the waters and the regions also, were: Joshua 67 and 61, and 46 and 41, Exodus 2 and 14, and the sentence had 194, 193, 15, 15, 4, and 2.
8. What "not certain" means: the text of the book names the place, and the sources of the data do not agree on where it was. Example: Acts 7:30 names Mount Sinai. The data has 14 proposals for the mountain, and the best one, Jebel Musa, has a score of 465, below the limit of 500.

**The zoom, Task 39.**

1. Two controls at the upper right of the map, 12 px from the edges, each 36 by 36 px, with 4 px between them: "+" above "−". The names for a screen reader are "Zoom in" and "Zoom out". Each step doubles the scale, with the center of the view fixed. The last step is the first one where one mile is 20 px or more. A control that can do nothing is off.
2. The reader moves the map with a drag. The view stays in the first view: the reader cannot move to a part that the first view does not show.
3. On a touch screen, two fingers zoom, and the map goes to the nearest step when the fingers lift. In the first view with no zoom, a drag with one finger scrolls the page. After a zoom, it moves the map.
4. The mouse wheel scrolls the page and does not zoom.
5. With the keyboard: the map takes the focus, the arrow keys move it by 80 px, and the keys "+" and "−" zoom.
6. A change of the zoom has no animation when the reader asked for less motion.
7. A change of the size of the frame keeps the step of the zoom, or the last step of the new frame if that is lower, and it keeps the point at the center of the frame. The designer decided this on 2026-11-17 from the report of Task 39. Reason: a phone changes the height of the window when its address bar hides or shows, and a return to the first view at that moment takes the map away from the reader.
8. Built in Task 39, and correct: a key with Ctrl, Cmd, or Alt goes to the browser and not to the map, and the map has the role description "map" for a screen reader.
9. A double click on the map zooms in one step, and the point below the pointer stays where it is. On a touch screen, a double tap does the same: two taps at one point in 300 ms. At the last step, a double click does nothing. Arthur decided this on 2026-11-17. Reason: the controls zoom at the center of the view. In Acts, the center of the region is open sea, and the third step shows one name.

**The approval.** Arthur reviewed the built map page on 2026-11-17, at commit `87d16da`, and approved it. Task 40 adds the line "Where" with the link.

**Not in these tasks.** A link from a place name in the text to the map. A list of the places for a reader who cannot see the map. A route. A finer coast.

## 16. The font Inrond of 2026-11-17

Arthur decided this section on 2026-11-17. Task 41 in `docs/TASKS.md` builds it. Where an older section names Inter, this section makes it Inrond. Lora stays the font of the Bible text.

### 16.1 Reason

- Arthur wanted the sans-serif text of the site to have corners that are rounded a small amount. The band has round corners of 3 px from section 7.4, and the letters of the wall had sharp corners.
- He first made a proof of concept of his own, "Langham Sans POC": five letters of Inter Bold with round corners. It had only five letters, and it changed the diagonal of the N.
- Inrond is a published font, made from Inter, with an axis for the roundness of the corners. It has all the characters and all the weights of Inter. Its rule rounds the ends of strokes and the outer corners only. The joins and the counters stay as in Inter.

### 16.2 Decided by Arthur on 2026-11-17

1. The font is Inrond 1.0, from `https://github.com/Hairline-UI/inrond`, at a roundness of 20 of 100. Arthur selected 20 from the two sheets in `docs/screenshots/font-design/`. They show the wall in Inter and in Inrond at a roundness of 10, 20, and 35. Arthur did not select 10, 35, or "keep Inter".
2. The sizes that Arthur looked at:
   - `wall-roundness-1440.png`: the first two columns of the wall at 1440 by 900 px, at a pixel density of 2.
   - `wall-roundness-390.png`: the wall at 390 by 844 px, at a pixel density of 3.
   - Before the sheets: a comparison page with "GENESIS" at 76 px, "EN" at 150 px, and "GENESIS · Genesis 1:1" at 20 px. At 20 px, the designer saw no difference from Inter at a roundness of 10, 20, or 35.
3. The name of the font on the site is "Inrond". Arthur did not want a new name for a copy of Inrond. Section 16.5 has the licence facts.
4. Inrond is in each place that uses Inter before Task 41: the wall, the headings, the bands, the controls, the top bar, the pop-up, the Reference section, and the map. The site has one sans-serif font.
5. The weights are 300, 400, 500, 600, 700, and 800, the six weights of Inter on the site before Task 41. Upright only. Each file has the same characters and the same layout features as the matching file of `@fontsource/inter` 5.3.0.
6. The site uses files made for it (option A), not the published variable file of Inrond (option B). Reason: no published file of Inrond has a roundness of 20, and the published Latin variable file is 263,300 bytes. Section 16.6 has the numbers.
7. The font files go in `src/fonts/`. The site does not keep the package `@fontsource/inter`. While the font loads, and if it does not load, the system font of the fallback list shows.
8. The script that makes the files goes in `scripts/fonts/`, as a record. The build of the site does not run it.

### 16.3 How the files are made

- Source file: `Inrond[ROND,opsz,wght].ttf`, from the repository `Hairline-UI/inrond`, at the reference `v1.0`, read on 2026-11-17. 2,453,556 bytes. SHA-256 `8075515a0e237e6bd7991714c49e79dfc82eff8938a56b4aee7affc1542d4c0f`.
- Its name table says "Version 1.000; based on Inter 4.1". Its axes: `opsz` 14 to 32, `wght` 100 to 900, `ROND` 0 to 100. It has 2,937 glyphs and 2,852 characters.
- The values for each file: `ROND` 20 and `opsz` 14. The weight is the weight of the file.
- Reason for `opsz` 14: the files of `@fontsource/inter` are the text design of Inter. With the optical size set by the browser, the book names on the wall were 1 to 3.5% narrower than in Inter, and they did not fill their columns. With `opsz` 14, the widths are the same. The designer measured this on the public site on 2026-11-17.
- The tools: fontTools 4.67.0 with the module brotli. For each weight, the script fixes the three axes. Then it cuts the font to the characters of the matching Latin file and Latin Extended file of `@fontsource/inter` 5.3.0, and keeps only the layout features of those files: `calt`, `ccmp`, `dnom`, `frac`, `locl`, `numr`, `pnum`, `tnum`, `kern`, `mark`, and `mkmk`. The files have no hinting.
- The name table: the family name is "Inrond", and the style name is the name of the weight, for example "ExtraBold". The copyright line (name 0), the short licence notice (name 13), and the licence address (name 14) are those of Inrond. The version line (name 5) adds "Inrond 1.0 with ROND 20 and opsz 14, cut to latin and latin-ext".
- The script is `build_font.py`. Its arguments: the source file, the folder `files` of `@fontsource/inter` 5.3.0, the output folder, and the family name "Inrond".

### 16.4 The files

The designer put the files in `resources/fonts/task-41/` on 2026-11-17. That folder is not in git. `SHA256SUMS.txt` in the same folder has the SHA-256 of each file.

| File | Bytes | SHA-256 |
|---|---|---|
| `inrond-latin-300-normal.woff2` | 25,912 | `0730ce3fcb98a11baf41f11a07724b308b9ba3bb3c2fa61c6031448c1a161bb4` |
| `inrond-latin-400-normal.woff2` | 25,576 | `7bbedfde3782d0c13acbb7ecb6b4cbd37ce3f41b748d0ad0591667062d0cabd0` |
| `inrond-latin-500-normal.woff2` | 26,592 | `ccdd587678ff3f1a460c0c8af5cee5f8e1d69780f157a0e99e7ef0455c6ab4fb` |
| `inrond-latin-600-normal.woff2` | 26,760 | `2a1b99422c0894cc86538365919be74903ff7872a7f2516dad643a08cba8a96f` |
| `inrond-latin-700-normal.woff2` | 26,924 | `7ce6d65790945b4d4871509e0ae367a6bff9115dbdb2d33968cec4317eab0514` |
| `inrond-latin-800-normal.woff2` | 26,992 | `fba22e8b54c50fb3260d0f9ff8005cd324f0f06b40d14944dfb5e24d44dc6653` |
| `inrond-latin-ext-300-normal.woff2` | 40,676 | `fc3be9418e6c8ab5c2aef529326246c21b0cec3364bd36787909aff09607bdd7` |
| `inrond-latin-ext-400-normal.woff2` | 39,248 | `a0ec1d39142a14735d4a23fdc1524a19b7cfa5e4ee49e78ebea5a2f3782ee7cb` |
| `inrond-latin-ext-500-normal.woff2` | 41,528 | `accb43feae1b0d466358bcddcea1dc8e1000786c4eb5f6ebbffecaeb1d5c5693` |
| `inrond-latin-ext-600-normal.woff2` | 42,008 | `91be3119ac14d21c51f6b28bb0bf72c6b6586e1f99f6be498b9d6d2fe3eb4781` |
| `inrond-latin-ext-700-normal.woff2` | 42,460 | `52428ff3899b0a82f3c3fbee8db5ad0137cb2ce83f8bde7cf558ee1ed9fb4852` |
| `inrond-latin-ext-800-normal.woff2` | 42,352 | `9461b12339eb412c48b21f7c654f4dd77aa7c438b9cf2f3450539fad68a7e778` |
| `OFL-inrond.txt` | 4,422 | `9d5dae427f6da313c066c2fc9a6954c6921f12275f370e7f496a4d8693d1eb33` |
| `build_font.py` | 4,067 | `696824e5faeb2ae8b6b48a457831cada2492beb1abb21b5b6346541ca33a2b2f` |
| `Inrond[ROND,opsz,wght].ttf` | 2,453,556 | `8075515a0e237e6bd7991714c49e79dfc82eff8938a56b4aee7affc1542d4c0f` |

- `OFL-inrond.txt` is the file `OFL.txt` of the repository `Hairline-UI/inrond` at `v1.0`, with no change.
- The source file is in the folder so that the script can run again. The site does not use it.

### 16.5 The licence

The designer read `OFL.txt` of Inrond and `LICENSE.txt` of Inter on 2026-11-17.

- Both are the SIL Open Font License, Version 1.1.
- The copyright lines of Inrond: "Copyright 2026 The Inrond Project Authors" and "Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)". Apart from its first line, the Inrond file is the same as the Inter file.
- Neither file names a Reserved Font Name.
- The files of the site are a "Modified Version" in the words of the licence: the script changes the axes, removes characters, and changes the format.
- What the licence asks of a changed copy:
  1. It must not be sold by itself.
  2. Each copy must contain the copyright notice and the licence. The site serves `public/licenses/OFL-inrond.txt`. Each font file also keeps the copyright line and a short licence notice in its name table.
  3. It must not use a Reserved Font Name. The licence files name none.
  4. The names of the copyright holders and the authors must not promote the changed copy, except to acknowledge their work. The credit on the Sources page only acknowledges.
  5. It must be distributed under this licence only.
- The README of Inter says that "Inter" is a Reserved Font Name of Rasmus Andersson. The licence file of Inter does not name it. The site does not use the name "Inter" for a font, so the difference has no effect here.

### 16.6 Compared with Inter

The designer compared each file with the matching file of `@fontsource/inter` 5.3.0, with fontTools, on 2026-11-17.

- Characters: the same. 230 in each Latin file, 733 in each Latin Extended file.
- Advance widths: the same for each character, with one exception. At weight 700, `"`, `2`, and U+0323 in the Latin file, and U+01BB, U+0264, U+029C, U+0323, and U+1EFB in the Latin Extended file, differ by 1 unit of 2,048 em. At 13 px, that is about 0.006 px.
- Glyphs: 518 in each Latin file of both fonts. 872 in each Latin Extended file of Inrond, against 879 in Inter.
- The version of Inter: the files of `@fontsource/inter` 5.3.0 say "Version 4.001;git-66647c0bb". Inrond says "based on Inter 4.1".
- Bytes, woff2. A woff2 file is already compressed, and gzip makes it no smaller.

| | Inter, `@fontsource/inter` 5.3.0 | Inrond, files of section 16.4 |
|---|---|---|
| Latin files, weights 300 to 800, each | 23,664 to 24,452 | 25,576 to 26,992 |
| The three Latin files that the wall downloads: 500, 700, 800 | 73,028 | 80,508 |
| All 12 files | 360,596 | 407,028 |
| Published Inrond, Latin variable file, option B | | 263,300 |

- The rounded corners add points to the outlines, so the files are about 10% larger.
- The weights that the wall downloads are 500, 700, and 800. The first text of this section said 400, 500, 700, and 800, with 96,692 and 106,084 bytes. The first run of Task 41 measured the wall on the local build and on the public site: no visible text of the wall uses the weight 400.
- The wall with the files of section 16.4: the designer rendered the wall from the public site at 1440 by 900 px and at 390 by 844 px. It looked the same as the approved sheets. Each book name filled its column within 0.14 px, the same as with Inter.

### 16.7 Selected by the designer, without a decision by Arthur

- Only woff2 files, with no woff file. The package `@fontsource/inter` also had woff files.
- `font-display: swap` and the `unicode-range` values of `@fontsource/inter` 5.3.0, as before.
- The names of the files.
- The words of the credit on the Sources page and in section 6 of `docs/DATA-SOURCES.md`. Task 41 has them.
- Task 41 removes `public/licenses/OFL-inter.txt`. The copyright line of Inter is in `OFL-inrond.txt` and in each font file. Task 17 removed the licence files of the fonts that the site stopped using, by the same rule.

### 16.8 Not decided and not checked

1. The designer could not check which commit the reference `v1.0` of `Hairline-UI/inrond` points to. The file list of jsDelivr for version 1.0 gives other sizes: 2,303,152 bytes for the variable file and 242,308 bytes for the Latin variable file, against 2,453,556 and 263,300 from GitHub. The approved sheets and the files of section 16.4 use the files from GitHub.
2. The kerning of Inrond was not compared with the kerning of Inter. The fit of the wall names suggests that it is the same.
3. Which weights the reading page, the Reference section, and the map page download. Task 41 measures this.
4. Safari, an iPhone, and an Android phone. The designer used Chrome only.
5. Inrond has known issues from its README: the corners are made by a rule, not by hand, and some joins of a cap and a curve change direction by a few degrees. The designer saw none at the sizes of section 16.2.

### 16.9 Checked by a second chat on 2026-11-17

The chat that wrote sections 13 to 15 checked this section and Task 41 before the first run of the task. In section 16, "the designer" is the chat that made the font files.

1. The 15 files of `resources/fonts/task-41/` agree with `SHA256SUMS.txt` and with the table of section 16.4.
2. Point 1 of section 16.8 is solved in part. The reference `v1.0` of `Hairline-UI/inrond` is a tag that points to the commit `5e6b991dbec38bd184377cf661205a02c4d0b6ec`. At that commit, `fonts/variable/Inrond[ROND,opsz,wght].ttf` has 2,453,556 bytes and the SHA-256 of section 16.3, and `OFL.txt` has the SHA-256 of `OFL-inrond.txt`. The different sizes in the file list of jsDelivr are not explained.
3. Section 16.6, with fontTools: for each of the 12 files, the characters, the layout features, and the units of the em are the same as in the matching file of `@fontsource/inter` 5.3.0. The advance widths are the same, with the 3 and the 5 exceptions of 1 unit at weight 700 that section 16.6 names. The sums of bytes are 407,028 and 360,596 for the 12 files.
4. Point 2 of section 16.8, the kerning. In Chrome, the width of a text is the same in Inter and in Inrond for each text that the chat measured: the 66 book names in capitals at weight 800, the 1,046 names of the map data at the weights 500 and 700 and in capitals at weight 600, and the 509 texts of the introductions at weight 400. The README of Inrond says that the advance widths and the kerning are those of Inter at each roundness.
5. The characters. The chat searched 210 files for a character that is not in the two character sets of the font files: the book list, the introductions, the periods, the dates, the quotation pairs, the map data, the link data, and the source code. It found none. The Bible text is in Lora and was not part of the search.
6. The licence. The first lines of `OFL-inrond.txt` are the two copyright lines of section 16.5, and the file names no Reserved Font Name. The file `LICENSE.txt` of Inter names none. The README of Inter says: "Inter" is a Reserved Font Name by Rasmus Andersson. Each font file has the family name "Inrond", the copyright line, a short licence notice, and the licence address in its name table.
7. Not checked by the second chat: the two sheets against the files, the script `build_font.py`, and the look of the font on a real page. The chat is not a lawyer.

### 16.10 The fallback list, decided by Arthur on 2026-11-17

The first run of Task 41 stopped at a test of the task: with the font files stopped, 21 book names of the wall were wider than their columns, and 39 were narrower.

1. The defect is older than Inrond. It was on the site with Inter. In three places, the code measures a name on a canvas with a font name that has no fallback list: the wall, the timeline, and the map. The CSS of the page has a list.
2. What a reader sees when the font files do not load, from the build of Task 40 with Inter, with the font files stopped in the browser of the second chat:
   - The wall: the names do not fill their columns.
   - The timeline: "Genesis" is measured at 46 px and shown at 60 px.
   - The map: the names do not touch, and they show in a serif font, not in the system font of the other text.
3. The decision: the font that measures a name has the same list of font families as the CSS of the text that it measures. The map uses `Inrond, system-ui, sans-serif` for its names and its scale label. With Inrond loaded, nothing changes: the map records of Task 41 must stay the same.
4. Arthur did not select these options: a correction of the wall only, and a change of the test with no change of the code.
5. This is the one change of Task 41 that is more than the name of the font. Step 13a of the task has it.

### 16.11 Task 41 as built, checked on 2026-11-18

Claude Code completed Task 41 in commit `be05090`. The second chat ran the build in a browser at 1440 by 900 px and at 390 by 844 px.

1. The font files of the build are the same, byte for byte, as the files of section 16.4.
2. The wall, the headings, the bands, the controls, and the map show in Inrond. The Bible text shows in Lora. The browser downloads no file of Inter.
3. The wall downloads the weights 500, 700, and 800.
4. The numbers of dots and names of the map for Acts, Joshua, and Matthew are the same as before the task.
5. With the font files stopped: each book name of the wall fills its column within 0.13 px, the timeline measures and shows each name with the same width within 0.01 px, and the map names do not touch and have the system font.
6. Three sentences about the licence were not exact, from the accuracy review of Task 41. This section and section 6 of `docs/DATA-SOURCES.md` are corrected. Name 13 of each font file is a notice of 145 characters, not the text of the licence. Condition 5 of the licence is for the fonts "modified or unmodified". Condition 2 permits the metadata fields only if the user can easily view them. The site meets condition 2 with the licence file.
7. The accuracy review gave one more point with no change: the credit on the Sources page does not say that the optical size is fixed at 14 and that the files are static. The credit says nothing false.

## 17. The line "Video" in "About this book", of 2026-11-18

Arthur decided this section on 2026-11-18, from renders, in two steps: first the line, and then the credit of section 17.3, after Claude Code read the terms of BibleProject. Section 17.10 has that step. The renders are in `docs/screenshots/video-design/`. `video-line-desktop-1440.png` and `video-line-phone-390.png` show the line with the credit in Mark, Matthew, and 2 Kings. `space-desktop-1440.png` and `space-phone-390.png` show the space of section 17.7, with the line as it was before the credit. The renders are a sketch on the built site of Task 41. Each link in a render goes nowhere or to the first page of a site, not to a video. Task 42 in `docs/TASKS.md` builds this section.

### 17.1 Reason

- Arthur asked on 2026-11-18 for links in "About this book" to the overview videos of BibleProject on YouTube: generally one video for each book.
- He gave two playlists of the channel BibleProject:
  - Old Testament: `https://www.youtube.com/playlist?list=PLH0Szn1yYNeeVFodkI9J_WEATHQCwRZ0u`, 41 videos.
  - New Testament: `https://www.youtube.com/playlist?list=PLH0Szn1yYNecanpQqdixWAm3zHdhY2kPR`, 32 videos.
- The designer read the two playlists on 2026-11-18, in a browser on Arthur's computer. The 73 videos are these:
  - 2 videos are a summary of a testament, not of a book.
  - 47 books have one video each.
  - 10 books have two videos each, "Part 1" and "Part 2": Genesis, Exodus, Isaiah, Ezekiel, Matthew, Luke, John, Acts, Romans, and Revelation.
  - 9 books share 4 videos: 1 and 2 Kings, 1 and 2 Chronicles, Ezra and Nehemiah, and 1, 2, and 3 John.
- So each of the 66 books has a video.

### 17.2 Decided by Arthur on 2026-11-18

1. "About this book" gets a line "Video". Each of the 66 books has it.
2. The line is a link, and only a link. The page shows no video, and it gets nothing from YouTube or from BibleProject. A tap on the link opens the video on YouTube in a new tab, so the site stays open. Reasons: the hard rule that the site gets no data from a different server, and a video in the page brings the tracking of YouTube to each reader of the page.
3. The link has the name "BibleProject". Reason: the introductions give the traditional view and then "Scholars differ". A video gives the view of BibleProject. The name tells the reader that the video is not a text of the site.
4. A book with two videos has two links.
5. A book that shares its video has the link to that video, and one sentence below the link names the books of the video.
6. The two summary videos are not in "About this book". The Sources page has them, in a section "Videos" that gives the credit to BibleProject.
7. With "About this book" open, the space above the read-with list is larger. Section 17.7.
8. Below the links, each book has a credit to BibleProject, in the words that BibleProject gives. The credit does not look like a fact of the site: it has a line at its left, and gray text at 14 px. Sections 17.3 and 17.10.

### 17.3 The words of the line

The label of the line is "Video".

| Case | Books | What the line shows |
|---|---|---|
| One video | 47 | One link: "BibleProject overview" and the sign "›". Below it, the credit. |
| Two videos | 10 | Two links, one below the other: "BibleProject overview, part 1" and "BibleProject overview, part 2", each with the sign "›". Below them, the credit. |
| A shared video | 9 | One link: "BibleProject overview" and the sign "›". Below it, the credit, with the sentence of the shared video before its first word. |

The credit is these words, with no change: "BibleProject is the author and owner of this content. To find more BibleProject resources, visit bibleproject.com." The words "bibleproject.com" are a link to `https://www.bibleproject.com/`. The words are the credit that BibleProject gives on its help page for app creators. Section 17.10 has the reason.

The sentence of each shared video. It is in the same paragraph as the credit, before it, with one space between them:

| Books | Sentence of the shared video |
|---|---|
| 1 Kings, 2 Kings | The video covers 1 and 2 Kings. |
| 1 Chronicles, 2 Chronicles | The video covers 1 and 2 Chronicles. |
| Ezra, Nehemiah | The video covers Ezra and Nehemiah. |
| 1 John, 2 John, 3 John | The video covers 1, 2, and 3 John. |

Rules for a link to a video:

- It has the look of the link of the line "Where": the group color, weight 600, 15 px, a line height of 24 px, and no line below the words. The sign "›" is hidden from a screen reader.
- Each link is a line of its own. A link is 24 px high or more.
- Its address is `https://www.youtube.com/watch?v=<video id>`, with the video id of section 17.5 and no other parameter.
- It opens in a new tab: `target="_blank"` and `rel="noopener noreferrer"`.
- For a screen reader, its name is its words and then ", on YouTube, in a new tab". Example: "BibleProject overview, part 1, on YouTube, in a new tab". The added words are not visible.

Rules for the credit. Arthur decided the look on 2026-11-18, from renders:

- It is one paragraph, 10 px below the last link to a video.
- It has a line at its left: 2 px wide, in black at 20% opacity. The text starts 10 px to the right of the line.
- The text is in the secondary ink color, weight 400, 14 px, with a line height of 21 px.
- The link "bibleproject.com" is in the group color, with a line below the words. It opens in a new tab, with `rel="noopener noreferrer"`. For a screen reader, its name is "bibleproject.com, in a new tab".
- The link "bibleproject.com" is a link in a sentence, as the links of the Sources page are. The rule of 24 px for a control does not apply to it.
- Each book has the credit, with the same words.

The line has no other words, no picture, and no sign of YouTube or of BibleProject.

### 17.4 Where the line is

- It is the last line of the list of the facts: below "Where", or below "Written" in the five books that have no line "Where".
- It is in the list of the facts, so it shows when the introduction shows. It does not wait for a file: the video list is in the code.
- It does not depend on the map index.
- It is the same in the three translations.

### 17.5 The video list

This list is the only source of a video address. No person and no agent adds, removes, or changes a row without a decision of Arthur. The rows are in the order of the two playlists.

| No. | Playlist | Video id | Title on YouTube | Book ids | Words of the link | Sentence of the shared video |
|---|---|---|---|---|---|---|
| 1 | Old Testament | `ALsluAKBZ-c` | Old Testament Summary: A Complete Animated Overview | none: Sources page | Old Testament overview |  |
| 2 | Old Testament | `GQI72THyO5I` | Book of Genesis Summary: A Complete Animated Overview (Part 1) | `genesis` | BibleProject overview, part 1 |  |
| 3 | Old Testament | `F4isSyennFo` | Book of Genesis Summary: A Complete Animated Overview (Part 2) | `genesis` | BibleProject overview, part 2 |  |
| 4 | Old Testament | `jH_aojNJM3E` | Book of Exodus Summary: A Complete Animated Overview (Part 1) | `exodus` | BibleProject overview, part 1 |  |
| 5 | Old Testament | `oNpTha80yyE` | Book of Exodus Summary: A Complete Animated Overview (Part 2) | `exodus` | BibleProject overview, part 2 |  |
| 6 | Old Testament | `IJ-FekWUZzE` | Book of Leviticus Summary: A Complete Animated Overview | `leviticus` | BibleProject overview |  |
| 7 | Old Testament | `tp5MIrMZFqo` | Book of Numbers Summary: A Complete Animated Overview | `numbers` | BibleProject overview |  |
| 8 | Old Testament | `q5QEH9bH8AU` | Book of Deuteronomy Summary: A Complete Animated Overview | `deuteronomy` | BibleProject overview |  |
| 9 | Old Testament | `JqOqJlFF_eU` | Book of Joshua Summary: A Complete Animated Overview | `joshua` | BibleProject overview |  |
| 10 | Old Testament | `kOYy8iCfIJ4` | Book of Judges Summary: A Complete Animated Overview | `judges` | BibleProject overview |  |
| 11 | Old Testament | `QJOju5Dw0V0` | Book of 1 Samuel Summary: A Complete Animated Overview | `1-samuel` | BibleProject overview |  |
| 12 | Old Testament | `YvoWDXNDJgs` | Book of 2 Samuel Summary: A Complete Animated Overview | `2-samuel` | BibleProject overview |  |
| 13 | Old Testament | `bVFW3wbi9pk` | Books of 1-2 Kings Summary: A Complete Animated Overview | `1-kings`, `2-kings` | BibleProject overview | The video covers 1 and 2 Kings. |
| 14 | Old Testament | `d0A6Uchb1F8` | Book of Isaiah Summary: A Complete Animated Overview (Part 1) | `isaiah` | BibleProject overview, part 1 |  |
| 15 | Old Testament | `_TzdEPuqgQg` | Book of Isaiah Summary: A Complete Animated Overview (Part 2) | `isaiah` | BibleProject overview, part 2 |  |
| 16 | Old Testament | `RSK36cHbrk0` | Book of Jeremiah Summary: A Complete Animated Overview | `jeremiah` | BibleProject overview |  |
| 17 | Old Testament | `R-CIPu1nko8` | Book of Ezekiel Summary: A Complete Animated Overview (Part 1) | `ezekiel` | BibleProject overview, part 1 |  |
| 18 | Old Testament | `SDeCWW_Bnyw` | Book of Ezekiel Summary: A Complete Animated Overview (Part 2) | `ezekiel` | BibleProject overview, part 2 |  |
| 19 | Old Testament | `kE6SZ1ogOVU` | Book of Hosea Summary: A Complete Animated Overview | `hosea` | BibleProject overview |  |
| 20 | Old Testament | `zQLazbgz90c` | Book of Joel Summary: A Complete Animated Overview | `joel` | BibleProject overview |  |
| 21 | Old Testament | `mGgWaPGpGz4` | Book of Amos Summary: A Complete Animated Overview | `amos` | BibleProject overview |  |
| 22 | Old Testament | `i4ogCrEoG5s` | Book of Obadiah Summary: A Complete Animated Overview | `obadiah` | BibleProject overview |  |
| 23 | Old Testament | `dLIabZc0O4c` | Book of Jonah Summary: A Complete Animated Overview | `jonah` | BibleProject overview |  |
| 24 | Old Testament | `MFEUEcylwLc` | Book of Micah Summary: A Complete Animated Overview | `micah` | BibleProject overview |  |
| 25 | Old Testament | `Y30DanA5EhU` | Book of Nahum Summary: A Complete Animated Overview | `nahum` | BibleProject overview |  |
| 26 | Old Testament | `OPMaRqGJPUU` | Book of Habakkuk Summary: A Complete Animated Overview | `habakkuk` | BibleProject overview |  |
| 27 | Old Testament | `oFZknKPNvz8` | Book of Zephaniah Summary: A Complete Animated Overview | `zephaniah` | BibleProject overview |  |
| 28 | Old Testament | `juPvv_xcX-U` | Book of Haggai Summary: A Complete Animated Overview | `haggai` | BibleProject overview |  |
| 29 | Old Testament | `_106IfO6Kc0` | Book of Zechariah Summary: A Complete Animated Overview | `zechariah` | BibleProject overview |  |
| 30 | Old Testament | `HPGShWZ4Jvk` | Book of Malachi Summary: A Complete Animated Overview | `malachi` | BibleProject overview |  |
| 31 | Old Testament | `j9phNEaPrv8` | Book of Psalms Summary: A Complete Animated Overview | `psalms` | BibleProject overview |  |
| 32 | Old Testament | `AzmYV8GNAIM` | Book of Proverbs Summary: A Complete Animated Overview | `proverbs` | BibleProject overview |  |
| 33 | Old Testament | `xQwnH8th_fs` | Book of Job Summary: A Complete Animated Overview | `job` | BibleProject overview |  |
| 34 | Old Testament | `4KC7xE4fgOw` | Song of Songs Summary: A Complete Animated Overview | `song-of-solomon` | BibleProject overview |  |
| 35 | Old Testament | `0h1eoBeR4Jk` | Book of Ruth Summary: A Complete Animated Overview | `ruth` | BibleProject overview |  |
| 36 | Old Testament | `p8GDFPdaQZQ` | Book of Lamentations Summary: A Complete Animated Overview | `lamentations` | BibleProject overview |  |
| 37 | Old Testament | `lrsQ1tc-2wk` | Book of Ecclesiastes Summary: A Complete Animated Overview | `ecclesiastes` | BibleProject overview |  |
| 38 | Old Testament | `JydNSlufRIs` | Book of Esther Summary: A Complete Animated Overview | `esther` | BibleProject overview |  |
| 39 | Old Testament | `9cSC9uobtPM` | Book of Daniel Summary: A Complete Animated Overview | `daniel` | BibleProject overview |  |
| 40 | Old Testament | `MkETkRv9tG8` | Books of Ezra-Nehemiah Summary: A Complete Animated Overview | `ezra`, `nehemiah` | BibleProject overview | The video covers Ezra and Nehemiah. |
| 41 | Old Testament | `HR7xaHv3Ias` | Books of 1-2 Chronicles Summary: A Complete Animated Overview | `1-chronicles`, `2-chronicles` | BibleProject overview | The video covers 1 and 2 Chronicles. |
| 1 | New Testament | `Q0BrP8bqj0c` | New Testament Summary: A Complete Animated Overview | none: Sources page | New Testament overview |  |
| 2 | New Testament | `3Dv4-n6OYGI` | Gospel of Matthew Summary: A Complete Animated Overview (Part 1) | `matthew` | BibleProject overview, part 1 |  |
| 3 | New Testament | `GGCF3OPWN14` | Gospel of Matthew Summary: A Complete Animated Overview (Part 2) | `matthew` | BibleProject overview, part 2 |  |
| 4 | New Testament | `HGHqu9-DtXk` | Gospel of Mark Summary: A Complete Animated Overview | `mark` | BibleProject overview |  |
| 5 | New Testament | `G-2e9mMf7E8` | Gospel of John Summary: A Complete Animated Overview (Part 1) | `john` | BibleProject overview, part 1 |  |
| 6 | New Testament | `RUfh_wOsauk` | Gospel of John Summary: A Complete Animated Overview (Part 2) | `john` | BibleProject overview, part 2 |  |
| 7 | New Testament | `XIb_dCIxzr0` | Gospel of Luke Summary: A Complete Animated Overview (Part 1) | `luke` | BibleProject overview, part 1 |  |
| 8 | New Testament | `26z_KhwNdD8` | Gospel of Luke Summary: A Complete Animated Overview (Part 2) | `luke` | BibleProject overview, part 2 |  |
| 9 | New Testament | `CGbNw855ksw` | Book of Acts Summary: A Complete Animated Overview (Part 1) | `acts` | BibleProject overview, part 1 |  |
| 10 | New Testament | `Z-17KxpjL0Q` | Book of Acts Summary: A Complete Animated Overview (Part 2) | `acts` | BibleProject overview, part 2 |  |
| 11 | New Testament | `ej_6dVdJSIU` | Book of Romans Summary: A Complete Animated Overview (Part 1) | `romans` | BibleProject overview, part 1 |  |
| 12 | New Testament | `0SVTl4Xa5fY` | Book of Romans Summary: A Complete Animated Overview (Part 2) | `romans` | BibleProject overview, part 2 |  |
| 13 | New Testament | `yiHf8klCCc4` | Book of 1 Corinthians Summary: A Complete Animated Overview | `1-corinthians` | BibleProject overview |  |
| 14 | New Testament | `3lfPK2vfC54` | Book of 2 Corinthians Summary: A Complete Animated Overview | `2-corinthians` | BibleProject overview |  |
| 15 | New Testament | `vmx4UjRFp0M` | Book of Galatians Summary: A Complete Animated Overview | `galatians` | BibleProject overview |  |
| 16 | New Testament | `Y71r-T98E2Q` | Book of Ephesians Summary: A Complete Animated Overview | `ephesians` | BibleProject overview |  |
| 17 | New Testament | `oE9qqW1-BkU` | Book of Philippians Summary: A Complete Animated Overview | `philippians` | BibleProject overview |  |
| 18 | New Testament | `pXTXlDxQsvc` | Book of Colossians Summary: A Complete Animated Overview | `colossians` | BibleProject overview |  |
| 19 | New Testament | `No7Nq6IX23c` | Book of 1 Thessalonians Summary: A Complete Animated Overview | `1-thessalonians` | BibleProject overview |  |
| 20 | New Testament | `kbPBDKOn1cc` | Book of 2 Thessalonians Summary: A Complete Animated Overview | `2-thessalonians` | BibleProject overview |  |
| 21 | New Testament | `7RoqnGcEjcs` | Book of 1 Timothy Summary: A Complete Animated Overview | `1-timothy` | BibleProject overview |  |
| 22 | New Testament | `urlvnxCaL00` | Book of 2 Timothy Summary: A Complete Animated Overview | `2-timothy` | BibleProject overview |  |
| 23 | New Testament | `PUEYCVXJM3k` | Book of Titus Summary: A Complete Animated Overview | `titus` | BibleProject overview |  |
| 24 | New Testament | `aW9Q3Jt6Yvk` | Book of Philemon Summary: A Complete Animated Overview | `philemon` | BibleProject overview |  |
| 25 | New Testament | `1fNWTZZwgbs` | Book of Hebrews Summary: A Complete Animated Overview | `hebrews` | BibleProject overview |  |
| 26 | New Testament | `qn-hLHWwRYY` | Book of James Summary: A Complete Animated Overview | `james` | BibleProject overview |  |
| 27 | New Testament | `WhP7AZQlzCg` | Book of 1 Peter Summary: A Complete Animated Overview | `1-peter` | BibleProject overview |  |
| 28 | New Testament | `wWLv_ITyKYc` | Book of 2 Peter Summary: A Complete Animated Overview | `2-peter` | BibleProject overview |  |
| 29 | New Testament | `l3QkE6nKylM` | Books of 1-3 John Summary: A Complete Animated Overview | `1-john`, `2-john`, `3-john` | BibleProject overview | The video covers 1, 2, and 3 John. |
| 30 | New Testament | `6UoCmakZmys` | Book of Jude Summary: A Complete Animated Overview | `jude` | BibleProject overview |  |
| 31 | New Testament | `5nvVVcYD-0w` | Book of Revelation Summary: A Complete Animated Overview (Part 1) | `revelation` | BibleProject overview, part 1 |  |
| 32 | New Testament | `QpnIrbq2bKo` | Book of Revelation Summary: A Complete Animated Overview (Part 2) | `revelation` | BibleProject overview, part 2 |  |

How the designer made and checked the list on 2026-11-18:

- The designer read the video id and the title of each video from the data of the two playlist pages.
- For each of the 73 video ids, the address `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=<video id>` gave the same title, and the author name "BibleProject".
- The SHA-256 of the 73 lines "video id, tab, title", in the order of this table, with a line feed after each line, is `94e0f6bf2fb0207bea9fbe0cc5913a7ba85d8a740e39727958aa7d38cfe6a46d`. It is the same for the playlist pages and for this table.

The numbers of the list:

- 73 rows: 41 and 32.
- 71 rows have a book id. 2 rows have none.
- Each of the 66 book ids of `public/data/books.json` is in the list.
- 56 books have one row, and 10 books have two rows.
- 4 rows have more than one book id. They have 9 book ids together, and each of them has a sentence of the shared video.

The name of a book in a title is the name that BibleProject uses. Example: "Song of Songs" for the book that the site names "Song of Solomon". The words of a link do not name the book, so the two names do not meet on a page.

### 17.6 The section "Videos" on the Sources page

- It is after the section "Places" and before the section "Fonts".
- Its first paragraph: "Each book has a link to a video about the book. The link is in “About this book”. The videos are by BibleProject, and each link opens a video on YouTube. A video gives the view of BibleProject. The introductions of this site do not come from the videos. BibleProject has no connection with this site."
- Its second paragraph: "BibleProject also has a video about each part of the Bible:" and then two links, "Old Testament overview" and "New Testament overview". They go to rows 1 of the two playlists in section 17.5.
- Its third paragraph is the credit of section 17.3, with the same words and the same link. It is in the normal text of the Sources page, with no line at its left. Reason: the terms ask for the notice near each link to a video, and this section has two.
- The two links to a video open in a new tab, by the rules of section 17.3 for the address, the new tab, and the name for a screen reader.

### 17.7 The space above the read-with list

- Arthur gave this on 2026-11-18, from the first renders: with "About this book" closed, the space above the read-with list is good. With "About this book" open, it is too small.
- Measured on the built site of Task 41, at 1440 by 900 px and at 390 by 844 px:
  - Closed: the read-with list starts 6 px below the control "About this book". The control has 8 px of its own below its words.
  - Open: the read-with list starts 6 px below the list of the facts. The lines of the facts are 8 px from each other, so the read-with list looks like one more line of the facts.
- The rule: the bottom margin of the list of the facts is 16 px, where it was 6 px. With "About this book" open, the read-with list then starts 16 px below the list of the facts.
- With "About this book" closed, nothing changes.
- The designer made renders with 6, 16, 22, and 28 px, and selected 16 px.

### 17.8 Selected by the designer, without a decision by Arthur

Arthur saw the first four points in the renders and approved the line as shown.

- The label "Video", and the words "BibleProject overview", ", part 1", and ", part 2".
- The sentence of a shared video and its words. The first proposal of the designer was a link with the books in it, as in "BibleProject overview of 1–2 Kings". At 390 px that link is wider than its column, and the sign "›" goes to a line of its own.
- Two links with the full words for a book with two videos. The first proposal was "Part 1" and "Part 2". A link with its full words is clear to a screen reader.
- The sign "›" for a link that goes to a different site. The usual sign "↗" is not in the font files of Inrond of the site.
- The value of 16 px in section 17.7. Arthur asked for more space and gave no value.
- The words of section 17.6, and the position of the section "Videos". Arthur approved a short section that gives the credit and has the two summary videos. He did not see the words.
- The name of a link for a screen reader.
- For the credit: the 10 px above it, where Arthur asked for "just a bit" more than the 6 px of the render. The color and the width of the line at its left, the 10 px between the line and the text, and the line height of 21 px. Arthur saw them in the last render.
- The address form of section 17.3. A link does not have the playlist in its address, so YouTube does not start the next video of the playlist.

### 17.9 Not decided and not checked

1. The terms of BibleProject: section 17.10.
2. A video can go away. BibleProject can remove a video or put a new one in its place. The site does not check its links. A link to a removed video opens a page of YouTube that says so.
3. The videos are also on `bibleproject.com`. The links go to YouTube, because Arthur gave the two playlists of YouTube.
4. No test on a real phone. On a phone, the link possibly opens the YouTube app and not a new tab. This is not checked.
5. A reader with a video on YouTube gets the tracking of YouTube there. The site cannot change this.

### 17.10 The terms of BibleProject, and the credit

Claude Code stopped Task 42 at step 1 on 2026-11-18 and changed no file: the terms of BibleProject ask for a notice near a link to a video. The line of the first design did not have one. Arthur decided the credit of section 17.3 the same day.

What the terms say. Claude Code and the designer each read `https://bibleproject.com/terms/` on 2026-11-18, in a browser. The page has the date "Updated October 2026". This is a summary in the words of the designer, not the text of the terms:

- The section "Video Content" permits a stream of a video, or a link to a video, in a site of a different owner, until BibleProject tells the owner to remove it.
- The owner does not ask for payment and makes no profit from the videos.
- The owner does not sell, copy, edit, or change a video, and does not put a video on a different server.
- Near the video, the owner puts a clear and prominent notice. The notice names BibleProject as the author and owner of the video, and it has a link to `www.bibleproject.com`.
- The owner agrees to the terms of the service that has the video. For the site, that is YouTube.
- The section "BibleProject Trademarks" gives no right to the name or the logo of BibleProject, other than to refer to BibleProject. Its reason: no reader thinks that BibleProject sponsors a site that only uses its content.

How the site meets each point:

- The site is free, and it has links only. It has no copy of a video.
- The credit is the notice. It is directly below the links, in each book, and it shows when the links show.
- The credit has the words that BibleProject gives for this purpose. Its help page for app creators, `https://help.bibleproject.com/hc/en-us/articles/22547623073687`, asks for a credit to BibleProject at each place that has one of its resources, with these words. The designer read that page through a fetch tool on 2026-11-18. Claude Code got an HTTP 403 error from the help pages.
- The name "BibleProject" is in the words of the link, so the reader sees it before a tap.
- The site uses the name as a reference only, with no logo. The Sources page says that BibleProject has no connection with the site.

How prominent the credit is. The terms do not say what "prominent" means. The designer compared the question with the rules of the United States Federal Trade Commission for a disclosure in an advertisement, as a comparison only: a reader must not easily miss it, and its size, its contrast, and its position are judged against the text around it. The designer told Arthur that gray text and a smaller size make the credit less prominent than the text of the facts. Arthur decided on 2026-11-18: the credit must not look like a fact of the site, so it has the line at its left, gray text, and 14 px. The gray has a contrast of 5.0 to 1 against white.

Arthur gave an example on 2026-11-18. An app that he uses shows these videos with the label "Devotional", and he needed a long time to see that the app did not make them. The line "Video" must not do this to a reader.

Not checked:

1. If BibleProject accepts this credit for a text link. Only BibleProject can say. Arthur can ask.
2. The help pages, in a browser.
3. The designer is not a lawyer. This section is not legal advice.

### 17.11 Task 42 as built, checked on 2026-11-18

Claude Code completed Task 42 in commit `9146072`. The designer ran the build in a browser at 1440 by 900 px and at 390 by 844 px, in Mark, Matthew, 1 Kings, 2 Kings, and Philemon, and on the Sources page.

1. For each of the 66 books, the video ids and the sentence of the shared video in `src/data/videos.ts` are those of section 17.5.
2. Each link to a video has the words and the address of sections 17.3 and 17.5, and it opens in a new tab.
3. The credit has the words of section 17.3, with no change. It is 10 px below the last link, at 14 px, in the secondary ink color, with the line of 2 px at its left.
4. With "About this book" open, the read-with list is 16 px below the list of the facts. With "About this book" closed, it is 6 px below the control.
5. Philemon has the line "Video" below the line "Written", and no line "Where".
6. No page made a request to a different server.
7. The Sources page has the section "Videos" between "Places" and "Fonts", with the words of section 17.6, the two links, and the credit.

Three points are different from the task. Arthur decided on 2026-11-18 to keep them as built:

- The name of a link for a screen reader is an `aria-label`, not hidden text. The name is the one of section 17.3.
- On the Sources page, the two summary links are a list with bullets. Each link is as high as its line of 27 px, because the accessibility test of the site counts a link that is alone on its line as a control.
- Five older tests changed, so that their lists have "Video" and "Videos".

From the report of Claude Code, not checked by the designer:

- 7 chapters have no read-with list: Judges 12, Psalms 61, 70, 117, 124, and 134, and Jeremiah 45. With "About this book" open, the line below the chapter heading is 33 px below the list of the facts there. Before Task 42, it was 23 px.
- The contrast against white: the text of the credit, 5.07 to 1. The link of the credit in the group color of Prophecy, `#986694`, 4.503 to 1, and in that of Major Prophets, `#9D6E00`, 4.502 to 1. These two are the lowest.
- 243 unit tests and 437 browser tests pass.

## 18. Dark mode, of 2026-11-18

Arthur asked for a dark mode on 2026-11-18. He approved the direction from sketches, and then the control. The sketches are in `docs/screenshots/dark-design/`. They are the built site of Task 43 with the colors replaced in the workspace of the designer. Nothing of this section is built when Task 44 starts.

- `dark-palette.png`: the ten group colors as built and as proposed, each with its contrast.
- `dark-wall-1440.png`, `dark-read-red-1440.png`, `dark-read-top-1440.png`, and `dark-map-1440.png`: the wall, Matthew 5, Matthew 1 with "About this book" open, and the map of Acts.
- `dark-phone-390.png`: the same four views at 390 by 844 px.
- `control-options-1440.png` and `control-options-390.png`: the two controls that Arthur selected from. Option A is the decision.

### 18.1 Reason

- A reader reads at night and on a phone. A white page is hard on the eyes in a dark room.
- The risk, from Arthur's principle of 2026-11-17: beautiful design is what makes this project different. A dark mode where the ten groups look weak, or look like different groups, breaks the wall. So the sketches came before a task.

### 18.2 Decided by Arthur on 2026-11-18

1. The site gets a dark mode, in the look of the sketches.
2. The reader selects it with one switch, "Dark mode", with the states "On" and "Off". Section 18.3.
3. At the first visit, the site follows the setting of the device. After the reader uses the switch, the site keeps the selection of the reader.

### 18.3 The switch "Dark mode"

- It is a row with the words "Dark mode" and the state "On" or "Off", in the form of the red letters switch.
- It is in the two places that have the red letters switch: the text list in the wide layout, and the menu panel of the reading page in the narrow layout. In each place it is the row below "Red letters". In the text list, a thin line is between the two rows.
- The mode is for the complete site: the wall, the reading page, the map page, and the pages of the Reference section.
- The site keeps the selection in the storage of the browser, with the key `bible-dark-mode`, in the form of the key `bible-red-letters`.
- With no value for that key, the site follows the device: the media feature `prefers-color-scheme`. If the device changes while the page is open, the page changes.
- With a value for that key, the site does not follow the device.
- The page must not show the light mode for a moment before the dark mode. The mode is set before the first paint.
- The wall has no text list. In the wide layout, the reader changes the mode from a reading page, as for the translation. This is a value of the designer. Arthur read it and gave no change.

### 18.4 The colors of the page

The rule of the dark mode: each color has one name, and the dark mode gives each name a second value. No part gets a new shape, a new size, or a new position.

| Name | Light, as built | Dark |
|---|---|---|
| Page | `#FFFFFF` | `#1C1C1E` |
| Ink | `#1D1D1F` | `#F5F5F7` |
| Secondary ink | `#6E6E73` | `#A1A1A6` |
| A thin line | black at 9% | white at 16% |
| The surface of a panel with no text in a group color | `#FFFFFF` | `#2C2C2E` |
| The surface of a panel with text in a group color | `#FFFFFF` | `#1C1C1E`. Its border is the thin line, as built. |
| A light gray surface | `#F5F5F7` | `#2C2C2E` |
| Red letters | `#8B1A1A` | `#EE766C` |

- The page is near black, not full black. White text on full black is hard on the eyes in a long text.
- Contrast against `#1C1C1E`: ink 15.6 to 1, secondary ink 6.6 to 1, red letters 6.0 to 1.
- A text in a group color is only on the page color `#1C1C1E`. On `#2C2C2E`, the group color of History has a contrast of 4.2 to 1. So a panel with such a text keeps the page color. Its border and its shadow set it apart from the page.
- The text of the band has the color of the page. In the light mode that is white on the group color, as built. In the dark mode that is `#1C1C1E` on the dark group color. The rule is the same in the two modes.
- A shadow stays black. A part that the light mode makes darker on hover, with a mix of the group color and black, is made lighter in the dark mode, with a mix of the group color and white.
- This table has the main names only. Section 18.11 has the dark value of each of the 45 names of Task 44.

### 18.5 The ten group colors

Each dark color keeps the hue of its group and is lighter. Each has a contrast of 4.5 to 1 or more against `#1C1C1E`.

| Group | Light, as built | Contrast against white | Dark | Contrast against `#1C1C1E` |
|---|---|---|---|---|
| Law | `#C2255C` | 5.7 | `#F26A90` | 5.9 |
| History | `#B01E35` | 6.8 | `#F3585D` | 5.2 |
| Poetry & Wisdom | `#CD4C26` | 4.5 | `#EB7443` | 5.8 |
| Major Prophets | `#9D6E00` | 4.5 | `#CD9C34` | 6.8 |
| Minor Prophets | `#667F19` | 4.6 | `#86A645` | 6.1 |
| Gospels | `#26828B` | 4.5 | `#49A8B3` | 6.1 |
| History (Acts) | `#6E6A66` | 5.4 | `#9C9793` | 5.9 |
| Letters of Paul | `#1B2A41` | 14.4 | `#8DB3EA` | 7.9 |
| General Letters | `#4B2E57` | 11.5 | `#C0A1E4` | 7.7 |
| Prophecy | `#986694` | 4.5 | `#BB7DAD` | 5.4 |

- The lowest contrast is that of History, 5.16 to 1. A unit test keeps each dark color at 4.5 to 1 or more against the page color, and against the page color with the hover of section 18.11.
- The designer changed two colors after the first sketches, on 2026-11-18: History was `#E74D54`, at 4.5 to 1, and Prophecy was `#B274A4`, at 4.8 to 1. With those values, the two colors were below 4.5 to 1 on a chapter of the chapter grid under the pointer. The pictures `dark-wall-1440.png`, `dark-read-red-1440.png`, `dark-read-top-1440.png`, `dark-map-1440.png`, and `dark-phone-390.png` have the first values. `dark-palette.png` and the four sheets of section 18.11 have the values of this table.
- Letters of Paul and General Letters are the two darkest colors on white. They are the two lightest colors on the dark page. This keeps General Letters apart from Prophecy, which is the same family of purple.
- The designer computed the colors in the OKLCH color space: the hue of the group, and a lightness between 0.67 and 0.76.

### 18.6 The map in the dark mode

| Part | Light, as built | Dark |
|---|---|---|
| Sea and lakes | `#FFFFFF` | `#1C1C1E`, the page color |
| Land | `#F4F1EB` | `#2B2A28` |
| Coast line | `#CFC8BB` | `#55514A` |
| Line of a river and of a lake | `#A9C0CC` | `#456072` |
| Name of a water | `#4A6F84` | `#86AEC6` |
| Name of a place | `#1D1D1F` | `#F5F5F7` |
| Secondary text of the map | `#6B6B6B` | `#A1A1A6` |
| Edge of a dot, and the inside of an open dot | `#FFFFFF` | `#1C1C1E` |
| Dot, triangle, and ring | the group color | the dark group color |

WARNING: The map has an SVG mask that stops the coast, river, and lake lines at each name. In a mask, white is "show" and black is "hide". These two values are not colors of the look. They do not change in the dark mode. In the sketch, a change of the white of the mask made the lines go away.

### 18.7 What does not change

- The light mode. After each task of this section, each page in the light mode is the same as before, pixel for pixel.
- The words, the data, the sizes, the spaces, and the positions.
- The icon of the site.
- The red letters switch, the text size, and each other setting.

### 18.8 The tasks

1. Task 44: each color of the site gets one name in one place, and a report gives the list. It changes nothing on the site. Done.
2. Task 45: the dark mode on each page, and the switch. In this task, the first state of the switch is "Off", and the site does not follow the device.
3. Task 46: the first visit follows the device. Arthur approved the dark pages on 2026-11-18. Section 18.13.

The first plan had two tasks in place of Task 45: the wall and the reading page, and then the map and the Reference section. After Task 44, each color is a name, so one rule makes each page dark. Two tasks would need more work, to keep some pages light for a time.

### 18.9 Selected by the designer, without a decision by Arthur

Arthur saw these in the sketches and approved the direction.

- The page color `#1C1C1E`, the ink colors, and the ten dark group colors.
- The rule for the text of the band.
- The dark red of the red letters.
- The colors of the dark map.
- The key `bible-dark-mode`, and the place of the switch.
- The order of the tasks, and the rule that the site does not follow the device until Arthur approves the dark pages.

### 18.10 Weak points, not decided, and not checked

1. The red letters are near the dark colors of History and of Poetry & Wisdom. In Matthew 5, the red text and the label "Psalms 37:11" in the margin are close. On white, the dark red is clearly different.
2. On the dark map, the land is only a little lighter than the sea. The coast line carries the shape.
3. Law, History, and Poetry & Wisdom are three warm colors. They are distinct on the dark wall, but less than on white.
4. Not in the sketches: each state under the pointer, each focus outline, the verse that travel opens, and a message for an error. The four sheets of section 18.11 have the other parts.
5. The words of the Sources page do not name the modes. No decision.
6. The line `theme-color` of `index.html` is white. The dark mode needs the page color there. Task 45 sets it.
7. No test on a real phone.

### 18.11 The dark value of each name, from the report of Task 44

Claude Code completed Task 44 in commit `b889e82`. Its report is `docs/reviews/task-44-colors.md`: 45 names of colors in the first `:root` block of `src/index.css`, and ten group names from `src/data/books.ts`. The designer compared 14 pairs of pages of the build before and after, at 1440 by 900 px and at 390 by 844 px: 0 different pixels.

The designer then gave each name a dark value, put the values on the build of Task 44 in the workspace, and looked at each kind of page. The sheets `dark-panels-1440.png`, `dark-pages-1440.png`, `dark-panels-390.png`, and `dark-pages-390.png` in `docs/screenshots/dark-design/` show the result: the pop-up, the trail, the chapter grid, the translation list, the text list, "Scholars differ", the timeline, the quotation diagram, the Sources page, and the map. In these sheets, the text of the pop-up and of Numbers did not load, because the workspace did not have the file. This is not a defect of the site.

This table is the only source of a dark value. The light values are those of `src/index.css`, and they do not change.

| Name | Light, as built | Dark |
|---|---|---|
| `--page` | `#fff` | `#1C1C1E` |
| `--ink` | `#1d1d1f` | `#F5F5F7` |
| `--ink-secondary` | `#6e6e73` | `#A1A1A6` |
| `--ink-italic` | `#3a3a3c` | `#D1D1D6` |
| `--red-letters` | `#8b1a1a` | `#EE766C` |
| `--on-group` | `#fff` | `#1C1C1E` |
| `--line` | `rgba(0, 0, 0, 0.09)` | `rgba(255,255,255,0.16)` |
| `--line-faint` | `rgba(0, 0, 0, 0.05)` | `rgba(255,255,255,0.09)` |
| `--divider` | `rgba(0, 0, 0, 0.14)` | `rgba(255,255,255,0.24)` |
| `--sample-line` | `#e3e3e6` | `#3A3A3C` |
| `--credit-line` | `rgba(0, 0, 0, 0.2)` | `rgba(255,255,255,0.32)` |
| `--border-chip` | `rgba(0, 0, 0, 0.14)` | `rgba(255,255,255,0.24)` |
| `--border-draft` | `rgba(0, 0, 0, 0.15)` | `rgba(255,255,255,0.25)` |
| `--border-button` | `rgba(0, 0, 0, 0.18)` | `rgba(255,255,255,0.30)` |
| `--border-select` | `rgba(0, 0, 0, 0.2)` | `rgba(255,255,255,0.34)` |
| `--bar` | `rgba(255, 255, 255, 0.9)` | `rgba(28,28,30,0.9)` |
| `--panel` | `#fff` | `#2C2C2E` |
| `--panel-group` | `#fff` | `#1C1C1E` |
| `--surface-gray` | `#f5f5f7` | `#2C2C2E` |
| `--hover` | `rgba(0, 0, 0, 0.05)` | `rgba(255,255,255,0.05)` |
| `--button-hover` | `#f5f5f7` | `#3A3A3C` |
| `--shade-bar` | `rgba(0, 0, 0, 0.18)` | `rgba(0,0,0,0.45)` |
| `--shade-pop` | `rgba(0, 0, 0, 0.22)` | `rgba(0,0,0,0.5)` |
| `--hit` | `rgba(0, 0, 0, 0.06)` | `rgba(255,255,255,0.08)` |
| `--hit-mix` | `#000` | `#fff` |
| `--shadow-panel` | `0 14px 30px rgba(0, 0, 0, 0.08)` | `0 14px 30px rgba(0,0,0,0.45)` |
| `--shadow-list` | `0 14px 34px rgba(0, 0, 0, 0.14), 0 0 0 1px rgba(0, 0, 0, 0.07)` | `0 14px 34px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.12)` |
| `--shadow-pop` | `0 18px 50px rgba(0, 0, 0, 0.16)` | `0 18px 50px rgba(0,0,0,0.55)` |
| `--shadow-button` | `0 1px 2px rgba(0, 0, 0, 0.06)` | `0 1px 2px rgba(0,0,0,0.4)` |
| `--switch-off` | `#8e8e93` | `#7C7C80` |
| `--switch-knob` | `#fff` | `#1C1C1E` |
| `--disabled` | `#b0b0b5` | `#636366` |
| `--timeline-dot-open` | `#fff` | `#1C1C1E` |
| `--timeline-halo` | `#fff` | `#1C1C1E` |
| `--map-sea` | `#fff` | `#1C1C1E` |
| `--map-land` | `#f4f1eb` | `#2B2A28` |
| `--map-coast` | `#cfc8bb` | `#55514A` |
| `--map-water-line` | `#a9c0cc` | `#456072` |
| `--map-water-name` | `#4a6f84` | `#86AEC6` |
| `--map-place-name` | `#1d1d1f` | `#F5F5F7` |
| `--map-secondary` | `#6b6b6b` | `#A1A1A6` |
| `--map-dot-edge` | `#fff` | `#1C1C1E` |
| `--map-dot-open` | `#fff` | `#1C1C1E` |
| `--quote-line-dim` | `#1d1d1f` | `#F5F5F7` |
| `--quote-name-dim` | `#6e6e73` | `#A1A1A6` |
| `--parallel-line` | `#2F6FB0` | `#3F7FE6` |

The ten group names. Section 18.5 has the contrast of each:

| Name | Light, as built | Dark |
|---|---|---|
| `--group-law` | `#C2255C` | `#F26A90` |
| `--group-history` | `#B01E35` | `#F3585D` |
| `--group-poetry-wisdom` | `#CD4C26` | `#EB7443` |
| `--group-major-prophets` | `#9D6E00` | `#CD9C34` |
| `--group-minor-prophets` | `#667F19` | `#86A645` |
| `--group-gospels` | `#26828B` | `#49A8B3` |
| `--group-history-acts` | `#6E6A66` | `#9C9793` |
| `--group-letters-of-paul` | `#1B2A41` | `#8DB3EA` |
| `--group-general-letters` | `#4B2E57` | `#C0A1E4` |
| `--group-prophecy` | `#986694` | `#BB7DAD` |

The SHA-256 of the 55 lines "name, equals sign, dark value", in the order of the two tables, with a line feed after each line and with the values as written here, is `3ae78db0ebd1487092306268eeffbaf7b338fd6de9c07d82b2fcfaefc9069121`.

The rules behind the values:

- A black line or border at an opacity becomes a white line at about 1.7 times that opacity.
- A shadow stays black, with more opacity. The ring of 1 px in `--shadow-list` is a border, so it becomes white.
- A surface that is white, and that has a text in a group color, is the page color. A surface that is white with no such text is `#2C2C2E`.
- `--on-group`, `--switch-knob`, `--timeline-dot-open`, `--timeline-halo`, `--map-sea`, `--map-dot-edge`, and `--map-dot-open` are the page color. Each one is a part that the light mode shows in the color of the page.
- `--hover` is white at 5%, not more. On the page color with that hover, each group color still has a contrast of 4.5 to 1 or more. The lowest is History, at 4.52.
- `--hit-mix` is white: the number of the verse that travel opens gets lighter, where the light mode makes it darker.
- Contrast against the page color `#1C1C1E`: `--ink-italic` 11.2 to 1, `--map-water-name` 7.2, `--switch-off` 4.1. Against the land of the map, `#2B2A28`: `--map-secondary` 5.6, `--map-water-name` 6.1. Against `--panel`, `#2C2C2E`: `--ink` 12.8, `--ink-secondary` 5.4.

### 18.12 The 11 questions of the report of Task 44

One rule answers most of them: the light mode stays as built. So no name is removed, and no name is joined with a different name. A name with the value of a different name keeps its own role, and the table of section 18.11 gives each name its dark value.

1. `--line-faint` and `--line`: two names stay.
2. The three lines at the left of a text: three names stay.
3. The four borders of a small control: four names stay.
4. `--hover` and `--button-hover`: two names stay.
5. `--map-secondary` and `--ink-secondary`: two names stay, with one dark value.
6. The names with the value of a different name: they stay. Section 18.11 gives each one.
7. `--divider` and `--border-chip`: two names stay.
8. The border of a panel with text in a group color. The dark mode adds no border and changes no border. The pop-up, the chapter grid, and the trail keep `--line`, and the dark value of `--line` is white at 16%. That is the border of section 18.4. An entry of the read-with list keeps `--border-chip`.
9. The two shadows of the translation list: two names stay.
10. The line `theme-color` of `index.html`: the task that builds the dark mode sets it to the page color of the mode.
11. The icon of the site: no change.

### 18.13 Task 45 as built, checked on 2026-11-18

Claude Code completed Task 45 in commit `53f90f4`, and corrected a test of the timeline in commit `1872590`. The designer ran the build in a browser at 1440 by 900 px and at 390 by 844 px.

1. Each of the 45 dark values in `src/index.css` and each of the ten dark group colors in `src/data/books.ts` is the value of section 18.11.
2. With the switch "Off": 14 pairs of pages of the builds of Task 44 and of Task 45 have 0 different pixels. The views: the wall, Matthew 5, the map of Acts, the timeline, the Quotations page, the Sources page, and Hebrews 9.
3. With the switch "On": the same 14 views of the build have 0 different pixels against the sketch of the designer with the values of section 18.11.
4. The switch is below "Red letters" in the text list and in the menu panel. A click changes the page at once, sets the attribute `data-mode="dark"` on the root element, stores the value "on" for the key `bible-dark-mode`, and sets the line `theme-color` to `#1C1C1E`.
5. With the value "on" stored and the JavaScript file stopped, the root element is dark. So a reader with the dark mode sees no white page at the load.
6. The first visit is light. The build does not read the setting of the device.

Arthur approved the dark pages on 2026-11-18. He kept these points as built:

- The attribute `data-mode="dark"`, and the stored values "on" and "off".
- The two values of the line `theme-color` are in `index.html`, in `data-light` and `data-dark`.
- Three older tests changed for the new row, and the test of the timeline at 900 px now waits for the 66 names.

A known limit: `public/manifest.webmanifest` has `#ffffff` for `theme_color` and `background_color`. A browser uses them when a reader adds the site to the home screen. A manifest has one value, not one for each mode. No change.

From the reports of Claude Code, not checked by the designer: 261 unit tests and 459 browser tests pass. The axe check of the 13 dark views has 0 failures. Claude Code looked at 16 parts that the 13 views do not show, and each one is correct. It did not see the hover of the map switch, the hover of the link dot in the narrow layout, and each focus outline on the map page and on the Sources page.

## 19. "About this chapter", of 2026-11-23

Arthur decided this on 2026-11-23. Each chapter on the reading page gets one more control, "About this chapter". It opens a short text about the passage, from the Biblica Study Notes. Task 47 builds it.

The pictures of the design are in `docs/screenshots/about-chapter-design/`. The designer made them on the build of Task 46, with a script that put the control and the panel into the page.

### 19.1 Reason

Arthur wanted an explanation of a chapter for a lay reader, at a high level: what to get out of the chapter. From 2026-11-18 to 2026-11-20 the designer tested a process that writes such a text for each chapter, with agents and reviews. Arthur stopped that process on 2026-11-23, because it took too long. The Biblica Study Notes are a text of this kind that is complete now, with an open license.

### 19.2 Decided by Arthur on 2026-11-23

- The site shows the Biblica Study Notes.
- The Biblica Study Notes come first. The Aquifer Open Study Notes come in a second step. Section 19.12.
- The place is one control "About this chapter" below the heading of the chapter. A control at each passage in the text was the other option. The picture `B-romans8-1440-tall.png` shows the option that Arthur did not select.
- The reader gets no setting that selects the source of "About this chapter".

Arthur saw these notes in the pictures before the decision: Genesis 21:1–22:24, Romans 8:1–17, Romans 8:18–25, and Romans 8:26–39. Arthur approved the source. He did not read the other 747 notes.

### 19.3 The source and its license

| | |
|---|---|
| Name | Biblica Study Notes |
| Copyright line | Biblica Study Notes © 2023 Biblica Inc. |
| License | Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0) |
| Address of the license | `https://creativecommons.org/licenses/by-sa/4.0/`. The page of the license gives this address as its canonical address. The two files of the repository give `https://creativecommons.org/licenses/by-sa/4.0/legalcode.en`, the legal text of the same license. The site uses the canonical address. |
| Address of the files | `https://github.com/BibleAquifer/BiblicaStudyNotes` |
| Commit | `1a4501d9571f021bc99d07efb14c7bac79e5e13f`, of 2026-11-02 |
| Version in `eng/metadata.json` | 1.1.2 |
| Files that the site uses | `eng/json/01.content.json` to `eng/json/66.content.json`, `eng/metadata.json`, and `README.md` |

The copyright line and the license are in `README.md` and in `eng/metadata.json` of the repository. The designer read these two files on 2026-11-23.

The designer read sections 2 and 3 of the legal text of the license in a browser on 2026-11-23, at `https://creativecommons.org/licenses/by-sa/4.0/legalcode.en`. The designer is not a lawyer. What the license says, in the words of the designer:

1. A person can copy and share the material, in whole or in part, in each format.
2. With the material, the person must keep the name of the creator, the copyright notice, a notice that refers to the license, and a link to the material, if the licensor supplied them.
3. The person must say if the material was changed.
4. The person must say that the material has this license, with the text of the license or a link to it.
5. A reasonable manner is sufficient for points 2 to 4. A link to a page that has the information can be sufficient.
6. A change of the format is not a change of the material. Section 2(a)(4) of the license.
7. The ShareAlike condition applies to a person who shares changed material.
8. The license gives no permission to say or to suggest that the licensor approves the person or the use.
9. The license gives no rights to a trademark.

How the site meets each point:

- Points 2 to 5: the note credit of section 19.8 is in each panel, below the notes. The Sources page has the same information with more detail. Section 19.9.
- Points 3, 6, and 7: the site changes no word of a note. The site changes only the format: it removes the tags of the files. Section 19.4.
- Points 8 and 9: the site uses the name "Biblica" as a reference only, with no logo. The Sources page says that Biblica has no connection with the site.

### 19.4 The data

The source files go into `sources/biblica/`, with no change: `json/01.content.json` to `json/66.content.json`, `metadata.json`, and `README.md`. The number in a file name is the place of the book in the Bible: `01` is Genesis, and `66` is Revelation.

Each source file is a list of notes. The site uses three fields of a note:

| Field | Example | Meaning |
|---|---|---|
| `content_id` | `"132839"` | The number of the note |
| `index_reference` | `"45008001-45008017"` | The range. Each end has 2 digits for the book, 3 digits for the chapter, and 3 digits for the verse |
| `content` | `"<p>...</p><p>...</p>"` | The words, as HTML |

Facts about the 66 files, from a check by the designer on 2026-11-23:

- 751 notes, 3,228 paragraphs, and 131,406 words.
- Each `content` is a row of `<p>` elements, with no text between them.
- The tags are `<p>`, `<data ...>`, and `<span>`, and no other tag. The `<data>` tags are links to a list of key terms. There are 2 `<span>` tags and 2 `</span>` tags, in 2 notes.
- The character references are `&apos;` and `&shy;`, and no other one.
- In each file, the notes are in the order of the Bible, and each note is in the book of its file.
- The field `title` of each of the 751 notes is equal to the range label of section 19.7.

The text of a paragraph is the characters between `<p>` and `</p>`, with these changes of the format and no other change:

1. Each `<data ...>`, `</data>`, `<span>`, and `</span>` tag is removed. The words between the tags stay.
2. `&apos;` becomes the character `'`.
3. `&shy;` becomes the character U+00AD, the soft hyphen.

WARNING: Do not trim a paragraph, do not join two paragraphs, and do not change a quotation mark, a dash, or a spelling. The spelling of the notes is British.

The script `scripts/build-notes.mjs` makes one file for each book, `public/data/notes/<book id>.json`:

```
{
  "book": "romans",
  "notes": [
    { "id": "132839", "from": [8, 1], "to": [8, 17], "p": ["Paul described two kinds of laws. ...", "..."] }
  ]
}
```

`from` and `to` are the chapter and the verse of the two ends of the range. `p` is the list of the paragraphs. The notes are in the order of the source file. The script stops with an error when a rule of this section does not fit the data. It does not guess.

The number that shows that the words have no change: make a list of lines. For each of the 66 files in the order of the file names, and for each note in the order of the file, the list has one line with the `content_id`, then one line for each paragraph, then one empty line. Put the line feed character after each line, also after each empty line. Encode the result as UTF-8. The SHA-256 of the result is:

`7571b4834420f4b4f1b67c89e13d11e43010f2c3275f507a0cdd847770c6cdf7`

The result has 748,783 bytes.

### 19.5 Which Biblica notes a chapter shows

A chapter shows each note whose range has a verse of the chapter: the chapter number is not less than the chapter of `from` and not more than the chapter of `to`. The notes are in the order of the file.

Numbers for the tests:

- 1,057 of the 1,189 chapters have a note.
- The 132 chapters with no note are psalms. The psalms with a note are 1, 2, 8, 22, 23, 51, 73, 105, 106, 110, 116, 119, 137, and 146 to 150.
- 817 chapters have 1 note, 160 have 2 notes, 65 have 3 notes, 9 have 4 notes, 5 have 5 notes, and 1 chapter has 6 notes. That chapter is Matthew 26.
- A note with a range of more than one chapter shows in each chapter of its range. Example: the note Job 4:1–31:40 shows in 28 chapters. 19 notes have a range of 9 chapters or more.
- The longest panels are those of 1 Chronicles 9 and of Isaiah 8, with 745 words each. The median panel has 285 words. The words of a panel are the words of each paragraph of each note of the chapter, counted by the spaces. No test uses these two numbers.

### 19.6 The control

- The words are "About this chapter", with the caret of "About this book".
- The control has the look and the behavior of the control "About this book": the same font, the same color of the group, and the caret that turns when the panel is open.
- In a chapter with the full heading, the control is on the line of "About this book", to the right of it, with the space of 16 px that the line has. If the line is too narrow, the control goes to a second line.
- In a later chapter of the same book, the control is alone on its line, below the heading and above the read-with list.
- A chapter with no note has no control. Its page does not change.
- A chapter with a note and with no read-with list has the control also.
- The panel is closed when the chapter loads. The site does not store the state.
- Each chapter has its own state. More than one panel can be open on the page.
- The panel is the same in the three translations. The notes quote no translation.
- The control must not move the text after the chapter shows as loaded: the attribute `data-loaded` of the chapter waits for the notes file, as it waits for the links.
- If the notes file did not load, the control shows, and the panel says "The notes did not load." with the role `alert`.

For a screen reader: the control has `aria-expanded` and `aria-controls`. The panel has the role `region` and the name "About" with the name of the book and the number of the chapter, for example "About Genesis 22". The page can have many chapters, so the name of the panel has the chapter.

### 19.7 The panel

The panel is below the line of the controls. If the two panels of a chapter are open, the panel of "About this book" is first.

For each note, the panel has the range label and then the paragraphs of the note. After the last note, it has the note credit.

The range label is the name of the book as the site has it, a space, and the range:

- `<chapter>:<verse>–<verse>` for a range in one chapter. Example: "Romans 8:1–17".
- `<chapter>:<verse>–<chapter>:<verse>` for a range of more than one chapter. Example: "Genesis 21:1–22:24".

The dash is the en dash, U+2013.

The values, from the pictures:

| Part | Value |
|---|---|
| Panel | Margin 8 px above and 16 px below. A line on the left side: 2 px, solid, the color name `--credit-line`. 14 px from the line to the text. |
| Text of a note | Inrond, weight 400, 15 px, line height 1.5, the color name `--ink`. |
| Paragraph | 8 px below each paragraph. |
| Range label | Inrond, weight 600, 13 px, line height 20 px, the color name `--ink-secondary`. 14 px above and 4 px below. The first label has 0 px above. |
| Note credit | Inrond, weight 400, 14 px, line height 21 px, the color name `--ink-secondary`. 14 px above, then a line of 1 px in the color name `--credit-line`, then 10 px to the text. |
| Links of the note credit | The color of the group, with an underline. |

The panel uses only color names that the site has. It needs no new color, and the dark mode needs no new value.

The line on the left side and the note credit tell the reader that the text has a different owner. Arthur's rule of 2026-11-18 for the credit of BibleProject applies: a notice of a different owner must not look like the text of the site.

### 19.8 The note credit

The words:

> From the Biblica Study Notes, © 2023 Biblica Inc., licensed under CC BY-SA 4.0. The words have no changes.

- "Biblica Study Notes" is a link to `https://github.com/BibleAquifer/BiblicaStudyNotes`.
- "CC BY-SA 4.0" is a link to `https://creativecommons.org/licenses/by-sa/4.0/`.
- Each link opens in a new tab. The name of each link for a screen reader adds ", in a new tab", as the credit of BibleProject does.

The designer wrote these words. Biblica did not supply them. WARNING: Do not change a word of the note credit, and do not show a note without it.

### 19.9 The Sources page

The Sources page gets a section "Notes on the chapters", after the section "Book introductions". Its words:

> The text of "About this chapter" is from the Biblica Study Notes, © 2023 Biblica Inc. The license is the Creative Commons Attribution-ShareAlike 4.0 International license (CC BY-SA 4.0).
>
> The site got the files from the repository BibleAquifer/BiblicaStudyNotes on GitHub, version 1.1.2. The site shows the words of the notes with no change. It does not show the links to the key terms of the files.
>
> The notes have no text for 132 psalms. Biblica has no connection with this site.

- "Biblica Study Notes" and "BibleAquifer/BiblicaStudyNotes" are links to `https://github.com/BibleAquifer/BiblicaStudyNotes`.
- "CC BY-SA 4.0" is a link to `https://creativecommons.org/licenses/by-sa/4.0/`.

`docs/DATA-SOURCES.md` gets a section for this source, with the facts of section 19.3.

### 19.10 What does not change

- The Bible text, the links, the marks, the margin labels, the read-with list, and "About this book".
- The page of a chapter with no note.
- The Biblica notes are not in the trail, not in the pop-up, and not on the wall.

### 19.11 Selected by the designer, without a decision by Arthur

1. The words of the note credit, and the words of the section on the Sources page.
2. The sentence "Biblica has no connection with this site."
3. The values of section 19.7.
4. The panel is closed at the load, and the site does not store its state.
5. A note with a range of many chapters shows in each chapter of its range.
6. The name of the control in a later chapter is also "About this chapter".
7. The source files are in the repository, in `sources/biblica/`.

### 19.12 The second step: the Aquifer Open Study Notes

Not in Task 47. Arthur decided the direction on 2026-11-23. The design is not made.

- The source is the Aquifer Open Study Notes, an adaptation of the Tyndale Open Study Notes, with the license CC BY-SA 4.0: `https://github.com/BibleAquifer/AquiferOpenStudyNotes`. It has 16,923 notes and about 751,000 words.
- For a psalm with no Biblica note, the panel "About this chapter" shows the Aquifer note for that psalm, with a credit for that source. The reader sees one control and one panel.
- The other Aquifer notes are a separate layer at their verses, with one switch in the top bar. This layer needs a design and pictures on the built page.
- The reader gets no setting that selects a publisher.

From 2026-11-23, section 20 has the design of this step, and Tasks 48 and 49 build it. Task 49 removed item 7 of `docs/BACKLOG.md`, which had the facts and the open questions. Item 8 of that file has the ideas for later.

### 19.13 Weak points, not decided, and not checked

- The designer read the notes of three chapters. No person checked the teaching of the other notes.
- The notes are in simple English with British spelling: "judgement", "for ever". The Bible text of the site has American spelling.
- The notes and the 66 introductions of the site have different writers. The two can differ on a point. The designer did not compare them.
- A long note shows in many chapters. A reader who opens the panel in Job 5 and in Job 6 gets the same text.
- In a chapter with three notes or more, the open panel is longer than one screen.
- Not checked: that the English files of the repository have the words of Biblica with no change. The file `eng/metadata.json` shows no notice of an adaptation for English.
- Not checked: the website of Biblica. The designer read only the repository and the license.
- Not checked: the dark mode and a real phone. The designer made no picture of them.
- Corrected on 2026-11-23, after the report of step 6 of Task 47: section 19.5 had 738 words for the longest panels and 281 words for the median panel. The designer had removed the tags before the count, so the last word of a paragraph and the first word of the next paragraph were one word. Claude Code found the difference. The correct numbers are 745 and 285.
- The designer told Arthur 159,016 words on 2026-11-23. That number had the headings and the lists of concepts of the Markdown files. The correct number is 131,406.

### 19.14 Task 47 as built, checked on 2026-11-23

Claude Code built Task 47 in the commit `53ee38e`. The designer checked these points on 2026-11-23:

- The SHA-256 of section 19.4, computed by the designer from the 66 files in `public/data/notes/` and from the 66 files in `dist/data/notes/`: both are the number of section 19.4, with 751 notes and 748,783 bytes.
- On the build, at 1440 by 900 px and at 390 by 844 px: Genesis 22 has the two controls on one line, and the panel is closed at the load. The open panel has the range label "Genesis 21:1–22:24", three paragraphs, the note credit with its exact words, and the two addresses of section 19.8. Romans 8 has three range labels in the order of the Bible. Psalms 3 has no control "About this chapter". The page has no horizontal scroll at 390 px with the panel of Romans 8 open.
- The size of the panel in the build and in the pictures of the design differs by 4 px or less. Example: Romans 8 at 1440 px has 1,067 px in the build and 1,066 px in the picture.
- The dark mode on the build at 390 px: the page is `rgb(28, 28, 30)`, the text of a note is `rgb(245, 245, 247)`, and the range label and the note credit are `rgb(161, 161, 166)`.
- The public site, in a browser, on 2026-11-23: it serves `index-DemtqrGF.js`. Psalms 23 has the control, and the open panel has the range label "Psalms 23:1–6", seven paragraphs, and the note credit. Psalms 24, a later chapter on the same page with no note, has no control.

As built, and accepted by the designer:

- The space at a range label follows the table of section 19.7: 14 px above and 4 px below. The pictures of the design have about 4 px less above and about 4 px more below, because the script of the designer had a fault: the rule for a paragraph also applied to the range label. The table is correct.
- A range label is an `h3` element.
- The Sources page has typographic quotation marks around the words About this chapter, as the other sections of that page have.
- If the notes file of a book does not load, each chapter of that book shows the control, and the panel says "The notes did not load." This includes a psalm with no note.
- The page gets the notes file of a book one time, with the text and the links of the first chapter of that book on the page. A chapter shows as loaded only after the notes file loads.
- The 66 files have 787,420 bytes, and 275,119 bytes with gzip.
- Two older tests changed, because the line of "About this book" now has a second control: `e2e/textsize.spec.ts` and `e2e/translation.spec.ts`.
- The script also checks the numbers of section 19.5.

From the report of Claude Code, not checked by the designer: 291 unit tests and 505 tests in the full run pass. The two pairs of screenshots of Psalms 3 have 0 different pixels. The reviewer agent compared the 751 notes with the source files and found 0 differences. Each of the 68 source files has the git blob hash of the commit.

Not checked by a person or an agent: a real phone, and the teaching of the notes.

## 20. Study notes: the Aquifer Open Study Notes, of 2026-11-23

Arthur decided this on 2026-11-23. It is the second step of section 19.12. It has two parts:

1. Part 1, Task 48: a psalm with no Biblica note gets "About this chapter" with a note of the Aquifer Open Study Notes.
2. Part 2, Task 49: the other notes show at their verses, behind one switch, "Study notes".

The pictures of the design are in `docs/screenshots/study-notes-design/`. The designer made them on the build of Task 47, with a script that put the notes into the page.

### 20.1 Decided by Arthur on 2026-11-23

- The second step starts now. The psalms come first, then the notes at the verses.
- The notes at the verses show as option B of the pictures: one control below each paragraph. The reader opens the notes of that paragraph. The picture `verse-A-romans8-1440.png` shows the option that Arthur did not select: all notes open.
- From section 19.2: the reader gets no setting that selects the source of "About this chapter".

Arthur saw these notes in the pictures before the decision: the note of Psalm 3, and the notes of Romans 8:1 to 8:4.

### 20.2 The source and its license

| | |
|---|---|
| Name | Aquifer Open Study Notes |
| Copyright line | Aquifer Open Study Notes © 2026 Mission Mutual |
| Adaptation | The source says: an adaptation of the Tyndale Open Study Notes © 2023 Tyndale House Publishers, made by Mission Mutual |
| License | CC BY-SA 4.0, for the Tyndale notes and for the adaptation |
| Address of the license | `https://creativecommons.org/licenses/by-sa/4.0/`, as in section 19.3 |
| Address of the files | `https://github.com/BibleAquifer/AquiferOpenStudyNotes` |
| Commit | `d903df3d9bdbd6399fe83fc3d7046ea29e024962`, of 2026-11-17 |
| Version in `eng/metadata.json` | 1.1.2 |
| Files that the site uses | `eng/json/01.content.json` to `eng/json/66.content.json`, `eng/metadata.json`, and `README.md` |

The designer read `README.md` and `eng/metadata.json` on 2026-11-23. The designer read the page `https://tyndaleopenresources.com/` in a browser on 2026-11-23: it gives the license CC BY-SA 4.0 for the Tyndale Open Study Notes, and it asks for no special words in a credit.

The license is the license of section 19.3. Its points 1 to 9 apply. One point is more important here: the credit must keep the statement that the material is an adaptation, because the license asks for "an indication of any previous modifications".

### 20.3 The source files

The source files go into `sources/aquifer/`, with no change: `json/01.content.json` to `json/66.content.json`, `metadata.json`, and `README.md`. The 66 files have about 27 MB. A large part of this is the field `associations`, which the site does not use.

The site uses four fields of a note: `content_id`, `title`, `index_reference`, and `content`.

Facts about the 66 files, from a check by the designer on 2026-11-23. The script checks each fact, and it stops if one does not fit:

- 16,923 notes. Each `content_id` occurs one time. Each note is in the book of its file.
- `index_reference` has one of two forms: one verse, with 8 digits, or a range, with 8 digits, a hyphen, and 8 digits. The digits are those of section 19.4.
- 10,581 notes have one verse. 6,012 notes have a range in one chapter that does not end at verse 999. 322 notes have a range of more than one chapter. 8 notes have the range from verse 1 to verse 999 of one psalm. The sum is 16,923. No note has a range of more than one book.
- For 7 of the 8 notes, the `title` ends with ":title". These are the title notes: Psalms 7, 9, 30, 51, 57, 73, and 89.
- The eighth note is a fault of the source: `content_id` `24105` has the `title` "Psalms 142:7" and the range from verse 1 to verse 999. The site uses verse 7 for it. This is the one exception.
- The elements are `p`, `ul`, `ol`, `li`, `em`, `strong`, `sup`, `br`, `h3`, `a`, `data`, and `span`, and no other element.
- The 6 `h3` elements are empty. There is 1 `a` element. 20 `p` elements are empty, and 2 more `p` elements have only a `br` element.
- The character references are `&apos;`, `&quot;`, and `&nbsp;`, and no other one.
- No `content` has a line feed or a tab.

The format of the content on the page:

1. The page keeps these elements, with no attribute: `p`, `ul`, `ol`, `li`, `em`, `strong`, `sup`, `br`.
2. Each `data`, `span`, and `a` tag is removed. The words between the tags stay.
3. An element with no text is removed.
4. `&apos;` becomes `'`, `&quot;` becomes `"`, and `&nbsp;` becomes the character U+00A0.

WARNING: Do not change a word, a quotation mark, or a spelling of a note. The four points are changes of the format, and no other change is permitted.

The text of a note is its `content` with each tag removed and with point 4 applied.

The number that shows that the words have no change: make one line for each of the 16,923 notes, in the order of the 66 file names and in the order of each file. The line is the `content_id`, a tab, and the text of the note. Put the line feed character after each line. Encode the result as UTF-8. The SHA-256 of the result is:

`8f5f57da1f500459091552bb4806747e6ee811c2779f23dd735b1c4a783e0ae1`

The result has 4,584,237 bytes.

### 20.4 The data of the site

The script `scripts/build-study-notes.mjs` makes these files:

- `public/data/study/<book id>.json`, 66 files. Each one has all the notes of the book, in the order of the source file, with the number, the range, the mark of a title note, and the content.
- `public/data/study/about-psalms.json`. It has the 132 psalms of section 20.5, each with its note.

Claude Code selects the form of the content in the files. A unit test must show that the files have no element and no attribute other than those of point 1 of section 20.3, and that the SHA-256 of section 20.3 comes from the 66 files.

### 20.5 Part 1: the psalms in "About this chapter"

The 132 psalms with no Biblica note are those of section 19.5. For each of them, "About this chapter" shows one Aquifer note. The rule:

1. Take the notes of Psalms whose range has each verse of the psalm, from verse 1 to the last verse of the psalm in the Berean data. A title note is not in this list.
2. Take the note whose range has the smallest number of chapters. The script stops if two notes have the smallest number.

Numbers for the tests:

- 132 psalms get a note. 129 of them get a note for exactly the psalm.
- Psalm 9 gets the note Psalms 9:1–10:18. Psalms 42 and 43 get the note Psalms 42:1–43:5. So the 132 psalms have 131 different notes.
- Make one line for each of the 132 psalms, in the order of the psalm numbers: the number of the psalm, a tab, and the `content_id`. Put the line feed character after each line. The SHA-256 is `651b7fe88ce7ff10d006247efe364b5f58807fe86f19dbbb5f0f497ae01b3b07`.
- The notes are short. The median has 41 words, the shortest has 7 words, and the longest has 151 words, when a tag counts as a space.

The control and the panel are those of sections 19.6 and 19.7, with these differences:

- The range label is built by the rule of section 19.7. The `title` of the source has a different form for a range of more than one chapter, "Psalms 42:1–43.5". The page shows "Psalms 42:1–43:5".
- The content can have a list and words in italics. The values of the content are those of section 20.8.
- The credit is the Aquifer credit of section 20.6, in the place and with the values of the note credit.
- A panel never has a Biblica note and an Aquifer note together.
- The page gets `about-psalms.json` with the Biblica notes file of Psalms. The rule of section 19.6 for `data-loaded` applies to it also.
- The panel does not need the switch "Study notes".

The 18 psalms with a Biblica note do not change.

### 20.6 The two Aquifer credits

The Aquifer credit, below the note of a psalm in "About this chapter":

> From the Aquifer Open Study Notes, © 2026 Mission Mutual, licensed under CC BY-SA 4.0. They are an adaptation of the Tyndale Open Study Notes, © 2023 Tyndale House Publishers. The words have no changes.

The short credit, at the end of each block of study notes of part 2:

> From the Aquifer Open Study Notes, licensed under CC BY-SA 4.0. Full credit

- "Aquifer Open Study Notes" is a link to `https://github.com/BibleAquifer/AquiferOpenStudyNotes`.
- "CC BY-SA 4.0" is a link to `https://creativecommons.org/licenses/by-sa/4.0/`.
- "Full credit" is a link to the Sources page of the site. It opens in the same tab.
- The two links to a different site open in a new tab, with the name for a screen reader of section 19.8.

The designer wrote these words. WARNING: Do not change a word of a credit, and do not show an Aquifer note without one of the two credits.

The short credit is sufficient by point 5 of section 19.3: a link to a page that has the information. That page is the Sources page.

### 20.7 Part 2: the switch "Study notes"

- The switch is a row "Study notes" with the state "On" or "Off", in the form of the dark mode switch. It is below the dark mode switch: in the text list in the wide layout, and in the menu panel in the narrow layout. It is on the reading page only.
- The key in the storage of the browser is `bible-study-notes`, with the value "on" or "off". The site stores a value only when the reader uses the switch. With no stored value, the switch is off.
- With the switch off, the reading page is the page of Task 48: it has no control of part 2, and it does not get a file `public/data/study/<book id>.json`.
- With the switch on, the page gets the study file of each book that is on the page, one time for each book.
- With the switch on at the load, a chapter shows as loaded, with `data-loaded`, only after its study file loads or does not load.
- When the reader sets the switch on or off, the verse at the top of the page stays at the same place, as for a change of the text size in section 10.
- The switch does not change "About this chapter".
- The study notes show with each of the three translations.

### 20.8 Part 2: the groups, the controls, and the blocks

A group is a set of text blocks of a chapter that the reader sees as one paragraph or one stanza. The rule uses the blocks of the Berean data in `public/data/text/`, in their order:

1. A block that is not a text block ends the group. These are the kinds `h`, `b`, and `n`.
2. The styles of a text block have four kinds. Prose: `p`, `pmo`. Poetry: `q1`, `q2`, `qr`, `pc`, `qd`. List: `li1`, `li2`. Title: `d`.
3. A title block always starts a new group.
4. A block after a group that has only a title block goes into that group.
5. A poetry block after a poetry block goes into the same group. A list block after a list block goes into the same group.
6. Each other block starts a new group. So each prose block is a group.

The verses of a group are the verse numbers that are in its blocks. The script stops if a style is not in point 2.

Each note of the 66 study files goes to one group, in the chapter of its first verse:

1. A note that "About this chapter" shows for a psalm, by section 20.5, is not in the groups of the psalm of its first verse.
2. A title note goes to the first group of the chapter that has a verse.
3. Each other note goes to the group that has its first verse.
4. If no group of the chapter has the first verse, the note goes to the group of the nearest verse before it. This occurs for 3 notes: 3 John 1:14–15, Revelation 12:18, and Revelation 12:18–13:18.

In a group, the notes are in the order of the source file.

Numbers for the tests:

- 16,792 notes are in the groups. 131 notes are only in "About this chapter".
- 10,562 groups have a note. 3,663 of them have one verse.
- 1,186 chapters have a group with a note. The three chapters with none are Exodus 36, Psalms 108, and Psalms 123.
- The median chapter has 8 groups with a note. Mark 14 has the most, 35. Matthew 26 has 32, and Luke 22 has 31.
- Romans 8 has 10: at the verses 1 to 4, 5 to 8, 9 to 11, 12 to 14, 15 to 17, 18 to 21, 22 to 25, 26 to 27, 28 to 30, and 31 to 34.
- Genesis 22 has 11. Psalms 119 has 22. Psalms 3 has 3: at verse 1, at the verses 2 to 6, and at the verses 7 to 8. Psalms 142 has 4. Psalms 23 has 2. Revelation 12 has 7, and 3 John has 7.
- The block of Exodus 20, verses 3 to 17, has the most notes, 15.

The control:

- With the switch on, each group with a note has one control, directly after the last block of the group.
- The words are "Notes on verses 1 to 4", with the first verse and the last verse of the group, or "Notes on verse 5" for a group with one verse. The caret is that of "About this chapter".
- The block of the notes is closed at the load. The site does not store the state. Each control has its own state.
- For a screen reader: the control has `aria-expanded` and `aria-controls`. The block has the role `region`, and its name has the words of the control and the name of the chapter, for example "Notes on verses 1 to 4 of Romans 8".

The block, below its control:

- For each note: a note label, and then the content.
- The note label is "Verse 3" for one verse and "Verses 19–21" for a range in one chapter, with the en dash. For a range of more than one chapter, it is the range label of section 19.7, for example "Romans 5:1–8:39". For a title note, it is "Title of the psalm".
- After the last note: the short credit of section 20.6.
- The words of a note that refer to a different note or to a passage are plain text. Example: "See study note on 6:19". Section 22 replaces this.

The values. The pictures have a smaller space above a note label, because the script of the designer had the fault of section 19.14. The table is correct:

| Part | Value |
|---|---|
| Control | Inrond, weight 600, 13 px, line height 20 px, the color of the group. It is at the left side of the text column. About 8 px from the last line of the group to the control, and the usual space of a paragraph below a closed control. |
| Block | A line on the left side: 2 px, solid, the color name `--credit-line`. 14 px from the line to the text. 2 px above and 26 px below. |
| Text of a note | Inrond, weight 400, 15 px, line height 1.5, the color name `--ink`. Words in italics are slanted by the browser, because Inrond has no italic file. |
| Paragraph | 8 px below each paragraph, also in a list item. |
| List | 20 px from the left side of the block to the text of an item. 8 px between two items: the margin of 8 px of the paragraph in an item and the margin of 6 px of the item join, and the larger one stays. The marks of a list are those of the browser. |
| Note label | The values of the range label of section 19.7. |
| Short credit | The values of the note credit of section 19.7. |

The block uses only color names that the site has.

What does not change with the switch on: the Bible text, the marks, the margin labels, the read-with list, and the pop-up. The margin labels stay on the lines of their verses when a block opens.

### 20.9 The Sources page

Task 48 changes the last paragraph of the section "Notes on the chapters" and adds two paragraphs. The section then has these words after its first two paragraphs:

> The Biblica Study Notes have no text for 132 psalms. For these psalms, the text of "About this chapter" is from the Aquifer Open Study Notes, © 2026 Mission Mutual. They are an adaptation of the Tyndale Open Study Notes, © 2023 Tyndale House Publishers. The license of both is CC BY-SA 4.0.
>
> The site got the files from the repository BibleAquifer/AquiferOpenStudyNotes on GitHub, version 1.1.2. The site shows the words of the notes with no change. The references of the notes to passages and to other notes are links on this site. The site does not show the other links of the files.
>
> Biblica, Mission Mutual, and Tyndale House Publishers have no connection with this site.

- "Aquifer Open Study Notes" and "BibleAquifer/AquiferOpenStudyNotes" are links to `https://github.com/BibleAquifer/AquiferOpenStudyNotes`.
- "CC BY-SA 4.0" is a link to `https://creativecommons.org/licenses/by-sa/4.0/`.

Task 49 adds one sentence after "© 2026 Mission Mutual.": "The study notes at the verses are from the same source."

`docs/DATA-SOURCES.md` gets a section for this source, with the facts of section 20.2.

### 20.10 Selected by the designer, without a decision by Arthur

1. The rule of section 20.5 for the note of a psalm, and the joint notes for Psalms 9, 42, and 43.
2. The words of the two credits, and the words of the Sources page.
3. The short credit at the end of each block, with the full credit on the Sources page.
4. The name "Study notes", the place of the switch, and the state "off" at the first visit.
5. The rule of the groups in section 20.8, and the words of the control and of the note label.
6. The study notes show with each of the three translations. The next section has the cost.
7. A reference to a different note or to a passage is plain text. Section 22 replaces this.
8. A note of "About this chapter" is not also at the verses of that psalm.
9. The source files are in the repository. They have about 27 MB.
10. Two tasks, not one.

### 20.11 Weak points, not decided, and not checked

- The designer read the notes of Romans 8 and of five psalms. No person checked the teaching of the other notes.
- The phrases in italics follow the Berean Standard Bible. The designer checked 6,386 phrases in italics at the start of a paragraph or of a list item: 6,191 of them, 96.9 percent, are word for word in the Berean text of the chapter. One note has a link to a page of the Berean Standard Bible on biblehub.com. The source does not say which translation it follows. On a page of the King James Version or of the World English Bible, a phrase in italics is frequently not in the text above it.
- A reader cannot follow "See study note on 6:19" with a tap. The files have 39,112 references to a passage and 1,244 references to a different resource. Links for them are an idea for later.
- The notes of the 132 psalms are short. Some have one sentence.
- A long chapter gets many controls: Mark 14 gets 35.
- The Biblica notes and the Aquifer notes have different writers, and the two can differ on a point. The designer did not compare them.
- The spelling of the Aquifer notes is American. The spelling of the Biblica notes is British.
- Not made: a picture of the switch, a picture of the study notes in a psalm, a picture of the dark mode, and a check on a real phone. Tasks 48 and 49 make screenshots of them.
- Not checked: that the English files have the words of the adaptation with no change by a third person.

### 20.12 Task 48 as built, checked on 2026-11-23

Claude Code built Task 48 in the commit `f6064a3`. The designer checked these points on 2026-11-23:

- The SHA-256 of section 20.3, computed by the designer from the 66 files in `public/data/study/` and from the 66 files in `dist/data/study/`: both are the number of section 20.3, with 16,923 notes and 4,584,237 bytes.
- The SHA-256 of section 20.5, computed by the designer from `about-psalms.json`: the number of section 20.5, with 132 psalms. Psalms 9 has the range 9:1 to 10:18, and Psalms 42 and 43 have the range 42:1 to 43:5.
- The elements in the 66 files are `ul`, `li`, `p`, `em`, `ol`, `strong`, `br`, and `sup`, and no other element. The content is a tree, not a string of HTML.
- The public site, in a browser: it serves `index-DMgdoikL.js`. The open panel of Psalms 3 has the range label "Psalms 3:1–8", one paragraph, and the Aquifer credit with its exact words and its two addresses. The open panel of Psalms 4 has four list items.
- The screenshot `docs/screenshots/task-48/psalms-4-list-390.png`.

As built, and accepted by the designer:

- The site removes 22 `p` elements with no text: the 20 of section 20.3, and 2 that have only a `br` element.
- The space between two list items is 8 px. The margin of the paragraph in an item and the margin of the item join, and the larger one stays. The table of section 20.8 says this from 2026-11-23.
- Inrond has no italic file. The browser slants the upright letters, as in the pictures of the design.
- The pictures of the design of Psalms 3 have no read-with list and no link in the line of the reference. The cause is the workspace of the designer: it did not have the link files of Psalms. The site is correct.
- The Sources page has typographic quotation marks, as in section 19.14.
- `public/data/study/` has 5,788,414 bytes, and 1,914,911 bytes with gzip. `dist` has 26,632,430 bytes.

From the report of Claude Code, not checked by the designer: 303 unit tests and 526 tests in the full run pass. The pairs of Psalms 23 and of Genesis 22 have 0 different pixels. The reviewer agent compared the 16,923 notes with the source files and found 0 differences.

Not tested: the case where the Biblica notes file of Psalms does not load.

### 20.13 Task 49 as built, checked on 2026-11-23 before the commit

Claude Code built Task 49 and stopped before the commit, with one question. The designer checked these points on 2026-11-23, in the files of the working folder and on the build in `dist`:

- From the 66 files in `public/data/study/`: 10,562 groups with a note, 3,663 of them with one verse, 16,792 notes in the groups with no note two times, 1,186 chapters, the median 8, and Mark 14, Matthew 26, and Luke 22 with 35, 32, and 31. The ten groups of Romans 8 have the verses of section 20.8. The SHA-256 of section 20.3 is still correct.
- On the build, at 1440 by 900 px and at 390 by 844 px, with no stored value: Romans 8 has no notes control, and the page makes no request for a study file.
- On the build, with the stored value "on": Romans 8 has the ten notes controls with their words, and the page gets `romans.json` one time. The first block of notes has the note labels "Verse 1" to "Verse 4", the words "the flesh" in italics, and the short credit with its exact words and its three addresses. The name of the block for a screen reader is "Notes on verses 1 to 4 of Romans 8". The page has no horizontal scroll at 390 px. Psalms 3 has the three notes controls of section 20.8. Exodus 36 has none.
- The screenshots `switch-1440.png`, `switch-390.png`, and `psalms-3-second-block-390.png` of `docs/screenshots/task-49/`.

The answer to the question of Claude Code, selected by the designer:

- The World English Bible has the words of Romans 16:25–27 as Romans 14:24–26. So the group of Romans 16, verses 25 to 27, has no block on a page of the World English Bible. That page shows no notes control for this group, and its 3 notes do not show there. This follows the rule of section 13.4 for the links. The pages of the two other translations show the control. This is the only group with no block in a translation.

As built, and accepted by the designer:

- The place of a notes control in the King James Version and in the World English Bible: each block of the page goes with its Berean block, and the control is after the last block of the group. The verses 24 to 26 of Romans 14 of the World English Bible are in no group, so the control of the verses 22 to 23 is before them.
- The rules of section 20.8 are in `src/data/studyGroups.ts`. The script runs them, and each study file has the field `groups`. The page does not run them.
- In a block of notes, the notes are in the order of the source file. So the first block of Psalms 7 has "Verse 1" before "Title of the psalm".
- The row "Study notes" has no thin line above it. It is in one part of the list with the row "Dark mode".
- A note label is a paragraph, not a heading, because the section headings of the Bible text are headings.
- The notes control is 8 px below the last line of its group, as the table says. In the pictures of the design it is 6 px lower.
- The space of 26 px below an open block joins with the space above a section heading, and the larger one stays.
- Six older tests changed for the new row: in `e2e/about-translations.spec.ts`, `e2e/darkmode.spec.ts`, `e2e/redletters.spec.ts`, and `e2e/textsize.spec.ts`.
- `scripts/build-study-notes.mjs` imports a TypeScript file. It needs Node 22.18 or newer.
- The largest study file is `psalms.json`: 411,838 bytes, and 118,895 bytes with gzip.

From the report of Claude Code, not checked by the designer: 324 unit tests and 555 tests in the full run pass. 50 of the 58 pairs of screenshots have 0 different pixels, and the 8 other pairs differ only in the new row or in the new sentence of the Sources page. The first report of Claude Code said 54 and 4, and its second report corrected the numbers. The verse at the top stays at its place when the reader sets the switch. The margin labels stay on their lines.

Claude Code committed Task 49 as `60f5dc0` and pushed it. After the push, the designer checked the public site in a browser on 2026-11-23, with the stored value "on":

- The site serves `index-DlaclPfU.js`.
- World English Bible, Romans 16: the last verse is 24, the chapter has 11 notes controls, and no control is for the verses 25 to 27.
- World English Bible, Romans 14: the control "Notes on verses 22 to 23" is before the verses 24 to 26.
- King James Version, Romans 8: the ten notes controls of section 20.8, and the first block of notes has the note labels "Verse 1" to "Verse 4".

The designer removed the two stored values from the browser after the check.

Not checked: a real phone.

## 21. The review of the introductions by ChatGPT, of 2026-11-23

Arthur asked for a second review of the 66 introductions by a model of a different maker. ChatGPT made it on 2026-11-23, from a prompt of the designer. Its report is `docs/reviews/intros-review-chatgpt.md`. Task 50 makes the changes that Arthur decided.

Each introduction keeps `review: "draft"`. This review does not approve an introduction.

### 21.1 What the review did, and what it did not do

- It examined all 377 statements of `public/data/intros.json`. Each one agrees with its record in `docs/CONTENT-SOURCES.md`.
- It opened the 61 pages of the ESV Global Study Bible.
- The 132 fixed pages of Wikipedia and of Wikisource did not load. So it did not check a `critical` part against Wikipedia, it did not check an older view against Easton's Bible Dictionary, and it did not look for a dispute that the site does not show.
- It gave 47 findings: 6 "MUST FIX", 40 "SHOULD FIX", and 1 "NOTE". It found no false statement about the Bible.

The designer compared the findings with the records in `docs/CONTENT-SOURCES.md`, and opened 8 pages of the ESV Global Study Bible in a browser on 2026-11-23: Revelation, Daniel, Jonah, Matthew, Zephaniah, 1 to 3 John, Hebrews, and Malachi. Each claim of ChatGPT that the designer tested is correct.

### 21.2 Decided by Arthur on 2026-11-23

Arthur selected option A of the designer:

1. The changes of section 21.4 go into Task 50.
2. The six conservative parts that give the time of a prophet stay: Deuteronomy, Amos, Jonah, Zephaniah, Zechariah, and Malachi, each in `writtenDetail.conservative`. ChatGPT gave each one as "MUST FIX" and proposed to remove the part, because the ESV page gives the time of the preaching and no date of writing. The reason to keep them: each part says that it is the time of the preaching or of the prophet, so it claims nothing that the source does not say. Without the part, the reader gets only the critical view of the date.
3. A main line gets no "probably" from the ESV page. The words "By tradition" and "about" tell the reader that the line is a view and that the date is not exact.

The rule that follows from point 2, for a later task: where the ESV page gives no date of writing, the conservative part of a `writtenDetail` can give the time of the prophet or of the events, if its words say that it is that time. It must not say that the book was written then.

A known difference, not decided: Nehemiah, Esther, and Job have no conservative part in `writtenDetail`, because the ESV page gives no date. The six books of point 2 have one. A person can see this as not consistent.

### 21.3 A correction of the designer

The designer told Arthur 27 changes. The correct number is 23.

The designer had a group "the word probably is in the detail and not in the main line of the same book", with five findings: Obadiah, Malachi, and 1, 2, and 3 John. The designer then checked all 66 entries. 17 main lines are without a hedge word that their conservative part has, among them Matthew, 1 Timothy, 2 Timothy, Titus, and James, which the designer had put into the group with no change. So four of the five findings are the same case as point 3 of section 21.2: Malachi `written`, and the `author` of 1, 2, and 3 John. They get no change.

Obadiah is different, and it stays in the list: its conservative part lost the word "probably", which its source and its main line have.

### 21.4 The 23 changes

The designer wrote the new words, from the proposals of ChatGPT. Where the two differ, the reason is one of these: a fact has two sentences and 35 words at most, the new words keep the form of the other entries, or the new words stay nearer to the Bible text.

The groups: changes 1 to 16 give plain words for a term that a new reader does not know. Changes 17 and 18 correct a summary that can mislead. Changes 19 to 22 add the date of the ESV page to a conservative part. Change 23 gives back a "probably".

**1. Exodus, `whatItIs`.** Finding F01.

- Old: A narrative of Israel's escape from slavery in Egypt and its journey to Mount Sinai. There God gives the law, and Moses sets up the tabernacle.
- New: A narrative of Israel's escape from slavery in Egypt and its journey to Mount Sinai. There God gives the law, and Moses sets up the tabernacle, a tent for worship.
- Check the new words against: Exodus 40.

**2. Leviticus, `whatItIs`.** Finding F02.

- Old: A book of laws on offerings, priests, purity, and feasts, given by God to Moses. The setting is the Tent of Meeting at Mount Sinai.
- New: Laws that God gives to Moses on sacrifices, priests, feasts, and who can take part in worship. God speaks from the Tent of Meeting, Israel's tent for worship, at Mount Sinai.
- Check the new words against: ESV page, "Problems in Understanding Leviticus". Leviticus 1:1 and 27:34.

**3. Ezra, `whatItIs`.** Finding F05.

- Old: A history of the Jews who returned from the captivity in Babylon, 586 to 538 BC, and rebuilt the temple. Then Ezra the scribe leads more home and deals with marriages to foreign women.
- New: A history of the Jews who returned from the captivity in Babylon, 586 to 538 BC, and rebuilt the temple. Then Ezra the priest leads more home and deals with marriages to foreign women.
- Check the new words against: Ezra 7:11 to 12.

**4. Nehemiah, `whatItIs`.** Finding F06.

- Old: Much of the book is in Nehemiah's own voice. He rebuilds the wall of Jerusalem after he arrives in 445 BC, then reforms the temple, the Sabbath, and marriage.
- New: Much is told in Nehemiah's own voice. Arriving in 445 BC, he rebuilds Jerusalem's wall, restores temple worship, stops trade on the Sabbath rest day, and challenges marriages to foreign women.
- Check the new words against: Nehemiah 13:8 to 30. ESV page, "Author and Date".

**5. Job, `whatItIs`.** Finding F07.

- Old: A long poem in dialogue, set between a prose opening and close. Job, a righteous man who loses his children and wealth, argues with three friends, and then God answers him.
- New: A story told mostly through speeches in poetry, with a short narrated opening and close. Job, an upright man who loses his children and wealth, argues with three friends, and then God answers him.
- Check the new words against: Job 1 and 42.

**6. Jeremiah, `author`.** Finding F10.

- Old: Jeremiah son of Hilkiah, a priest of Anathoth, by tradition, with his scribe Baruch.
- New: By tradition, Jeremiah son of Hilkiah, a priest from Anathoth, with Baruch, who wrote down his words.
- Check the new words against: Jeremiah 1:1, 36:4, and 45:1.

**7. Jeremiah, `authorDetail.conservative`.** Finding F09.

- Old: Conservative scholars hold that Jeremiah and his scribe Baruch left the record. The book names Baruch as his scribe in several places.
- New: Conservative scholars credit Jeremiah and Baruch, who wrote down his words. The book names Baruch in that role in several places.
- Check the new words against: ESV page, "Author and Date".

**8. Micah, `author`.** Finding F15.

- Old: Micah the Moreshite, by tradition.
- New: The prophet Micah, by tradition.
- Check the new words against: Micah 1:1. ESV page, "Author and Date".

**9. Nahum, `author`.** Finding F16.

- Old: The prophet Nahum, by tradition. The book names him as Nahum the Elkoshite.
- New: The prophet Nahum, by tradition. The book names him in its first verse.
- Check the new words against: Nahum 1:1.

**10. Haggai, `whatItIs`.** Finding F18.

- Old: Dated messages from the second year of King Darius that urge the people to rebuild the house of the Lord. They speak to Zerubbabel the governor, Joshua the high priest, and the people.
- New: Dated messages from the second year of King Darius that urge the people to rebuild the temple. They speak to Zerubbabel the governor, Joshua the high priest, and the people.
- Check the new words against: Haggai 1:1 to 9. ESV page, "Theme".

**11. Ephesians, `whatItIs`.** Finding F26.

- Old: A letter about God's plan in Christ, the church as one body, and how believers should live day to day. It opens with a greeting to the saints in Ephesus.
- New: A letter about God's plan in Christ, the church as one body, and how believers should live day to day. It opens with a greeting to the believers in Ephesus.
- Check the new words against: Ephesians 1:1.

**12. Titus, `whatItIs`.** Finding F32.

- Old: A letter from Paul to Titus, whom he left in Crete to appoint elders in each town. It also warns against false teachers and urges good works.
- New: A letter from Paul to Titus, whom he left in Crete to appoint elders, the leaders of a church, in each town. It also warns against false teachers and urges good works.
- Check the new words against: Titus 1:5 to 9.

**13. 1 Peter, `authorDetail.critical`.** Finding F37.

- Old: Most scholars think it comes from a Christian circle in Rome linked to Peter, not from the apostle himself. Many note that the writer seems trained in Greek, rhetoric, and philosophy, unlike a fisherman from Galilee.
- New: Most scholars think it comes from a Christian circle in Rome linked to Peter, not from the apostle himself. Many note that the writer seems trained in Greek, in the skill of persuasive speech, and in philosophy, unlike a fisherman from Galilee.
- Check the new words against: The record of the statement. The fact does not change.

**14. 1 John, `whatItIs`.** Finding F41.

- Old: A letter about walking in the light, loving one another, and faith in Jesus as God's Son. It has no greeting, and it warns its readers against those who deny the Son.
- New: A letter about living truthfully before God, loving one another, and faith in Jesus as God's Son. It has no greeting, and it warns its readers against those who deny the Son.
- Check the new words against: 1 John 1:5 to 10 and 2:3 to 6.

**15. 2 John, `whatItIs`.** Finding F43.

- Old: A short letter from the elder to the chosen lady and her children. It urges love and warns against deceivers who deny that Jesus came in the flesh.
- New: A short letter from the elder to the chosen lady and her children. It urges love and warns against deceivers who deny that Jesus came as a real human being.
- Check the new words against: 2 John 7.

**16. Jude, `whatItIs`.** Finding F46.

- Old: A short letter that calls believers to stand firm for the faith against ungodly men who crept in. It is addressed to those who are called, loved, and kept.
- New: A short letter that urges believers to defend the faith against ungodly people among them who excuse immoral behavior. It is addressed to those called, loved by God, and kept in Jesus Christ.
- Check the new words against: Jude 1, 3, and 4.

**17. Galatians, `whatItIs`.** Finding F25.

- Old: A letter in which Paul argues that non-Jewish believers do not need circumcision or the law of Moses. He wrote it to the churches of Galatia.
- New: A letter to the churches of Galatia. Paul argues that people are made right with God through faith in Christ, not through circumcision or the law of Moses.
- Check the new words against: Galatians 2:15 to 21 and 5:1 to 6. ESV page, "Theme".

**18. Philemon, `whatItIs`.** Finding F34.

- Old: A short personal letter from Paul, a prisoner, to Philemon and the church in his house. Paul asks him to receive Onesimus back as a dear brother, not as a slave.
- New: A short personal letter from Paul, a prisoner, to Philemon and the church in his house. Paul asks him to welcome Onesimus back as more than a slave, as a dear brother.
- Check the new words against: Philemon 15 to 17. ESV page, "Purpose".

**19. Isaiah, `writtenDetail.conservative`.** Finding F08.

- Old: Conservative scholars read chapters 40 to 55 as prophecies for the 500s BC, when God's people were captives in Babylon.
- New: Conservative scholars date Isaiah's work from about 740 BC until after 681 BC. They read chapters 40 to 55 as prophecies for the 500s BC, when God's people were captives in Babylon.
- Check the new words against: ESV page, "Author and Date" and the overview table.

**20. Daniel, `writtenDetail.conservative`.** Finding F11.

- Old: Conservative scholars read chapters 8, 9, and 12 as prophecy of later troubles, such as harm to the temple.
- New: Conservative scholars date the book to the 500s BC. They read chapters 8, 9, and 12 as prophecy of later troubles, such as harm to the temple.
- Check the new words against: ESV page, "Author and Date" and "Key Themes".

**21. 2 Peter, `authorDetail.conservative`.** Finding F38.

- Old: The letter names Peter as an apostle. The writer says he was with Jesus on the mountain and saw him in glory, at 1:16 to 18.
- New: Conservative scholars hold that the apostle Peter wrote it. The letter names him, and the writer says he saw Jesus in glory on the mountain, at 1:16 to 18.
- Check the new words against: ESV page, "Author, Date, and Recipients". 2 Peter 1:1 and 1:16 to 18.

**22. 2 Peter, `writtenDetail.conservative`.** Finding F39.

- Old: The writer says his death is near, so the letter comes from late in the life of Peter.
- New: Conservative scholars date it shortly before the death of Peter, between AD 64 and 67. The writer says that his death is near.
- Check the new words against: ESV page, "Author, Date, and Recipients". 2 Peter 1:12 to 15.

**23. Obadiah, `writtenDetail.conservative`.** Finding F13.

- Old: Conservative scholars place it early in the captivity in Babylon, 586 to 538 BC. That is before Babylon attacked Edom in 553 BC.
- New: Conservative scholars place it probably early in the captivity in Babylon, 586 to 538 BC. That is before Babylon attacked Edom in 553 BC.
- Check the new words against: ESV page, "Author and Date".

### 21.5 The findings with no change

- F03, F12, F14, F17, F19, and F20: point 2 of section 21.2.
- F21 to F24, F27 to F31, F33, F35, F36, F40, F42, F44, F45, and F47: point 3 of section 21.2. Some of these proposals also remove an older view from Easton's Bible Dictionary. ChatGPT did this because it was not able to open Easton. An older view stays.
- F04, Joshua: a note, with no proposal. The main line gives the older tradition, and the conservative part gives the view of the ESV page. Section 4.2 names Joshua as the example for this.

### 21.6 Not checked

- No person and no agent checked the 92 `critical` parts against Wikipedia in this review, or the older views against Easton's Bible Dictionary. The accuracy reviewer checked them in Tasks 4, 4b, and 4c.
- No person and no agent looked for a dispute that the site does not show, in the entries with no "Scholars differ".
- The designer did not check each new word of section 21.4 against its source. Task 50 does this.
- The pages of the ESV Global Study Bible have no fixed revision. They can differ from the pages of 2026-11-13.

### 21.7 Task 50 as built, checked on 2026-11-23

Claude Code built Task 50 in the commit `91d8b73`. It made 19 of the 23 changes. Four statements kept their old words, by step 2 of the task or by the rule against a copied run:

- Change 4, Nehemiah: the new words put the acts of chapter 13 at the arrival in 445 BC. Nehemiah 13:6 to 7 puts them after a later return.
- Change 16, Jude: the new words had a run of 7 words of the fixed Wikipedia page of Jude.
- Change 19, Isaiah: "until after 681 BC" says more than the ESV page, and "Isaiah's work" does not say clearly that it is the time of the prophet.
- Change 22, 2 Peter: the new words had no "probably", and the ESV page has it.

The designer wrote the new words of these four changes. The accuracy reviewer and Claude Code found the faults. The proposal of ChatGPT for Nehemiah had the same fault.

The designer checked these points on 2026-11-23:

- `public/data/intros.json` against the commit before it: 19 statements changed. Each one has the exact new words of section 21.4. The four statements above did not change. Each of the 66 entries has `review: "draft"`.
- Three pages of the ESV Global Study Bible, in a browser. Nehemiah: he arrived in 445 BC and returned for a second visit between 433 and 423 BC. Isaiah: he lived long enough to record a death in 681. 2 Peter: the page has "probably" for the writing shortly before the death of Peter, in AD 64 to 67.

From the report of Claude Code, not checked by the designer: the copy check found 0 runs of 6 words in the 19 new statements. Each of the 377 statements has a record with its exact words. 324 unit tests and 555 tests in the full run pass. The accuracy reviewer did not run again after the last corrections.

Two notes of the accuracy reviewer, with no change: the new words of Leviticus say "God speaks from the Tent of Meeting" with no "mostly", and the ESV page says "primarily". The new words of Jeremiah say "credit Jeremiah and Baruch" and do not say with what.

Not verified, from the accuracy reviewer: no approved source gives the meaning of "rhetoric" that change 13 uses for 1 Peter. The pages of the ESV Global Study Bible and of Wikipedia were read as text copies.

### 21.8 The five changes of Task 51

Arthur accepted the findings behind changes 4, 16, 19, and 22 on 2026-11-23. The designer wrote new words for them. Change D is new: Arthur did not decide it. Remove it from the task if Arthur says so.

**A. Nehemiah, `whatItIs`.**

- Old: Much of the book is in Nehemiah's own voice. He rebuilds the wall of Jerusalem after he arrives in 445 BC, then reforms the temple, the Sabbath, and marriage.
- New: Much of the book is in Nehemiah's own voice. He rebuilds Jerusalem's wall after he arrives in 445 BC, and later restores temple worship, stops Sabbath trade, and opposes marriages to foreign women.
- Check the new words against: Nehemiah 13:6 to 30. ESV page, "Author and Date".
- Reason: Change 4 of section 21.4 put the acts of chapter 13 at the arrival in 445 BC. The word "later" keeps them apart.

**B. Jude, `whatItIs`.**

- Old: A short letter that calls believers to stand firm for the faith against ungodly men who crept in. It is addressed to those who are called, loved, and kept.
- New: A short letter that calls believers to stand firm for the faith against ungodly men who crept in. It is addressed to those who are called, loved by God, and kept in Jesus Christ.
- Check the new words against: Jude 1.
- Reason: Change 16 of section 21.4 had a run of 7 words of the Wikipedia page. The first sentence now keeps its old words, and only the second sentence changes.

**C. Isaiah, `writtenDetail.conservative`.**

- Old: Conservative scholars read chapters 40 to 55 as prophecies for the 500s BC, when God's people were captives in Babylon.
- New: Conservative scholars place the prophet Isaiah from about 740 BC until 681 BC or later. They read chapters 40 to 55 as prophecies for the 500s BC, when God's people were captives in Babylon.
- Check the new words against: ESV page, "Author and Date" and the overview table.
- Reason: Change 19 of section 21.4 said "until after 681 BC" and "Isaiah's work". The ESV page says that Isaiah lived long enough to record a death in 681. The new words name the prophet.

**D. Isaiah, `authorDetail.conservative`.**

- Old: Conservative scholars treat the prophet Isaiah as the writer, from about 740 BC until after 681 BC. They read chapters 40 to 55 as his prophecies for the captivity in Babylon, 586 to 538 BC.
- New: Conservative scholars treat the prophet Isaiah as the writer, from about 740 BC until 681 BC or later. They read chapters 40 to 55 as his prophecies for the captivity in Babylon, 586 to 538 BC.
- Check the new words against: ESV page, "Author and Date".
- Reason: This statement was not in section 21.4. It has the words "until after 681 BC", which the accuracy reviewer did not accept in change 19. The designer added this change so that the two parts of Isaiah agree.

**E. 2 Peter, `writtenDetail.conservative`.**

- Old: The writer says his death is near, so the letter comes from late in the life of Peter.
- New: Conservative scholars hold that Peter probably wrote it shortly before his death, which came between AD 64 and 67. The writer says that his death is near.
- Check the new words against: ESV page, "Author, Date, and Recipients". 2 Peter 1:12 to 15.
- Reason: Change 22 of section 21.4 had no "probably". The ESV page has it.

### 21.9 Task 51 as built, and the one change of Task 52

Claude Code built Task 51 in the commit `94b9ed1`. It made changes A, B, C, and D of section 21.8. The designer checked on 2026-11-23: `public/data/intros.json` against the commit before it has four changed statements, each with the exact new words of section 21.8, and each of the 66 entries has `review: "draft"`.

Change E, 2 Peter, kept its old words. The new words of the designer said that the death of Peter "came between AD 64 and 67". The ESV page has the years in one sentence with "probably", and it does not show if the years are those of the letter or of the death. So the new words put the years outside "probably". The accuracy reviewer found this, and it gave words that keep the years inside "probably". Task 52 uses those words, with no change:

**2 Peter, `writtenDetail.conservative`.**

- Old: The writer says his death is near, so the letter comes from late in the life of Peter.
- New: Conservative scholars hold that Peter probably wrote it shortly before his death, in AD 64 to 67. The writer says that his death is near.
- Check the new words against: ESV page, "Author, Date, and Recipients". 2 Peter 1:12 to 15.

From the report of Claude Code, not checked by the designer: the accuracy reviewer passed Task 51 in its second run. The copy check found 0 runs of 6 words. 324 unit tests and 555 tests in the full run pass.

### 21.10 Task 52 as built, and the end of the review

Claude Code built Task 52 in the commit `46686c9`. The designer checked on 2026-11-23: the conservative part of the date detail of 2 Peter in `public/data/intros.json` has the exact new words of section 21.9.

The result of the review of section 21: 24 statements changed, in Tasks 50, 51, and 52. They are the 23 changes that Arthur decided, and the change of the author detail of Isaiah that the designer added. Each of the 66 introductions has `review: "draft"`.

One open point of Task 52, decided by the designer: the record of the main "Written" fact of 2 Peter in `docs/CONTENT-SOURCES.md` has an older line, "Probably written from prison in Rome, not long before his execution, during AD 64 to 67". The two reviewers read it as a date of the letter. The line stays. It has the order of the words of the ESV page, and the page itself does not show if the years are those of the letter or of the death. No words of the site come from this point: the "Written" fact says "the mid 60s AD".

Not done in this review, and not planned: a check of the 92 `critical` parts against Wikipedia, a check of the older views against Easton's Bible Dictionary, and a search for a dispute that the site does not show.

### 21.11 A correction, and the report of Task 53

The number of `critical` parts is 92: 45 in `authorDetail` and 47 in `writtenDetail`. Sections 21.6 and 21.10 said 91, and the designer told Arthur 91. The two sections have the correct number from 2026-11-23.

Arthur decided on 2026-11-23 that Claude Code makes the checks that the review of ChatGPT did not do. Task 53 is a report only. It changes no introduction. Arthur decides from the report if a later task changes a statement.

### 21.12 The decision after the report of Task 53, and the changes of Task 54

The report of Task 53 is `docs/reviews/task-53-intros-sources-report.md`. It has 74 findings, F01 to F74. The accuracy reviewer confirmed 45 of them. No confirmed finding says that a fact of a statement is false.

Arthur decided on 2026-11-23: four changes of statements, a reason in the record for each of ten missing details, and no "probably" in the older views. Task 54 makes these changes.

The designer wrote the new words of changes A to D. The designer did not read the source pages. The accuracy reviewer checks each change against its source. If the accuracy reviewer gives different words for a change, Task 54 uses the words of the accuracy reviewer. This is the lesson of section 21.10.

**A. Zechariah, `authorDetail.critical`. Finding F02.**

- Old: Most modern scholars think at least two writers produced the book. Some think a disciple of the prophet wrote or edited chapters 9 to 14.
- New: Most modern scholars think at least two writers produced the book. Some think a disciple of the prophet may have written or edited chapters 9 to 14.
- Check the new words against: the fixed Wikipedia page of the record, section "Authorship".
- Reason: the page has a hedge for the disciple, and the old words do not.

**B. Judges, a new `writtenDetail`, and a shorter `authorDetail.conservative`. Finding F31.**

- New `writtenDetail.critical`: Most scholars see Judges as part of one history from Deuteronomy to Kings. Proposals date that history to the 6th century BC, or its first edition to the late 7th century BC.
- New `writtenDetail.conservative`: Conservative scholars hold that the book was probably mostly complete by the reign of King David, 1010 to 970 BC.
- Old `authorDetail.conservative`: Conservative scholars note that Scripture names no writer. They hold that the book was probably mostly complete by the reign of King David, 1010 to 970 BC.
- New `authorDetail.conservative`: Conservative scholars note that Scripture names no writer.
- Check the new words against: the fixed Wikipedia page of the record, section "Composition: The Deuteronomistic History", and the ESV page, "Author and Date".
- Reason: the cover gives the time of King David and no other date. The page says that most scholars put the history from Deuteronomy to Kings much later. The sentence on the time of David moves from the Author detail to the Written detail, because it is about the date. Task 4c step 6 moved the old Written detail to the Author detail because it had no date.
- A condition: the page gives the two dates as the views of two named scholars, Noth and Cross. If the accuracy reviewer says that the new `critical` part is against rule 5, Task 54 does not make change B. It makes no part of it. It writes this line in the record of Judges as an alternative: "No Written detail: the page gives each date of the history from Deuteronomy to Kings as the view of one named scholar. Rule 5 does not permit a line on the view of one scholar."

**C. Isaiah, `authorDetail.critical`. Finding F54.**

- Old: Scholars widely accept that the prophet Isaiah did not write the whole book. Few scholars today credit one person with all of it, or even most of it.
- New: Scholars widely accept that the book has its roots in the prophet Isaiah, and that he did not write all of it. Few scholars today credit one person with most of it.
- Check the new words against: the fixed Wikipedia page of the record, section "Composition: Authorship" and the lead.
- Reason: the page gives two halves of one view with the same strength word. The old words have only the half that says what Isaiah did not write.

**D. 1 John, `writtenDetail.critical`. Finding F07.**

- Old: A standard textbook dates it between about AD 95 and 110, probably in Ephesus.
- New: A standard textbook says it probably comes from Ephesus, between about AD 95 and 110.
- Check the new words against: the fixed Wikipedia page of the record, the lead.
- Reason: the hedge of the page applies to the place and to the date. In the old words it applies to the place only.

**The record lines for the ten missing details.** Each line goes into the record of its book in `docs/CONTENT-SOURCES.md`. It starts with "No Author detail:" or "No Written detail:". Its first sentence says what the page says, from the finding and the text copy of the page. Then it gives the reason:

| Finding | Book | Fact | The reason |
|---|---|---|---|
| F30 | Joshua | Author | The cover already shows the doubt: the Author statement does not give the traditional name as the author, and gives that name only as an older view. |
| F32 | Ruth | Author | The same reason as for Joshua. |
| F33 | 1 Samuel | Author | The same reason as for Joshua. |
| F34 | 2 Samuel | Author | The same reason as for Joshua. |
| F37 | Lamentations | Author | The same reason as for Joshua. |
| F44 | Hebrews | Author | The same reason as for Joshua. |
| F35 | Song of Solomon | Author | The cover already shows the doubt: the Author statement says that Solomon was probably not the writer. |
| F41 | Galatians | Written | The cover already gives an early date and a late date: about AD 48, and the late 50s AD as an older view. |
| F42 | Philippians | Written | The strength word of the cover agrees with the page: the cover has "probably in Rome". The other places of the page get no detail. |
| F46 | 3 John | Written | Each different date of the page is the view of one named scholar. Rule 5 does not permit a line on the view of one scholar. |

The records of Lamentations, Galatians, and Philippians have the line "No detail: the sources show no dispute for the Author fact or the Written fact." This line is not correct for the fact of the finding. Task 54 replaces it with two lines: the new line for the fact of the finding, and a line with the old reason for the other fact.

**Three rules for the record.** Task 54 adds them to the section "The authorship rule and the five rules" of `docs/CONTENT-SOURCES.md`, with the date 2026-11-23:

1. The words "An older view names ..." and "An older view gives ..." report that the view is there. They do not say that the view is correct. Thus they do not carry the hedge word of Easton's Bible Dictionary, and rule 4 does not apply to them. This settles findings F08, F09, F10, F11, F12, F14, F15, F19, F21, F22, F23, F25, and F28.
2. Where the ESV Global Study Bible leads a main line by rule 3 and the record also names Easton, the strength of the main line follows the ESV page and the decision of section 21.2 of `docs/DESIGN.md`. A different strength word in Easton is not a fault. This settles findings F16, F17, F18, F24, F26, F27, and F29.
3. A `critical` part is a short summary. It does not have each common view of the Wikipedia page. The report of Task 53 lists the views that the parts do not have, findings F47 to F74. Only finding F54 causes a change.

The designer added rules 2 and 3 to make the record complete. Arthur did not decide them one by one. They change no word of the site.

No change: the other findings of check 1 (F01, F03 to F06), findings F13 and F20, the findings of check 3 that the record already answers (F36, F39, F40, F43) or that are not confirmed (F38, F45), and the part "Other points of the readers" of the report. No person and no agent gave the "Other points" a second reading.

---

## 22. Links in the study notes, of 2026-11-23

This section adds links to the Aquifer notes of section 20. A reference to a passage or to a different note becomes a link. A tap on it opens the link pop-up of section 7.7. Task 55 builds it.

This section replaces the line of section 20.8 that says that these words are plain text, and point 7 of section 20.10.

### 22.1 Decided by Arthur on 2026-11-23

- The references in the study notes are links.
- A link has the color of the group of its book, the same as a reference in the cross-reference line of section 7.7. Arthur selected this from two pictures. The other picture had an underline and the text color.
- The pictures are in `docs/screenshots/study-links-design/`. They are a mock-up that a script made on the built page of Task 49. The pop-up frame in them is the real pop-up.

### 22.2 What the source gives

The numbers are from a count by the designer in the source files of commit `d903df3d9bdbd6399fe83fc3d7046ea29e024962`, against the Berean data of the site.

- 39,112 `<data class="bible-ref">` tags. Each one has `data-start-ref` and `data-end-ref`, 8 digits each: 2 for the book, 3 for the chapter, 3 for the verse. Example: `45007023` is Romans 7:23.
- 1,244 `<data class="resource-ref">` tags. 1,123 have `data-resource-code="AquiferOpenStudyNotes"` and a `data-content-id` that is the number of a note of the source. 121 have a different code: 92 themes, 25 profiles, and 4 book introductions. The site does not have these texts.
- 6 `bible-ref` tags have a tag inside: `em`, `span`, or `sup`.

A link comes only from one of these tags. The site does not make a link from the words of a note.

### 22.3 The rule: which reference is a link

1. A `bible-ref` tag is a passage link when its two ends are in one book, each end is a verse of the Berean data, and the end is not before the start. 39,103 tags are passage links. A verse that the Berean data has only as a note of the publisher is a verse of the Berean data. Example: Mark 9:44.
2. The 9 other `bible-ref` tags are plain text: 5 have their ends in two books, 3 have an end verse that is not in the Berean data, and 1 has a start verse that is not in the Berean data.
3. A `resource-ref` tag with the code `AquiferOpenStudyNotes` is a note link when its number is a note of the site. 1,123 tags are note links: 918 to a note of the same book, and 205 to a note of a different book.
4. The 121 other `resource-ref` tags are plain text.
5. The words of a link are the words between the tags, with no change. The check of the words of section 20.3 must give the same SHA-256 values as before.
6. A tag inside a link stays by the rules of section 20.3: `em` and `sup` stay, and `span` goes.

### 22.4 The rule: which text the pop-up shows

1. All verses: a passage link whose two ends are in one chapter, when the passage is not the whole chapter. 37,132 links. A long passage scrolls in the text area, as built.
2. The first verse, with the label "First verse": a passage link that is one whole chapter or more (1,614 links), or whose ends are in two chapters (357 links). This is the rule of 2026-11-14 for the cross-reference line, section 7.7. A whole chapter starts at verse 1 and ends at the last verse of the chapter in the Berean data.
3. The text is in the selected translation, as built for all pop-ups.

### 22.5 The data

A content gets two new elements. Each one has one object after its name, then its nodes.

- A passage link: `["ref", {"b": "romans", "c": 7, "v": 23}, "7:23"]`. A passage of more than one verse has `"c2"` and `"v2"` also. A link of rule 2 of section 22.4 has `"first": true` also.
- A note link: `["note", {"b": "romans", "id": "25719", "c": 6, "v": 19}, "study note on 6:19"]`. `b` is the book of the note, and `id` is the number of the note. `c` and `v` are the chapter and the verse of the start of the range of the note. Section 22.11 added `c` and `v`.

No other element has an object. The build stops on an object with a different key. `scripts/build-study-notes.mjs` writes the two elements into the files of `public/data/study/`, also into `about-psalms.json`.

### 22.6 The link on the page

- The element is `<a class="rd-study-ref">` with `href` to the first verse of the passage, or to the first verse of the range of the note. It has `aria-haspopup="dialog"`. It is not a `<button>`, because a button does not break across two lines.
- A plain click or the Enter key opens the pop-up. A click with a modifier key follows the `href`, as built for "Go there".
- The look: weight 600, the color of the group of the book of the link, no underline, and an underline with the pointer on it. The font, the size, and the line height are those of the note. The link has no padding. The color is a color name of the group, as in the cross-reference line. No color value in a component.
- The link has no `aria-label`. Its name is its words.
- The links show in each place that shows an Aquifer note: the blocks of notes of section 20.8, and the Aquifer notes of "About this chapter" in the 132 psalms of section 20.5.
- The switch "Echo links" does not change these links.

### 22.7 The pop-up of a passage link

The pop-up is the link pop-up of section 7.7, with these lines:

- The band: the group of the book of the passage.
- The title: the name of the passage, for example "Hebrews 10:6" or "Romans 8:5-9". For whole chapters: the book and the chapters, for example "Romans 5–7".
- The kind line: "Reference in the study note on Romans 8:3". The passage name in it is the range of the note that has the link. For a title note: "Reference in the study note on the title of Psalm 51".
- The label "First verse", if rule 2 of section 22.4 applies.
- The text of the passage.
- The source line: "The reference is from the Aquifer Open Study Notes."
- "Go there" and "Stay here". "Go there" goes to the first verse of the passage, and the trail gets a step, as built.

### 22.8 The pop-up of a note link

- The band: the group of the book of the note.
- The title: the name of the range of the note, for example "Romans 6:19".
- The kind line: "Study note, from the notes on Romans 8:3".
- The text of the range of the note, by the rule of section 22.4.
- The note: a rule on the left as in a block of notes, the note label of section 20.8, the content, and the short credit of section 20.6. A note never shows without a credit.
- The references in a note in a pop-up are plain text. A pop-up does not open a second pop-up.
- If the note does not fit, the note area scrolls and takes the keyboard focus, as the text area does. A reader must be able to read each word of the note. The longest note of a note link has 402 words: "study note on Daniel 9:27", in the note on Daniel 11:22.
- "Go there" goes to the first verse of the range of the note. It does not open the block of notes there.
- The page gets the study file of the book of the note when the pop-up opens. If the file does not load, the pop-up says "The note did not load."

### 22.9 Selected by the designer, without a decision by Arthur

1. The first-verse rule of section 22.4 for a passage in two chapters.
2. The words of the kind lines and of the source line. The pictures showed them.
3. The pop-up of a note link shows the text of the passage above the note.
4. No link in a pop-up.
5. "Go there" of a note link does not open the block of notes.
6. No `aria-label` on a link.
7. The 9 `bible-ref` tags of rule 2 of section 22.3 are plain text. Some are faults of the source, for example "2 Chronicles 17:1–21:1" with the end 2 Chronicles 17:21.

### 22.10 Weak points, and not checked

- A note with many references has many colors. One note of the source has 56 references.
- The files of `public/data/study/` become larger. They had 6,593,568 bytes before Task 55, and 2,051,543 bytes with gzip. The first build of Task 55 gives 8,616,728 bytes, and 2,367,960 bytes with gzip. The designer gave 6,594,592 bytes at first. That number was not correct.
- Not checked: dark mode, the King James Version, the World English Bible, a keyboard, a screen reader, a real phone.
- Not checked: the contrast of each group color at the size of a note on the background of a block of notes. The automatic accessibility tests of Task 55 check it.

### 22.11 After the first build of Task 55: the answer of the designer, of 2026-11-23

Claude Code built Task 55 and stopped before the commit with one question: sections 22.5 and 22.6 did not agree on the `href` of a note link. This was a fault of the design. The designer checked the 67 built files: they have 39,103 passage links and 1,123 note links, and each note link points to a note of its book file.

The answer is (b). Do these steps, then commit and push Task 55:

1. Add `c` and `v` to each note link, as section 22.5 says now. The `href` of a note link is the first verse of the range of the note from the start. Remove the code that changes the `href` when the study file loads. The 1,123 note links add about 16,000 bytes.
2. Change one sentence of the Sources page, in the paragraph on the Aquifer Open Study Notes. Old: "It does not show the links of the files." New: "The references of the notes to passages and to other notes are links on this site. The site does not show the other links of the files." Change section 20.9 and each test that has the old words.
3. Correct the line of section 15 of `docs/DATA-SOURCES.md` that has the size 5,788,414 bytes: give the size after this build.
4. Add one browser test for one of the three links to a verse that the Berean data has only as a note: Mark 9:44, Mark 9:46, or Mark 11:26. Test the pop-up in the Berean Standard Bible and in the King James Version.
5. Run the build of the notes. The numbers of sections 22.3 and 22.4 and the SHA-256 values of the words must be the same as in the first build. Record the new size.
6. Run the reviewer agent, `npm run lint`, `npm run build`, `npm test`, and `npm run test:e2e`. With the switch "Study notes" off, the only permitted pixel change is the new sentence of the Sources page.

Accepted as built, with no change:

- A verse that the Berean data has only as a note is a verse of the Berean data. Rule 1 of section 22.3 says so now.
- The title "Study note" while a note loads and if it does not load, and the title "…" of a passage link with "First verse" until the text loads.
- `src/book/LinkPopup.tsx` is in two parts, a frame and the content of a link.
- The two older tests that changed for the links.

---

## 23. The third review of the introductions, by a model, of 2026-11-24

### 23.1 What it is

Arthur selected on 2026-11-24 to give his approval of the 66 introductions. The designer made a review page for him, with "Approve" and "Needs a change" for each book. The page is an artifact in Arthur's Claude account, not a part of the site.

The page then got 66 decisions in 11 minutes: 24 with "Approve" and 42 with "Needs a change" and a note. The notes give new words and web sources. Arthur decided on 2026-11-24 that this is a review by a model. It approves no introduction. Each of the 66 introductions stays `review: "draft"`.

The text of the review is `docs/reviews/intros-review-model-2026-11-24.md`.

### 23.2 What the designer found

- The notes quote the introductions correctly.
- The designer compared 16 statements that the notes call wrong or not supported with their records in `docs/CONTENT-SOURCES.md`. In all 16, the site says what its approved source says. The notes disagree with the approved sources, or with the rule that the cover gives the traditional view. The designer did not open the source pages again.
- 36 of the 42 notes cite a source that is not approved. 18 notes cite the wiki of the Society for Old Testament Study, and 9 cite the Bible site of the United States Conference of Catholic Bishops.
- 22 notes ask for a weaker count word, for example "Many critical scholars" for "Most scholars". Task 53 found that the count words of the site agree with Wikipedia in 85 of 92 `critical` parts.
- About 8 notes ask that the cover says that a date or an author is disputed. Section 4.2 says that the cover gives the traditional view.
- Five small changes fit the rules as they are: Lamentations "by an eyewitness", the survey of 2011 in Ephesians, Colossians, and 2 Thessalonians, and "the year" in Ecclesiastes. They are not decided. They wait for the decision after the report of Task 56.

### 23.3 Decided by Arthur on 2026-11-24

Arthur selected the option "Open the sources": a report on the wiki of the Society for Old Testament Study as a possible new source. Task 56 is that report. It changes no introduction and no rule. Arthur decides from the report.

### 23.4 What the designer read of the wiki, on 2026-11-24

The designer read these pages with a fetch tool. The tool gives a summary, not the text of a page. Task 56 must check each point on the pages.

- The Society for Old Testament Study is a learned society in Great Britain, from 1917. Its home page calls the wiki an A to Z reference on the Hebrew Bible and its world, written and maintained by members of the Society. The address is `https://www.sots.ac.uk/wiki/`.
- The wiki page says that its articles are signed, and that the wiki is not an encyclopaedia of record. The article on Numbers showed no author and no date to the tool.
- The foot of each page has "© 2026 The Society for Old Testament Study". The page of policies has no policy on the use of the content by a different site.
- A news line of 1 September 2026 says that the website of the Society was built again. An address or a text can thus be new.
- The article on Numbers has about 1,800 words, a section "Date and authorship", and a list "Further reading" with three commentaries. It says that scholars have no consensus now on how the first five books were formed. The `critical` part of the site for the Written fact of Numbers says "Most modern scholars think", from Wikipedia.
- The wiki is on the Old Testament only. It cannot be a source for the 27 books of the New Testament.

### 23.5 Decided by Arthur on 2026-11-24, after the report of Task 56

The report of Task 56 is `docs/reviews/task-56-sots-wiki-report.md`. Arthur selected: the wiki of the Society for Old Testament Study is a check, not a source.

The rule:

1. The site takes no word, no fact, and no count word from the wiki. The wiki is not in the table of approved sources.
2. Where an article of the wiki contradicts a `critical` part, and the two readings of Task 56 agree, the part must not give the point as agreed. The part then does one of three things: it names the kind of work that the Wikipedia page cites for the point, it adds the other common view that the same Wikipedia page gives, or it leaves the point out.
3. Each word of the new part comes from the fixed Wikipedia page of the record, as before.
4. The record of such a part gets one line that starts with "Check:". It names the article of the wiki, the address of its copy in the Internet Archive from the report of Task 56, and the point that the article contradicts.

Why the wiki is not a source: its articles show no author, no date, and no version. The report found five faults that a reader can see, and two articles of the wiki that disagree. The wiki has the Old Testament only. Of 78 claims and new sentences that the review of the model credits to the wiki, 44 are not in the article and 2 are against it. Thus the notes of the review do not go onto the site as written.

### 23.6 The eleven changes of Task 57

The designer wrote the new words. The designer did not read the Wikipedia pages. The accuracy reviewer checks each change against its source. If the accuracy reviewer gives different words, Task 57 uses its words. If no words agree with the source and with rule 2 of section 23.5, the part keeps its old words, and the report says so.

Changes A to E fit the rules as they were. Changes F to K come from the rule of section 23.5.

**A. Lamentations, `written`.**

- Old: Probably soon after Babylon destroyed Jerusalem about 586 BC, by an eyewitness. An old tradition places the writing in a cave outside Jerusalem.
- New: Probably soon after Babylon destroyed Jerusalem about 586 BC. An old tradition places the writing in a cave outside Jerusalem.
- Check against: the ESV page and the fixed Wikipedia page of the record.
- Reason: the ESV page says "eyewitness", and the Wikipedia page says in one place that the writers did not necessarily see the events. Rule 2 of the five rules permits a fact from one approved source only when no approved source contradicts it. Three reviews named this line.

**B. Ephesians, `authorDetail.critical`.**

- Old: Many scholars doubt that Paul wrote it, because its style, words, and view of the end times differ from his. A survey in 2011 found 39 of 109 scholars for Paul, 42 against, and 28 unsure.
- New: Many scholars doubt that Paul wrote it, because its style, words, and view of the end times differ from his. A 2011 survey at a British New Testament conference found 39 of 109 scholars for Paul, 42 against, and 28 unsure.
- Check against: the fixed Wikipedia page of the record, section "Composition: Authorship".
- Reason: the page says what the survey was. The old words do not, and a reader can take it for a survey of all scholars.

**C. Colossians, `authorDetail.critical`.**

- Old: Many scholars think an early follower of Paul wrote it, because of its words, style, and teaching. A survey in 2011 found 56 of 109 scholars for Paul, 17 against, and 36 unsure.
- New: Many scholars think an early follower of Paul wrote it, because of its words, style, and teaching. A 2011 survey at a British New Testament conference found 56 of 109 scholars for Paul, 17 against, and 36 unsure.
- Check against and reason: as for change B.

**D. 2 Thessalonians, `authorDetail.critical`.**

- Old: Critical commentators are about evenly split on whether Paul wrote it. A wider survey of 111 scholars in 2011 found 63 for Paul, 13 against, and 35 unsure.
- New: Critical commentators are about evenly split on whether Paul wrote it. A 2011 survey of 111 scholars at a British New Testament conference found 63 for Paul, 13 against, and 35 unsure.
- Check against and reason: as for change B. The word "wider" goes, because a survey at one conference is not shown to be wider.

**E. Ecclesiastes, `writtenDetail.critical`.**

- Old: Critical scholars date it between about 450 BC and 180 BC, the year Ben Sira, a Jewish writer, quotes it. They differ over whether it shows Greek thought, which would point to Greek rule, from 332 BC.
- New: Critical scholars date it between about 450 BC and 180 BC, when Ben Sira, a Jewish writer, quotes it. They differ over whether it shows Greek thought, which would point to Greek rule, from 332 BC.
- Check against: the fixed Wikipedia page of the record, section "Composition: Title, date and author".
- Reason: the record says that the page has "when". The words "the year" say more than the page.

**F. Nehemiah, `authorDetail.critical`. Finding W05 of Task 56.**

- Old: Whether Nehemiah's account in his own voice is genuine is now very controversial. Minimalists, scholars who accept little of the story as history, doubt that he existed.
- New: A recent history of Israel says that it is now very controversial whether Nehemiah's account in his own voice is genuine. Minimalists, scholars who accept little of the story as history, doubt that he existed.
- Check against: the fixed Wikipedia page of the record, the lead. The record says that the page cites one work for this, a history of ancient Israel of 2023.
- The point that the wiki contradicts: the article says that most scholars see the account as more or less authentic.

**G. Nehemiah, `writtenDetail.critical`. Finding W06.**

- Old: Ezra and Nehemiah as one book may have had a first edition early in the 4th century BC.
- New: Ezra and Nehemiah as one book may have had a first edition early in the 4th century BC. Editing continued for centuries after that.
- Check against: the fixed Wikipedia page of the record, section "Composition and date". Finding F51 of Task 53 says that the page has the later editing.
- The point that the wiki contradicts: the article puts the work that joined Nehemiah to Ezra later, in the 3rd or early 2nd century BC.

**H. Psalms, `writtenDetail.critical`. Finding W11.**

- Old: The psalms were written over at least five centuries, from the 10th to the 5th century BC or later. Scholars of the Septuagint, the early Greek translation, argue that the collection stayed open until the 1st century AD.
- New: The psalms were written over five centuries or more, from the 10th century BC on. Many scholars think they became one collection in the second temple period, though scholars of the Greek translation argue it stayed open until the 1st century AD.
- Check against: the fixed Wikipedia page of the record, sections "Composition: Origins" and "Composition: Editorial agenda". Finding F53 of Task 53 says that the page has the view of many scholars. The new words have no years for the second temple period. If the page gives years and the part stays at 42 words or fewer, add them.
- The point that the wiki contradicts: the article says that the book was probably compiled by the 2nd century BC at the latest.

**I. Ezekiel, `authorDetail.critical`. Finding W18.**

- Old: The book took shape through a long, complex process and may not keep the prophet's exact words. Scholars do agree that Ezekiel himself wrote the prophecy down.
- New: The book shows much unity and likely reflects the prophet himself, but it took shape through a long process and may not keep his exact words. Two commentaries say that Ezekiel wrote the prophecy down himself.
- Check against: the fixed Wikipedia page of the record, the lead, "Life and times of Ezekiel", and "Textual history". The record says that the page cites two commentaries for the last point.
- The point that the wiki contradicts: the article says that other persons likely did the writing after the death of Ezekiel.

**J. Zechariah, `writtenDetail.critical`. Finding W25.**

- Old: Most scholars date chapters 9 to 14 to the 5th century BC, well after chapters 1 to 8. Those later chapters name no event that can be dated.
- New: An introduction to the Old Testament says that most scholars date chapters 9 to 14 to the 5th century BC, well after chapters 1 to 8. Those later chapters name no event that can be dated.
- Check against: the fixed Wikipedia page of the record, sections "Authorship" and "Historical context". The record says that the page cites one introduction for the count word.
- The point that the wiki contradicts: the article gives a wider range for these chapters, from the late 6th to the late 3rd century BC.

**K. Malachi, `writtenDetail.critical`. Finding W27, and finding F04 of Task 53.**

- Old: Most scholars think editors added to the book in several stages. Its oldest parts date to about 500 BC, and it was almost complete by about 180 BC.
- New: A recent commentary says that most scholars think editors added to the book in several stages, with the oldest parts from about 500 BC. A handbook on the prophets says that it was almost complete by about 180 BC.
- Check against: the fixed Wikipedia page of the record, the lead with its footnote. The record says that the page cites a commentary of 2011 and a handbook of 2021.
- The point that the wiki contradicts: the article says that all agree on the time of Persian rule, and that the book seems to come from one writer.

### 23.7 No change, and not decided

- The other 31 notes of the review get no change. The review stays in `docs/reviews/` as a record.
- The other 21 `critical` parts of the 18 books keep their words. For 12 of them the two readings of Task 56 agree on WEAKER, STRONGER, or DIFFERENT with a different count word only. Rule 1 of section 23.5 gives the wiki no count word.
- The four cover statements with a finding of step 6 of Task 56 keep their words: Psalms, Proverbs, Ecclesiastes, and Song of Solomon. The cover gives the traditional view. Three of them do not have the words "By tradition". Arthur did not decide on this.
- The notes on the 27 books of the New Testament cite other sources. No task checked those sources.
- No introduction is approved. Arthur's own reading is the step after Task 57.

---

## 24. Quotations: cross-references in all four directions, of 2026-12-07

### 24.1 The decision

Arthur asked on 2026-12-07 for all cross-referencing quotes in four directions: NT to OT, NT to NT, OT to OT, and OT to NT. The chat measured the data first. Arthur then chose these three things:

1. Option C. The quotation lines stay as they are. A switch adds cross-reference lines in all four directions.
2. A slider sets how many links a pair of books needs. The first value is 10.
3. For the books that have no cross-reference line at the selected value, nothing special happens. The page says how many books have none.

### 24.2 What the data has

- The page had one source, the Bible Quotation Database. It has quotes of the OT in the NT only. `public/data/quotation-pairs.json` has 129 book pairs and 523 quotation links, all NT to OT.
- OT to NT is not a quotation direction. An OT book cannot quote an NT book, because it is older. The list "Books that quote it" on the page shows these same links from the OT side. Nothing is added for it.
- NT to NT: no approved source has quotation data. Known cases exist, for example 1 Timothy 5:18 and Luke 10:7. Rule of section 4.5: the site has no link that no source gives, and no person adds a link by hand.
- OT to OT: one possible source, T'OMIM, CC BY 4.0, on Zenodo (record 19135731, DOI 10.5281/zenodo.19135731). The page of the record says it has 554 narrative pairs of the Chronicles tradition and 256 poetic pairs. It is not an approved source. Task 58 is a report on it. The chat could not download it, and did not read its content.
- The Bible Quotation Database has 47 more NT to OT book pairs. The fit rule of section 4.5 made them echo links, so the quotation lines do not show them. This section does not change that.
- Cross-references of all four directions: the OpenBible.info set, which the site has already. They are echo links. They have no direction.

### 24.3 The rules

1. The quotation lines do not change. Same data, same colors, same thickness.
2. The first sentence of the page stays as Arthur decided it in section 7.8: "Which books of the New Testament quote which books of the Old Testament." The chat adds one sentence after the sentences that are there now: "Switch on Cross-references to see which books refer to each other in any direction. A cross-reference is not a quotation." This sentence is a value of the chat.
3. A cross-reference line joins two books. Its source is the OpenBible.info set only. The links are those of `readOpenBible` in `scripts/links-common.mjs`: a row and its reverse are one link, with the higher votes. A link counts if it has 20 votes or more, the limit of section 4.5. A link between two passages of the same book does not count.
4. The count of a pair of books, `n`, is the number of such links between the two books.
5. A pair that has a quotation line gets no cross-reference line. The quotation line takes priority, as in section 4.5.
6. A cross-reference line has no direction and no color of a group. Its color is the name `--quote-name-dim`. It is dashed, and it is under the quotation lines.
7. The limit. A pair shows if `n` is the value of the slider or more. The slider goes from 1 to 50 in steps of 1. The first value is 10. It is the number of links that the chat used in its first render. A change of the slider does not change a quotation line.
8. The slider shows only when the switch is on.
9. A selected book. Its cross-reference lines are bright and the other lines are dim, as for the quotation lines. The list of the book gets a third group, "Cross-references", after "Books that quote it". It has the books with a line at the selected limit, with `n` for each, with most links first, then Bible order. A book with no such line shows "None."

### 24.4 The look: values of the chat, with no decision of Arthur

Arthur approved the look from the renders of 2026-12-07 in the chat, at 1440 px and at 390 px.

- The switch. A row below the first paragraph, with the shape and the words of the other switches: the label "Cross-references" and the state "On" or "Off". It is off at the first visit. It stores nothing.
- The slider row, below the switch row, with a visible label "Least links for a line", the slider, its value, and the count of lines. Example: "10  247 lines". This is the count before Task 64. Section 24.7 replaced the slider. The value of the slider stays in the state of the page and is not stored.
- When the count of books with no cross-reference line is above 0, the row says it after the count: "15 books have no cross-reference line at this setting." The count uses the cross-reference lines only. A book with a quotation line but no cross-reference line is in the count.
- The slider is a native range input with a label. Its target is 24 px high or more. The line `accent-color` takes the name of the color of the switch.
- A cross-reference line. Stroke `--quote-name-dim`. Dash "3 3". Width: the quotation line width of the same count step, times 0.55, and 0.6 at the least. Opacity 0.22. With a book selected: 0.7 for a line of the book and 0.03 for the others. The quotation line has 0.4 and, with a book selected, 0.9 and 0.04, as now.
- The names of the books. With a book selected, a name with a line to it, quotation or cross-reference, keeps its color. Other names are gray, as now.
- The foot line of the page. With the switch off it is as now. With the switch on it has a second sentence: "Gray dashed lines are cross-references of OpenBible.info, with 20 votes or more. A line needs the number of links that the slider shows."
- The Sources page. The section "Links between passages" says that the Quotations page also counts the OpenBible.info links for each pair of books, with 20 votes or more. This is the statement of a change of the data that CC BY 4.0 asks for.

### 24.5 The numbers

The chat made these numbers with `scripts/build-crossref-pairs.mjs` on 2026-12-07. Task 64 made them again on 2026-12-08, with the OpenBible.info data of 2026-12-07 of section 27. The table has the numbers of Task 64.

| Number | Value |
|---|---|
| Links of `readOpenBible` | 301,528 |
| Links with 20 votes or more | 16,070 |
| Pairs of books with at least one such link | 1,145 of 2,145 |
| Of these, pairs with a quotation line, left out | 125 |
| Pairs in `public/data/crossref-pairs.json` | 1,020 |
| OT to OT, between the testaments, NT to NT | 363, 370, 287 |
| Largest `n` | 357, Psalms with Isaiah |
| Pairs with `n` of 1, 3, 5, 10, 20, 50 or more | 1,020, 578, 419, 249, 147, 38 |
| Books with no cross-reference line at 10 | 15 |
| File size of `crossref-pairs.json` | 42,535 bytes |
| SHA-256 of `crossref-pairs.json` | `5683646f2d0092eb0485feda65b5e5a8c89cf79d87173da0880def942ffaa29f` |

Before Task 64, with the data of 2026-11-09: links with 20 votes or more 15,901; pairs with at least one such link 1,139; pairs 1,014; OT to OT, between the testaments, NT to NT 361, 367, 286; largest `n` 352, Psalms with Isaiah; pairs with `n` of 1, 3, 5, 10, 20, 50 or more 1,014, 574, 414, 247, 146, 37; 15 books with no line at 10; 42,286 bytes; SHA-256 `e09347956c1684878d27e8d02dfbf594c2569f79cf053ac910b4ea076013a9cc`. The links of `readOpenBible`, the pairs left out for a quotation line, and the books with no line at 10 do not change.

If your numbers differ, find the cause and give it. Do not change the code to make the numbers agree.

The renders of the chat used a simpler merge of the rows and gave 251 lines at 10. The number of the script, 247, was the correct one before Task 64. From Task 64 it is 249.

### 24.6 Known limits

- A cross-reference line has no direction, because the source has none.
- The count of a pair grows with the length of the two books. At 10, 15 short books have no line, for example Jude and Philemon. Arthur chose on 2026-12-07 to leave this as it is, with the slider and the sentence of 24.4.
- With the switch on and a low limit the diagram is dense. At 1 the page shows 1,020 gray lines. Before Task 64: 1,014.
- NT to NT and OT to OT have no quotation line until Task 58 and a decision of Arthur.
- No one checked the page with a screen reader, in dark mode, or on a real phone.

### 24.7 The line steps, of 2026-12-08

Arthur chose on 2026-12-08 the line steps in place of the slider. The chat made three variants in a prototype on the real Quotations page, with the real data. Arthur chose variant B, "Bar steps". The prototype is on the local branch `prototype/line-steps`, commit `91557b3`, in the files `src/reference/LineStepsPrototype.tsx` and `src/reference/lineStepsPrototype.css`. It is a reference for the look only. Do not merge the branch.

This section replaces rule 2 of 24.1, rules 7 and 8 of 24.3, and the bullets of 24.4 about the slider row and the slider. Where 24.1 to 24.6 say "the slider", the line steps are correct.

The rules:

1. The line steps have six steps, one for each limit of 24.5: 50, 20, 10, 5, 3, and 1. A pair shows if `n` is the limit of the selected step or more.
2. The order is few lines first: 38, 147, 249, 419, 578, and 1,020 lines. The page counts the lines from `public/data/crossref-pairs.json`. No person writes a count by hand. Before Task 64: 37, 146, 247, 414, 574, and 1,014 lines.
3. The first step is the limit 10, with 249 lines. Before Task 64: 247 lines. The selected step stays in the state of the page and is not stored.
4. The line steps show only when the switch "Cross-references" is on. A change of the step does not change a quotation line.

The look: values of the chat, with Arthur's choice of variant B.

- The label above the steps: "How many cross-reference lines". Inrond 15 px, weight 600, `--ink`.
- The row: the steps side by side, aligned at the bottom, with 6 px between them. In the wide layout the row is 420 px wide at most. In the narrow layout it is as wide as the column.
- A step is one control with three parts, from the top: a bar, the count of lines, and the limit.
- The bar. Its height is 4 px plus 56 px times the square root of the count divided by the largest count. So the step of 38 lines still has a bar. Before Task 64: the step of 37 lines. It is 70% as wide as the step, with top corners of 3 px. Not selected: `--switch-off`, opacity 0.45. Selected: `--ink`, opacity 1.
- The count of lines: Inrond 14 px, `--ink`, with figures of one width. Selected: weight 700. A count of 1,000 or more has a comma.
- The limit: the number and "+", for example "10+". Inrond 12 px, `--ink-secondary`.
- A step under the pointer has the background `--hover`, with corners of 6 px.
- The sentence below the row, in `--ink-secondary`, 15 px: "249 lines: pairs of books with 10 links or more. 15 books have no cross-reference line at this setting." Before Task 64 the count was 247. The second sentence shows only when the count of books with no cross-reference line is above 0, by the rule of 24.4.
- The foot line of the page, with the switch on, ends: "A line needs the number of links that the selected step shows."

Keyboard and screen reader:

- The six steps are one radio group with the name "How many cross-reference lines". The group is one stop of the Tab key. The arrow keys move the selection and the focus to the next step or the previous step, and wrap at the ends.
- The name of a step is the count and the limit, for example "249 lines, 10 links or more". Before Task 64: "247 lines, 10 links or more".
- The sentence below the row is a polite live region. Task 60 says if it gives a problem in the axe check, as Task 59 step 10 did for the slider value.

Not checked in the prototype: an axe check, a screen reader, a real phone, dark mode at 375 px, and a selected book with the line steps on.

## 25. Quotations: parallel passages, of 2026-12-08

### 25.1 The decision

Task 61 is a report on the UBS Parallel Passages Database: `docs/reviews/task-61-ubs-report.md`. Arthur read its four choices on 2026-12-08 and chose choice 3: a new kind of line, "parallel passages", with its own color and its own switch. With this choice, Arthur approves the UBS database as a source of the site, for this one use.

The licence rule that Arthur accepted on 2026-12-08, with the answer of the chat:

1. The code of the site stays `GPL-3.0-or-later`. Nothing in this section changes it.
2. The data file made from the UBS database, `public/data/parallel-pairs.json`, is under CC BY-SA 4.0. A notice file goes with it. The UBS files that the site keeps in `sources/` keep their licence and their text.
3. No lawyer has checked if a file of counts is an adaptation of the database. The site treats it as one, so the licence of the file is CC BY-SA 4.0 in each case.
4. The other data of the site keeps its own licence, as `docs/DATA-SOURCES.md` records.

### 25.2 What the data has

The numbers are from Task 61 and from the count of the chat on 2026-12-08. The count script of the chat gave the same numbers as the report.

- The file is `ParallelPassages.xml`: 2,193 passages. A passage is a set of verses that match in words. 1,184 have OT verses only, 760 have NT verses only, and 249 have both.
- The file has no direction. The verses of a passage are in Bible order. A parallel passage is not a quotation, and a line from it is not a quotation line.
- 518 OT passages are Samuel or Kings with Chronicles. 543 NT passages have only Matthew, Mark, and Luke.
- The pairs of books in one testament: 241, with 41 OT to OT and 200 NT to NT. 6 of the OT to OT pairs and 28 of the NT to NT pairs have no cross-reference line at any step of section 24.7. 1 Kings with 2 Chronicles (215 passages) and Ezra with Nehemiah (61) are two of the six.
- 105 of the 241 pairs have 1 passage. One passage has 17 verses, one greeting verse of each of 17 NT books. It joins many pairs of NT books with a count of 1.
- The OT to NT pairs are not used. 101 of the 110 pairs already have a quotation line, and the 9 others are echo links of the Bible Quotation Database. Section 4.5 gives no quotation line for them.

### 25.3 The rules

1. The quotation lines and the cross-reference lines do not change: same data, same colors, same counts. The line steps of section 24.7 keep their counts 38, 147, 249, 419, 578, and 1,020, the counts of Task 64.
   Before Task 64: 37, 146, 247, 414, 574, and 1,014.
2. A parallel line joins two different books of one testament. OT to OT and NT to NT only.
3. The count of a pair, `n`, is the number of passages of the UBS file that have a verse of each of the two books. A passage with verses of three books counts once for each of the three pairs. A passage with verses of one book gives no pair.
4. The source of a parallel line is the UBS database only. The file `public/data/parallel-pairs.json` has the items `from`, `to`, and `n`, with `from` first in Bible order, like `public/data/crossref-pairs.json`. A pair with a quotation line gets no parallel line. The data has no such pair, and the rule stays for a later source.
5. A pair can have a cross-reference line and a parallel line. The page draws both. The parallel line is over the gray line. The counts of the line steps of both kinds do not change.
6. A parallel line has no direction, because the source has none.
7. The switch "Parallel passages" is off at the first visit. It stores nothing. It does not depend on the switch "Cross-references".
8. The line steps of the parallel lines show only when their switch is on. They have the same parts and the same keyboard as the line steps of section 24.7, with five steps: the limits 10, 5, 3, 2, and 1, few lines first. A pair shows if `n` is the limit of the selected step or more. The first selected step is the limit 3. Both values are values of the chat. Reason for the limit 3: at the limit 1 the page has 241 lines, and 105 of them have 1 passage. A page with all 241 lines is dense.
9. A selected book. Its parallel lines are bright and the other lines are dim, as for the other kinds. The list of the book gets a group "Parallel passages", after "Cross-references". It has the books with a parallel line at the selected step, with `n` for each, with most passages first, then Bible order. The count has the words "passage" and "passages". A book with no such line shows "None."
10. The first sentence of the page stays as in section 24.3 rule 2. After the sentence on cross-references, the page has this sentence: "Switch on Parallel passages to see where two books of the same testament tell the same account or give the same words. A parallel passage is not a quotation." This sentence is a value of the chat.

### 25.4 The look: values of the chat, with no decision of Arthur

Arthur has not seen this look. The first render is the review.

- The switch. A row below the switch "Cross-references" and its line steps, with the shape and the words of the other switches: the label "Parallel passages" and the state "On" or "Off". The line steps of the parallel lines come below this row.
- The line steps. The same component as in section 24.7, with these changes: the label above the steps is "How many parallel lines". The limit under a bar is the number and "+", for example "3+". The name of a step for a screen reader is the count and the limit, for example "85 lines, 3 passages or more". The sentence below the row: "85 lines: pairs of books with 3 passages or more. 23 books have no parallel line at this setting." The second sentence shows only when the count of books is above 0.
- The line. Color: the new name `--parallel-line`. Solid. Width: the quotation line width of the same count step: `size.lineWidths[lineStep(n)]`. Opacity 0.5. With a book selected: 0.9 for a line of the book and 0.04 for the others. The order of drawing: gray lines, then parallel lines, then quotation lines.
- The new name `--parallel-line`. Light `#2F6FB0`. Dark `#3F7FE6`. Arthur chose this dark value on 2026-12-08, from three values in a render of the chat. The first dark value, `#7FB2E5`, was almost the same as the dark blue of the Letters of Paul, `#8DB3EA`. In light mode the Letters of Paul are navy, `#1B2A41`, so the light value has no clash. The chat found the contrast by arithmetic: about 5.2 to 1 against `#fff`, and about 4.4 to 1 against `#1C1C1E`. A tool must check it, and a value under 3 to 1 is not allowed. Add a row for the name to the table of section 18.11.
- The names of the books. With a book selected, a name with a line to it of any kind keeps its color. Other names are gray, as now.
- The foot line of the page. With the switch on it has one more sentence: "Solid blue lines are parallel passages of the UBS Parallel Passages Database, CC BY-SA 4.0. A line needs the number of passages that the selected step shows."
- The Sources page. A new section "Parallel passages" has the credit, the licence, and the statement of change. See 25.5.

### 25.5 The credit and the licence

- The credit line of the UBS README: "UBS Parallel Passage Database, © 2023 United Bible Societies." The Sources page gives this line, a link to the folder `https://github.com/ubsicap/ubs-open-license/tree/main/parallel%20passages`, the name "CC BY-SA 4.0" with a link to `https://creativecommons.org/licenses/by-sa/4.0/`, and the statement of change: "This site counts the passages of each pair of books of one testament. It uses no text and no match numbers of the database."
- The notice file `public/licenses/ubs-parallel-passages.txt` has the same credit, the licence name and link, the statement of change, and a line that says that the file `public/data/parallel-pairs.json` is under CC BY-SA 4.0. The folder `public/licenses/` already holds a notice file for a font.
- The three UBS files stay unchanged in `sources/ubs-parallel-passages/`: `ParallelPassages.xml`, `README.md`, and `LICENSE.md`. The commit of the repository and the SHA-256 of each file are in `docs/DATA-SOURCES.md`.
- The `README.md` of the site gets one sentence in its section "License": the file `public/data/parallel-pairs.json` is under CC BY-SA 4.0, and the code stays `GPL-3.0-or-later`.
- Known open question: the page of Creative Commons on compatible licences names GPLv3. The code of the site says "or later". No one checked if "or later" is a conflict. This does not change the rule above, because the data file has its own licence.

### 25.6 The numbers

The chat made these numbers on 2026-12-08, with a Python count of the file that Task 61 read.

| Number | Value |
|---|---|
| Commit of the repository `ubs-open-license` | `b5ec693622d2a116eb3b0442e37b7e078275e16d` |
| `ParallelPassages.xml`, bytes | 336,250 |
| `ParallelPassages.xml`, SHA-256 | `d43e7554556c1a1c5e2464e6b5ad8a4ab9118ada11060bf6b200abf3d0d0a394` |
| Passages | 2,193 |
| Pairs of books in one testament | 241: 41 OT to OT, 200 NT to NT |
| Pairs with `n` of 1, 2, 3, 5, 10 or more | 241, 136, 85, 37, 25 |
| Books with no parallel line at the limits 10, 5, 3, 2, 1 | 41, 31, 23, 21, 15 |
| Largest `n` | 470, Matthew with Luke |
| `parallel-pairs.json`, bytes | 10,362, from the build of Task 62 |
| `parallel-pairs.json`, SHA-256 | `77b9bc39b4c7d29ba964bc6010cee7ddc832b1e44895771b103d16860d9498c4`, from the build of Task 62 |

If your numbers differ, find the cause and give it. Do not change the code to make the numbers agree. Task 62 recorded the size and the SHA-256 of `parallel-pairs.json` in the table.

### 25.7 Known limits

- A parallel line has no direction, and it is not a quotation.
- A passage is the unit of `n`. The units of the three kinds of line differ: links of OpenBible.info, passages of the UBS database, and quotation links. The page never adds them.
- The pairs with `n` of 1 are many, and a passage with many verses gives many of them.
- The OT references of the file use the verse numbers of the Hebrew text in places, not those of the Berean Standard Bible. A pair of books does not depend on this.
- No lawyer has checked the licence rule of 25.1.
- No one checked the page with a screen reader or on a real phone.

## 26. The name of the Quotations page, of 2026-12-08

### 26.1 The decision

After Tasks 59 to 62, the page has three kinds of line: quotation lines, cross-reference lines, and parallel lines. The page tells the reader that two of the three are not quotations. Arthur asked on 2026-12-08 if the name of the page should change. He chose this:

1. The name that the reader sees changes from "Quotations" to "Connections".
2. The route stays `#/quotations`. Reason: the hash of a page is not a visible name, and a change would break old links and bookmarks for no gain. Section 26.5 replaces this rule.
3. The first sentence of the page stays as Arthur decided it in section 7.8: "Which books of the New Testament quote which books of the Old Testament." The page still opens on quotations only. The two other kinds are off at the first visit.

### 26.2 The rules

1. The visible name is "Connections", with a capital C and no other word. It replaces "Quotations" in each place that the reader sees: the link in the top menu, the link in the reference bar, the heading `h1` of the page, the place name in the title of the browser tab ("Connections · Bible Wall"), and the name of the current page for a screen reader.
2. The order of the links does not change: Timeline, Connections, Sources.
3. A sentence on the Sources page that names the page changes to "The Connections page". The names of the data do not change: "Quotations of the Old Testament in the New Testament" is the title of the Bible Quotation Database, and "quotation lines" and "quotation links" are the names of a kind of line and of a kind of link.
4. In `docs/` and in the code, "the Quotations page" stays the name of the route and of the component, `QuotationsPage`, and of the page `quotations` of the router. No file and no identifier changes its name. This keeps the documents of Tasks 15 to 62 true. This section replaces the working name "Quotations" of section 7.8, for the reader only. For the route, section 26.5 replaces this rule.
5. The name of the switch "Cross-references", the name of the switch "Parallel passages", and the text of the page do not change.

### 26.3 The look

No change of look. The new word has 11 letters, and the old word had 10. The links must still fit in the top menu, in the reference bar, and on a narrow screen at 390 px with no wrap and no overlap.

### 26.4 Known limits

- The documents and the comments of the code still say "Quotations page". A new reader of the code must read this section first.
- The address `#/quotations` and the name "Connections" differ. This is a value of the chat, and Arthur accepted it. Section 26.5 replaces this item: the address is now `#/connections`.

### 26.5 The route, of 2026-12-08

After Task 63, Arthur decided that the route changes to `#/connections`, and that the old address `#/quotations` stays as a redirect. This replaces rule 2 of section 26.1, the route in rule 4 of section 26.2, and the second item of section 26.4.

1. The address of the page is `#/connections`. The links of the top menu, of the menu panel, and of the reference bar go there.
2. The old address `#/quotations` opens the same page, and the site changes the address to `#/connections` with no new entry in the browser history. So old links and bookmarks still work, and "Back" does not open the old address again.
3. The page has the code name `quotations` in the router, and the component is `QuotationsPage`. The function that gives the address is `connectionsHref`, because it gives the new address. No file changes its name.

## 27. The OpenBible.info data of 2026-12-07

### 27.1 The decision

Arthur downloaded a new version of the OpenBible.info cross-references on 2026-12-08. Its header line says `CC-BY 2026-12-07`. The file of the site says `CC-BY 2026-11-09`. The chat compared the two files on 2026-12-08:

- Both have 344,799 rows. No row is new and none is gone. The pairs of verses are the same.
- 17,025 rows have a new vote count: the mean change is +1.05, the highest rise is 10, and the highest fall is 2.
- Rows with 20 votes or more: 17,726 before and 17,918 after. 198 rows rise to 20 votes or more, and 6 fall below 20 votes.

Arthur chose to update the site to the new file. This is the same source, so it is not a new source and needs no new approval of a source.

### 27.2 The rules

1. The limit of 20 votes, and each other rule of section 4.5 and section 24.3, do not change. Only the data changes.
2. Each number that names the OpenBible.info data comes from the scripts, not from a person. This includes the counts of the marks, the read-with lists, the cross-reference lines, the line steps of section 24.7, and the books with no line.
3. The quotation links, the Berean links, the parallel lines, and `public/data/parallel-pairs.json` do not change. The set of quotation pairs does not change, because the Bible Quotation Database does not change.
4. A number that changes in section 24.5, section 24.7, section 25.3 rule 1, or `docs/DATA-SOURCES.md` keeps its old value in one line that says "before Task 64", so the history stays.
5. If the new file makes a book pair appear or disappear, the report says which pairs. Section 24.7 rule 1 (the six limits) does not change.

### 27.3 Known limits

- The chat did not compute the counts after the update. Task 64 gives them.
- The chat could not open the page of OpenBible.info. The statement of the licence on the page is as in section 3 of `docs/DATA-SOURCES.md`, from a search result. Task 64 reads the whole section "About This Page" in a browser.

## 28. "Menu" in the two layouts, of 2026-12-11

Arthur decided this section on 2026-12-11 in a chat, with no renders. Tasks 65 and 66 in `docs/TASKS.md` build it. Where this section and an older section differ, this section is correct. Section 28.7 names the parts that it replaces.

### 28.1 Reason

- In the wide layout, the top bar is different on each kind of page: the wall has three links, the reading page has the text control and the echo links switch, and the pages of the Reference section have "Books" and three links.
- In the narrow layout, the wall and the reading page have one control, "Menu", for the same items.
- The wide reading page has no link to the Reference section. This is item 4 of section 9.9.
- Arthur wants one control at the right of the top bar, with the same rows in the two layouts.

### 28.2 Decided by Arthur on 2026-12-11

1. "Menu" is at the right of the top bar on the wall, on the reading page, and on the pages "Timeline", "Connections", and "Sources". It is in the wide layout and in the narrow layout.
2. The map page does not change. Its top bar has one link back to the book.
3. The control shows the word "Menu" only. It has no caret and no icon.
4. Wide layout: the menu panel is a pop-up below "Menu", 340 px wide, with no shade, with the look of the translation list of the wide layout.
5. Narrow layout: the menu panel of the wall and of the reading page does not change.
6. On the wide reading page, the text control, the text list, and the echo links switch leave the top bar. The right part of the bar has only "Menu".
7. The menu panel of the reading page has the same rows in the same order in the two layouts. The order is that of the narrow layout before this section.
8. The row "Text size" has one form in the two layouts: the words "Text size" and the three size names in one row.
9. The text control and the text list are removed from the code, with their tests. They are not hidden.
10. On a page of the Reference section, the row of the current page has a check mark and the weight 600.
11. The menu panel of the wall and of the pages of the Reference section gets no row "Dark mode". The idea is item 9 of `docs/BACKLOG.md`.
12. Two tasks: Task 65 for the wall and the reading page, then Task 66 for the pages of the Reference section. Between the two tasks, the public site has "Menu" on some pages and links in the bar on the others. Arthur accepted this.

The costs that Arthur accepted: on the wide reading page, the echo links switch and the text sizes are two clicks away. Arthur accepted the same cost for the narrow layout on 2026-11-15, in section 9.6.

### 28.3 "Menu" and the menu panel

1. "Menu" is the last item of the right part of the top bar. It has the look of "Menu" of the narrow layout as built.
2. "Menu" opens and closes the menu panel. A second click on "Menu" closes the panel.
3. Narrow layout: the menu panel is a panel below the bar, with the full width, with the shade of the panel of the chapter grid. A row is 48 px high and has the weight 500. This is section 9.6, as built.
4. Wide layout: the menu panel is a pop-up. It starts 4 px below the bar, 56 px from the top of the window. It is 340 px wide. Its center is below the center of "Menu", but it stays 12 px or more from each side of the window. It has the background, the round corners of 12 px, and the shadow of the translation list. A row is 44 px high and has the weight 500. The words of a row are 15 px, the size of a row of the translation list of the wide layout. The panel of the narrow layout keeps 16 px. Arthur decided the 15 px on 2026-12-11, after Task 65. A row has the hover background of a row of the translation list. The page has no shade. A click outside the pop-up closes it.
5. When the trail shows below the top bar, the menu panel starts below the trail, in the two layouts.
6. The rules of section 9.7 apply in the two layouts. Only one panel is open at a time. The Escape key closes the menu panel, and the focus goes back to "Menu". Each control and each row is 24 by 24 px or more, shows the focus, and operates with the keyboard.
7. When the layout changes between wide and narrow, the open menu panel closes. It does not open again without an action of the reader.
8. A click on a switch row or on a text size changes the state, and the menu panel stays open. A click on a link row opens the page of the link.
9. The menu panel uses only the color names that the translation list and the menu panel of the narrow layout use. This section adds no color.

### 28.4 The wall

- The right part of the bar has "Menu", in the two layouts. The left part and the center are empty.
- The three links "Timeline", "Connections", and "Sources" leave the bar of the wide layout.
- The menu panel has three rows: "Timeline", "Connections", "Sources". Each row is a link to its page.
- The place and the size of the wall of section 9.3 do not change.

### 28.5 The reading page

- Left part and center of the bar: no change. The center of the bar stays in the center of the window in the wide layout.
- Right part: "Menu", in the two layouts.
- The menu panel has these rows, in this order, in the two layouts:
  1. "Echo links", with "On" or "Off" at the right. It is the echo links switch.
  2. "Text size", with the three size names "Standard", "Large", "Largest" in the row. The selected size has the ink color, the weight 600, and a line below its name. Each size name is a control of 36 px high or more.
  3. "Red letters", with "On" or "Off" at the right.
  4. "Dark mode", with "On" or "Off" at the right.
  5. "Study notes", with "On" or "Off" at the right.
  6. A thin line.
  7. The three links "Timeline", "Connections", "Sources".
- The words of each row, and the name and the state of each control for a screen reader, are those of the menu panel of the narrow layout as built.
- The rule of section 10.5 for the verse at the top of the page, after a change of the text size, applies in the two layouts.
- The wide reading page now has links to the Reference section. This closes item 4 of section 9.9.

### 28.6 The pages of the Reference section

- The pages are "Timeline", "Connections", and "Sources".
- Left part of the bar: "Books", as built. Right part: "Menu", in the two layouts. The three links leave the bar.
- The menu panel has three rows: "Timeline", "Connections", "Sources". Each row has a place for a check mark at the left, as a row of the translation list has.
- The row of the current page has the check mark, the weight 600, and the attribute `aria-current="page"`. The selection does not show by color only. A click on that row closes the menu panel, and the page does not change.
- Wide layout: the pop-up of section 28.3 rule 4. Narrow layout: the panel of section 28.3 rule 3.
- The underline of the link of the current page, of section 7.8, is removed with the links.

### 28.7 What this section replaces

| Section | The part that this section replaces |
|---|---|
| 9.2 | "In the wide layout, the right part shows its items." The right part is "Menu" in the two layouts. |
| 9.3 | The three links in the right part of the bar of the wall, wide layout. |
| 9.4 | "Right part, wide layout: the echo links switch." |
| 9.6 | "'Menu' is in the narrow layout only", and "The wide reading page has no such links." |
| 9.7 | The three panels are the same three: the panel of the chapter grid, the translation list, and the menu panel. The menu panel is now in the two layouts. |
| 10.4 | The text size control and the text size list of the wide layout. |
| 11.5 | The row "Red letters" in the text list of the wide layout, and the word "Text" on the control. |
| 18.3 | "The text list in the wide layout" as a place of the dark mode switch. The sentence "The wall has no text list" stays true in its result: the reader changes the mode from a reading page. |
| 20.7 | "The text list in the wide layout" as a place of the switch "Study notes". |
| 7.8 and the top bar of Task 15 | The three links in the bar of the pages of the Reference section, and the underline of the current page. |

### 28.8 What does not change

- The translation control, the translation list, and the control of the chapter grid.
- The map page.
- The words of each row, the storage keys, and the first state of each switch.
- The Bible text, the links, the notes, and each color.
- The limit of 900 px between the two layouts, in `src/screenLayout.ts`.

### 28.9 Selected by the chat, without a decision by Arthur

- Rules 5, 7, and 8 of section 28.3.
- The height of 44 px for a row of the pop-up, from the translation list of the wide layout.
- The place of the pop-up: the rule of the translation list, so the pop-up is 12 px from the right side of the window when "Menu" is near that side.
- The place for a check mark in each row of the menu panel of a page of the Reference section, and the attribute `aria-current="page"`.
- On a page of the Reference section in the narrow layout, the menu panel has the full width and the shade, as on the wall.

### 28.10 Not verified, and weak points

1. The row "Text size" is made for a panel of 320 px to 899 px wide. The pop-up is 340 px wide. The chat did not measure the row in the pop-up. Task 65 has the check, and it stops if the three size names do not fit.
2. The chat read the code and the design sections. It did not open a page and it made no render.
3. The word "Menu" with no caret is the one control of the reading page that opens a panel and has no caret. Arthur decided this.
4. On the wall in the wide layout, the reader now needs two clicks to open "Timeline", "Connections", or "Sources".

### 28.11 The tests

- A test of this section operates the page as a reader does, in a browser, and checks what the reader sees. It does not check a class name or the structure of the code. The browser tests in `e2e/` are the place: the tests of the top bar, and the test of each setting.
- The accessibility check with axe-core gets a view with the menu panel open, in the wide layout and in the narrow layout, in the light mode and in the dark mode, for the wall, the reading page, and one page of the Reference section.
- Each test of a setting that used the text control, the text list, or the echo links switch in the bar now opens "Menu". No check of a setting is removed. The tests of the look of the text control and of the text list are removed, because the reader does not see these parts.
- New checks: "Menu" is in the bar at 1440 by 900 px on each of the pages of section 28.2 item 1. The pop-up is 340 px wide, 56 px from the top, and completely in the window. The rows are those of sections 28.4, 28.5, and 28.6. The Escape key, a click outside, and a second click on "Menu" close the pop-up. A switch row keeps the pop-up open. A change of the layout closes it.

## 29. The dark mode switch in each menu panel, of 2026-12-11

Arthur decided this section on 2026-12-11, after Tasks 65 and 66. Task 67 in `docs/TASKS.md` builds it. Where this section and an older section differ, this section is correct.

### 29.1 Reason

- The dark mode is for the complete site. Before this section, the reader changes it from a reading page only.
- From section 28, the wall and the pages "Timeline", "Connections", and "Sources" have "Menu". The menu panel is a place for the dark mode switch.

### 29.2 Decided by Arthur on 2026-12-11

1. The reader can change the dark mode from the wall and from the pages "Timeline", "Connections", and "Sources".

### 29.3 The rules

1. On the wall and on each of the three pages of the Reference section, the menu panel has these items, in this order, in the two layouts: the row "Dark mode", a thin line, then the three links "Timeline", "Connections", "Sources".
2. The row "Dark mode" is the dark mode switch. It has the words "Dark mode" at the left and the state "On" or "Off" at the right. Its words, its name and its state for a screen reader, and its look are those of the row "Dark mode" of the menu panel of the reading page.
3. A click on the row changes each color of the page at once, and the menu panel stays open. This is rule 8 of section 28.3.
4. The storage key `bible-dark-mode`, the rule for the setting of the device, and each other rule of section 18.3 do not change. A change on one page applies on each page.
5. The thin line is the thin line of the menu panel of the reading page.
6. On a page of the Reference section, each link row has a place for a check mark at the left. The row "Dark mode" has the same empty place, so that the words "Dark mode" start below the same position as the page names.
7. The menu panel of the reading page does not change. The map page does not change: it has no "Menu".
8. This section adds no color.
9. When "Menu" opens the menu panel, the focus goes to the first row, "Dark mode", as on the reading page. Arthur decided this on 2026-12-11, after Task 67.

### 29.4 What this section replaces

| Section | The part that this section replaces |
|---|---|
| 18.3 | "The wall has no text list. In the wide layout, the reader changes the mode from a reading page." |
| 28.2 | Item 11: "The menu panel of the wall and of the pages of the Reference section gets no row 'Dark mode'." |
| 28.4 and 28.6 | "The menu panel has three rows." It has the row "Dark mode", a thin line, and the three rows. |

Item 9 of `docs/BACKLOG.md` is this idea. Task 67 removes the item.

### 29.5 Selected by the chat, without a decision by Arthur

- The place of the row: above the three links, with a thin line between, as on the reading page.
- Rule 6, the empty place for a check mark.
- No row "Dark mode" on the map page.

### 29.6 Not verified

- The chat read the code. It did not open a page and it made no render.
- The chat did not measure the height of the pop-up with the new row. In the wide layout, the wall with the pop-up open must stay completely in a window of 1440 by 900 px. Task 67 checks it.

### 29.7 The tests

- The tests are browser tests in `e2e/`, as in section 28.11. A test operates the page as a reader does.
- New checks, at 1440 by 900 px and at 390 by 844 px, on the wall and on the page "Timeline": "Menu" shows the row "Dark mode" above a thin line and the three links. A click makes the page dark at once, the state shows "On", and the menu panel stays open. The selection stays after a new load, and it applies on a reading page. The row works with the keyboard, and its state is in `aria-pressed`.
- One check on each of the pages "Connections" and "Sources": the menu panel has the row "Dark mode".
- The views of the accessibility check with the menu panel open, on the wall and on the page "Timeline", now have the row.

## 30. The position of a line with the style `qr`, of 2026-12-11

Arthur decided this section on 2026-12-11. Task 68 in `docs/TASKS.md` builds it. Where this section and an older section differ, this section is correct.

### 30.1 Reason

- Arthur saw Hosea 2:13 in the Berean Standard Bible, in the wide layout. The words "declares the LORD." are at the right edge of the text column, far from the line "But Me she forgot," that they end.
- This is not an error of the data. The source file `sources/bsb/usfm/HOS.usfm` marks the line with `\qr`, the mark of USFM for a poetry line at the right. The site obeys the mark with the CSS rule `text-align: right`.
- Arthur looked at a PDF of the Berean Standard Bible in two columns, which has the line at the right also. He does not like the look there either.
- The text column of the site is wider than a column of a printed page, so the distance is larger on the site.
- In the same chapter, verse 21, the source marks "declares the LORD-" in the middle of a sentence with `\q2`, and that line looks correct.

### 30.2 The numbers, counted in `public/data/` on 2026-12-11

| Translation | Blocks with the style `qr` | Blocks with the style `pc` | Blocks with the style `qd` |
|---|---|---|---|
| Berean Standard Bible | 223 | 11 | 1 |
| King James Version | 0 | 0 | 0 |
| World English Bible | 0 | 0 | 0 |

The block before a `qr` block, in the Berean data: `q2` for 180 blocks, `q1` for 31 blocks, and `li1` for 12 blocks. Hosea 2:13 is one of the 31. Examples of the 180: the lines "declares the LORD." of Amos 4. The 12 are in Deuteronomy 27: "And let all the people say, 'Amen!'". Psalm 136 has the style for the second line of each verse.

### 30.3 Decided by Arthur on 2026-12-11

1. A line with the style `qr` is not at the right. It is at the left, with the look of a line with the style `q2`: the same indent, and the same indent of its second line when the line is too long for the column.
2. The rule is for each of the 223 blocks, in the two layouts and at each text size.

### 30.4 The rules

1. Only the look changes. The data keeps the style `qr`. No word, no mark, no block, and no empty line of a Bible text changes. The hard rule "Do not change the words of a Bible text" stays in force.
2. The values of the indent are those of the CSS rule for `q2`. This section adds no new value.
3. The line has no italics. On the site, italics are the added words of the King James Version.
4. The styles `pc` and `qd` do not change.
5. The rule of section 20.8 for a group of blocks does not change: `qr` stays a poetry style.
6. The King James Version and the World English Bible have no `qr` block, so their pages do not change.

### 30.5 Selected by the chat, without a decision by Arthur

- One rule for the 223 blocks. After a `q2` line, the `qr` line has the same indent as the line before it, so it looks as one more line of the verse. The chat did not select a deeper indent for that case. Arthur saw the look only for Hosea 2:13, where the line before is a `q1` line. Task 68 gives screenshots of each of the three cases.
- No italics.

### 30.6 Not verified

- The chat did not open one of the 223 places on a page with the new look.
- The chat did not check a printed Berean Standard Bible. The PDF is the one that Arthur showed.

### 30.7 The tests

- A browser test in `e2e/`, at 1440 by 900 px and at 390 by 844 px, with the Berean Standard Bible. It checks what the reader sees: in Hosea 2, the left edge of the words "declares the LORD." of verse 13 is at the left edge of the words "and went after her lovers." of the same verse, and the line is the next line below "But Me she forgot,". The same check for one `qr` line after a `q2` line, in Amos 4, for Psalm 136:1, and for Deuteronomy 27:15.
- One check that a line with the style `pc` is in the center, as before.

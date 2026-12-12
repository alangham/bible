# Bible Wall: the design

This file has the current rules only. It has one chapter for each part of the site. A new decision changes its chapter in place. The date and the reason of a decision go to `docs/DESIGN-HISTORY.md`, not into this file.

`docs/DESIGN-HISTORY.md` is the design file as it was until 2026-12-12, with its 30 sections. `docs/TASKS-DONE.md` and the files in `docs/reviews/` refer to the sections of that file.

## 1. Principles and scope

- The site is a static website for reading the Bible. Its name is "Bible Wall".
- The text is the interface. The reader travels through the Bible, but there is no friction when the reader reads. The wall is how the reader moves. All other parts stay out of the way.
- The site keeps the nine categories of a wall image, "Books of the Bible". The categories make the Bible easier to understand for a new reader.
- The site has no server. All code runs in the browser or at build time. The site gets no data, no font, and no script from a different server.
- Each source of a different owner has a credit on the Sources page. A video of a different owner is a link only. The notes of chapter 10 show with a credit, as their license permits.

The site does not have:

- User accounts, notes of the reader, or highlights.
- Search.
- Audio.
- The ESV, or a translation that is not one of the three of chapter 6.
- Guided routes.

## 2. Groups, colors, and fonts

### 2.1 The ten groups

The site keeps the nine categories of the wall image. "History" occurs two times: one group in the Old Testament and Acts in the New Testament. This gives ten groups in nine categories.

| Group | Books |
|---|---|
| Law | Genesis to Deuteronomy |
| History | Joshua to Esther |
| Poetry & Wisdom | Job to Song of Solomon |
| Major Prophets | Isaiah to Daniel |
| Minor Prophets | Hosea to Malachi |
| Gospels | Matthew to John |
| History (Acts) | Acts |
| Letters of Paul | Romans to Philemon |
| General Letters | Hebrews to Jude |
| Prophecy | Revelation |

Hebrews is in General Letters, as on the wall image.

### 2.2 The rule of the colors

- Each color has one name, and each name has a light value and a dark value. The dark mode changes only the values. No part gets a new shape, a new size, or a new position.
- The names are in the first `:root` block of `src/index.css`. The ten group colors are in `src/data/books.ts`.
- No component and no CSS rule has a color value. The test `src/colors.test.ts` checks this.
- A new color needs a name, a light value, a dark value, and a decision of the owner or of the designer.
- The table of 2.5 is the only source of a dark value.
- No name is removed, and no name is joined with a different name. A name with the value of a different name keeps its own role.
- The line `theme-color` of `index.html` has the page color of the mode.
- Each group has one color. The book names, the band, and the verse numbers of the group use it. A link control has the color of the group that it goes to.

The main names:

The rule of the dark mode: each color has one name, and the dark mode gives each name a second value. No part gets a new shape, a new size, or a new position.

| Name | Light | Dark |
|---|---|---|
| Page | `#FFFFFF` | `#1C1C1E` |
| Ink | `#1D1D1F` | `#F5F5F7` |
| Secondary ink | `#6E6E73` | `#A1A1A6` |
| A thin line | black at 9% | white at 16% |
| The surface of a panel with no text in a group color | `#FFFFFF` | `#2C2C2E` |
| The surface of a panel with text in a group color | `#FFFFFF` | `#1C1C1E`. Its border is the thin line. |
| A light gray surface | `#F5F5F7` | `#2C2C2E` |
| Red letters | `#8B1A1A` | `#EE766C` |

- The page is near black, not full black. White text on full black is hard on the eyes in a long text.
- Contrast against `#1C1C1E`: ink 15.6 to 1, secondary ink 6.6 to 1, red letters 6.0 to 1.
- A text in a group color is only on the page color `#1C1C1E`. On `#2C2C2E`, the group color of History has a contrast of 4.2 to 1. So a panel with such a text keeps the page color. Its border and its shadow set it apart from the page.
- The text of the band has the color of the page. In the light mode that is white on the group color. In the dark mode that is `#1C1C1E` on the dark group color. The rule is the same in the two modes.
- A shadow stays black. A part that the light mode makes darker on hover, with a mix of the group color and black, is made lighter in the dark mode, with a mix of the group color and white.
- This table has the main names only. The table of 2.5 has each name.

### 2.3 The ten group colors

Each dark color keeps the hue of its group and is lighter. Each has a contrast of 4.5 to 1 or more against `#1C1C1E`.

| Group | Light | Contrast against white | Dark | Contrast against `#1C1C1E` |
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

- The lowest contrast is that of History, 5.16 to 1. A unit test keeps each dark color at 4.5 to 1 or more against the page color, and against the page color with the hover of 2.5.
- A dark group color is computed in the OKLCH color space: the hue of the group, and a lightness between 0.67 and 0.76.
- Letters of Paul and General Letters are the two darkest colors on white. They are the two lightest colors on the dark page. This keeps General Letters apart from Prophecy, which is the same family of purple.

### 2.4 The colors of the map

| Part | Light | Dark |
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

WARNING: The map has an SVG mask that stops the coast, river, and lake lines at each name. In a mask, white is "show" and black is "hide". These two values are not colors of the look. They do not change in the dark mode.

### 2.5 The value of each name

This table is the only source of a dark value. The light values are those of `src/index.css`, and they do not change.

| Name | Light | Dark |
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

The ten group names. The table of 2.3 has the contrast of each:

| Name | Light | Dark |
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

The SHA-256 of the 55 lines "name, equals sign, dark value", in the order of the two tables, with a line feed after each line and with the values as written here, is `3ae78db0ebd1487092306268eeffbaf7b338fd6de9c07d82b2fcfaefc9069121`. The 55 lines do not have the line of `--parallel-line`.

The rules behind the values:

- A black line or border at an opacity becomes a white line at about 1.7 times that opacity.
- A shadow stays black, with more opacity. The ring of 1 px in `--shadow-list` is a border, so it becomes white.
- A surface that is white, and that has a text in a group color, is the page color. A surface that is white with no such text is `#2C2C2E`.
- `--on-group`, `--switch-knob`, `--timeline-dot-open`, `--timeline-halo`, `--map-sea`, `--map-dot-edge`, and `--map-dot-open` are the page color. Each one is a part that the light mode shows in the color of the page.
- `--hover` is white at 5%, not more. On the page color with that hover, each group color still has a contrast of 4.5 to 1 or more. The lowest is History, at 4.52.
- `--hit-mix` is white: the number of the verse that travel opens gets lighter, where the light mode makes it darker.
- Contrast against the page color `#1C1C1E`: `--ink-italic` 11.2 to 1, `--map-water-name` 7.2, `--switch-off` 4.1. Against the land of the map, `#2B2A28`: `--map-secondary` 5.6, `--map-water-name` 6.1. Against `--panel`, `#2C2C2E`: `--ink` 12.8, `--ink-secondary` 5.4.

The borders of the panels: the dark mode adds no border and changes no border. The pop-up, the chapter grid, and the trail keep `--line`. An entry of the read-with list keeps `--border-chip`.

### 2.6 The band

- The band is a solid bar in the group color, with the group name in capitals in the color of the page.
- The band has round corners of 3 px.
- It is in four places: the wall, the heading of a book on the reading page, the pop-up, and the page "Connections".

### 2.7 The fonts

- Inrond is the font of all text that is not Bible text: the wall, the headings, the bands, the controls, the top bar, the pop-up, the Reference section, and the map. The site has one sans-serif font.
- Inrond ExtraBold, weight 800, capitals: the book names on the wall and the book name in a chapter heading.
- Lora is the font of the Bible text. It comes from its package.
- The font is Inrond 1.0, from `https://github.com/Hairline-UI/inrond`, at a roundness of 20 of 100. The name of the font on the site is "Inrond".
- The weights are 300, 400, 500, 600, 700, and 800. Upright only. Each file has the same characters and the same layout features as the matching file of `@fontsource/inter` 5.3.0.
- The site uses files made for it, not the published variable file of Inrond: no published file of Inrond has a roundness of 20.
- The font files are in `src/fonts/`. They are woff2 files only. The site does not keep the package `@fontsource/inter`. The site gets no font from a different server.
- The CSS has `font-display: swap` and the `unicode-range` values of `@fontsource/inter` 5.3.0. While the font loads, and if it does not load, the system font of the fallback list shows.
- The fallback list: the code that measures a name, on the wall, the timeline, and the map, has the same list of font families as the CSS of the text that it measures. The map uses `Inrond, system-ui, sans-serif` for its names and its scale label.
- The script that makes the files is in `scripts/fonts/`, as a record. The build of the site does not run it.
- `public/licenses/` has the licence file of each font that the site uses. When the site stops using a font, its licence file is removed.

How the files are made:

- Source file: `Inrond[ROND,opsz,wght].ttf`, from the repository `Hairline-UI/inrond`, at the reference `v1.0`. 2,453,556 bytes. SHA-256 `8075515a0e237e6bd7991714c49e79dfc82eff8938a56b4aee7affc1542d4c0f`.
- Its name table says "Version 1.000; based on Inter 4.1". Its axes: `opsz` 14 to 32, `wght` 100 to 900, `ROND` 0 to 100. It has 2,937 glyphs and 2,852 characters.
- The values for each file: `ROND` 20 and `opsz` 14. The weight is the weight of the file.
- Reason for `opsz` 14: the files of `@fontsource/inter` are the text design of Inter. With the optical size set by the browser, the book names on the wall are 1 to 3.5% narrower than in Inter, and they do not fill their columns. With `opsz` 14, the widths are the same.
- The tools: fontTools 4.67.0 with the module brotli. For each weight, the script fixes the three axes. Then it cuts the font to the characters of the matching Latin file and Latin Extended file of `@fontsource/inter` 5.3.0, and keeps only the layout features of those files: `calt`, `ccmp`, `dnom`, `frac`, `locl`, `numr`, `pnum`, `tnum`, `kern`, `mark`, and `mkmk`. The files have no hinting.
- The name table: the family name is "Inrond", and the style name is the name of the weight, for example "ExtraBold". The copyright line (name 0), the short licence notice (name 13), and the licence address (name 14) are those of Inrond. The version line (name 5) adds "Inrond 1.0 with ROND 20 and opsz 14, cut to latin and latin-ext".
- The script is `build_font.py`. Its arguments: the source file, the folder `files` of `@fontsource/inter` 5.3.0, the output folder, and the family name "Inrond".

The files:

The files that the script made are in `resources/fonts/task-41/`. That folder is not in git. `SHA256SUMS.txt` in the same folder has the SHA-256 of each file.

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

The licence:

- The licence file of Inrond, `OFL.txt`, and the licence file of Inter, `LICENSE.txt`, are both the SIL Open Font License, Version 1.1.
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

## 3. Top bar, panels, and settings

### 3.1 The two layouts

- The site has two layouts, selected by the width of the window. The wide layout is 900 px or more. The narrow layout is below 900 px.
- `src/screenLayout.ts` decides the layout. No other code tests the width of the window.

### 3.2 The top bar

- The wall, the reading page, and the pages "Timeline", "Connections", and "Sources" each have a top bar. It stays at the top of the window when the reader scrolls.
- The top bar of the wall and of the reading page is 52 px high.
- The bar has three parts: left, center, and right.
- The right part has one control, "Menu", in the two layouts. "Menu" is the last item of the right part.
- "Menu" shows the word "Menu" only. It has no caret and no icon.
- The map page has no "Menu". Its top bar has one link back to the book.

The parts of the bar on each kind of page:

| Page | Left | Center | Right |
|---|---|---|---|
| The wall | Empty | Empty | "Menu" |
| The reading page | "Books" | The control of the chapter grid, a thin vertical line, the translation control | "Menu" |
| "Timeline", "Connections", "Sources" | "Books" | Empty | "Menu" |

- "Books" goes back to the wall.
- On the reading page in the wide layout, the center of the bar stays in the center of the window.

### 3.3 The control of the chapter grid

- The control shows the book name and the chapter number. It opens the panel of the chapter grid.
- Wide layout: the words are the book name, the word "Chapter", and the number. Example: "John Chapter 3".
- Narrow layout: the words are the book name and the number, without the word "Chapter". Example: "John 3". For a screen reader, its name is the same words.
- In the two layouts, the text of the control in the page has a space character between its parts. Then its name for a screen reader does not depend on the browser.
- The panel has only the chapter grid: the chapter numbers of the book. A tap on a number opens that chapter. Each number is 44 px high or more.
- Narrow layout: the bar is always one line. If the items do not fit, the book name ends with "…". "Books", the chapter number, the translation control, and "Menu" are never cut.
- Measured: at 390 px, "2 Thessalonians 3" and "Song of Solomon 8" show with no cut. At 375 px with "WEB", "2 Thessalonians 3" shows with no cut, and "Song of Solomon" ends with "…". At 360 px and at 320 px, the book name ends with "…".

### 3.4 The translation control and the translation list

- The translation control is on the reading page only. The wall has no translation control: the book names are the same in each translation.
- The control shows the short name of the selected translation and a caret. The short names are "BSB", "KJV", and "WEB".
- For a screen reader, the name of the control is the word "Translation", the full name, a comma, and the short name. Example: "Translation: Berean Standard Bible, BSB". The short name is not in parentheses: axe-core 4.14 removes text in parentheses before it compares the name with the words on the control.
- The control opens the translation list.

The translation list:

- It has three rows, in this order: "Berean Standard Bible", "King James Version", "World English Bible".
- A row has a place for a check mark, the full name, and the short name at the right in the secondary ink color. Below the name, it has the line of the translation of chapter 6, in the secondary ink color, at 13 px.
- A row is as high as its content. With the current lines, each of the three rows is 74 px high at 1440 px and at 390 px.
- A row has the weight 500. The row of the selected translation has the check mark and the weight 600. The selection does not show by color only.
- Below the three rows, after a thin line, the list has the row "About the translations" with the sign "›". It is a link to the Sources page. It is 44 px high or more.
- Wide layout: the list is a pop-up below the control. It starts 4 px below the bar, 56 px from the top of the window. It is 340 px wide, with its center below the center of the control, and it stays 12 px or more from each side of the window. It has round corners of 12 px and a shadow. A row has a hover background when the pointer is on it. The page has no shade. A click outside the list closes it.
- Narrow layout: the list is a panel below the bar, with the full width, and with the shade of the panel of the chapter grid.
- When the reader selects a row, the list closes, the focus goes back to the translation control, and the page shows the words of that translation. The kept place of chapter 5 applies. If the reader selects the translation that is already selected, the list closes and nothing changes.

### 3.5 "Menu" and the menu panel

- "Menu" opens and closes the menu panel. A second click on "Menu" closes the panel.
- When "Menu" opens the menu panel, the focus goes to the first row.
- A click on a switch row or on a text size changes the state, and the menu panel stays open. A click on a link row opens the page of the link.
- Narrow layout: the menu panel is a panel below the bar, with the full width, with the shade of the panel of the chapter grid. A row is 48 px high and has the weight 500. The words of a row are 16 px.
- Wide layout: the menu panel is a pop-up. It starts 4 px below the bar, 56 px from the top of the window. It is 340 px wide. Its center is below the center of "Menu", but it stays 12 px or more from each side of the window. It has the background, the round corners of 12 px, the shadow, and the hover background of the translation list. A row is 44 px high and has the weight 500. The words of a row are 15 px. The page has no shade. A click outside the pop-up closes it.
- The pop-up of the wide layout uses only the color names that the translation list and the menu panel of the narrow layout use.

The rows of the menu panel of the reading page, in this order, in the two layouts:

1. "Echo links", with "On" or "Off" at the right. It is the echo links switch.
2. "Text size", with the three size names "Standard", "Large", "Largest" in the row. The selected size has the ink color, the weight 600, and a line below its name. Each size name is a control of 36 px high or more.
3. "Red letters", with "On" or "Off" at the right. It is the red letters switch.
4. "Dark mode", with "On" or "Off" at the right. It is the dark mode switch.
5. "Study notes", with "On" or "Off" at the right. It is the "Study notes" switch.
6. A thin line.
7. The three links "Timeline", "Connections", "Sources".

The rows of the menu panel of the wall, and of the pages "Timeline", "Connections", and "Sources", in this order, in the two layouts:

1. "Dark mode", with "On" or "Off" at the right. Its words, its look, and its name and its state for a screen reader are those of the row "Dark mode" of the reading page. Its state is in `aria-pressed`.
2. A thin line.
3. The three links "Timeline", "Connections", "Sources".

On a page of the Reference section:

- Each link row has a place for a check mark at the left. The row "Dark mode" has the same empty place, so that its words start below the same position as the page names.
- The row of the current page has the check mark, the weight 600, and the attribute `aria-current="page"`. The selection does not show by color only. A click on that row closes the menu panel, and the page does not change.

### 3.6 Rules for the three panels

The three panels are the panel of the chapter grid, the translation list, and the menu panel.

- Only one of them is open at a time. When one opens, the open one closes.
- When the layout changes between wide and narrow, the open panel closes. A panel does not open again without an action of the reader.
- The Escape key closes the open panel, and the focus goes back to the control that opened it. A tap on the shade closes it.
- The caret of a control points up when its panel is open.
- When the trail shows below the top bar, a panel starts below the trail.
- Each control and each row is 24 by 24 px or more, shows the focus, and operates with the keyboard.
- The name of a control for a screen reader contains the words that the reader sees on the control. This is WCAG 2.5.3.

### 3.7 The settings

Each setting is kept in the storage of the browser. One selection applies to the two layouts. The stored value of the echo links switch, of the dark mode switch, and of the "Study notes" switch is "on" or "off". No setting is in the address of a page: a link to a chapter opens with the settings of the reader.

| Setting | Where the reader changes it | Values | First visit | Storage key |
|---|---|---|---|---|
| Translation | The translation list | The three translations. The stored value of the World English Bible is `web`. | Berean Standard Bible | `bible-translation` |
| Echo links | The menu panel of the reading page | On, Off | On | `bible-echo-links` |
| Text size | The menu panel of the reading page | "Standard", "Large", "Largest" | "Standard" | `bible-text-size` |
| Red letters | The menu panel of the reading page | On, Off | On | `bible-red-letters` |
| Dark mode | Each menu panel | On, Off | The site follows the device | `bible-dark-mode` |
| Study notes | The menu panel of the reading page | On, Off | Off | `bible-study-notes` |

Dark mode:

- The mode is for the complete site: the wall, the reading page, the map page, and the pages of the Reference section. A change on one page applies on each page.
- With no stored value, the site follows the device: the media feature `prefers-color-scheme`. If the device changes while the page is open, the page changes.
- With a stored value, the site does not follow the device.
- The mode is set before the first paint. The page must not show the light mode for a moment before the dark mode.
- A click on the row changes each color of the page at once.
- The dark mode is the attribute `data-mode="dark"` on the root element.
- The two values of the line `theme-color` are in `index.html`, in `data-light` and `data-dark`.

Study notes:

- The site stores a value only when the reader uses the switch.
- The switch is on the reading page only. It does not change "About this chapter".

Red letters:

- One selection applies to each translation.

When the reader changes the translation, the text size, or the "Study notes" switch, the kept place of chapter 5 applies.

## 4. The wall

The wall is the first page.

### 4.1 The book names

- The wall shows the 66 book names in Bible order. A book name is the only control for a book. It has no box and no picture.
- A tap on a book name opens the reading page of chapter 5.
- Poster form: each name fills the width of its column. The length of the name sets its size. The space between letters has a limit, so that a short name such as "JOB" grows in size and does not spread too far.
- Each book name is 24 px high or more.
- Hover on a book name: an underline in the group color. The name keeps its full color.
- A band starts each group. The wall has no legend and no title.
- The wall has no control for the translation and no control for the text size.
- In the two layouts, when the page scrolls to a book name, the name stops below the bar.

### 4.2 Wide layout

- Five columns, in Bible order, with 13, 14, 12, 14, and 13 books:
  - Column 1: Genesis to 1 Chronicles.
  - Column 2: 2 Chronicles to Daniel.
  - Column 3: Hosea to Malachi.
  - Column 4: Matthew to 2 Thessalonians.
  - Column 5: 1 Timothy to Revelation.
- The wall is in the center of the space below the top bar. The space above the columns is equal to the space below them, and each is 24 px or more.
- When the window is lower than the bar and the wall together, the wall starts 24 px below the bar and the page scrolls.
- At 1440 by 900 px, the bar and all 66 names are in one view. Measured: the columns are 761 px high, and the space is 44 px above and below. At 1920 by 1080 px, the space is 134 px above and below.

### 4.3 Narrow layout

- Each group is a block. A band is at the top of the block, and the names are in two columns below it.
- The names of a block are divided so that the two columns have almost the same height. A group with one book fills the full width.
- The wall is 520 px wide at most, in the center.
- The wall starts below the bar, and the page scrolls.

## 5. The reading page

The reading page is the page with the chapter text.

### 5.1 The page

- A tap on a book name on the wall opens the text. There is no page between the wall and the text.
- The text opens at chapter 1 on the first visit to a book, and at the last-read chapter of that book after that.
- One column, in the two layouts. In the wide layout the column is 700 px wide, which is approximately 70 characters in a line. The reader scrolls.

### 5.2 The headings

- The heading of a book: the band of the group, then the book name in Inrond ExtraBold capitals, then the chapter number in a light weight. All three are in the group color.
- The heading of a later chapter in the same scroll: the book name and the chapter number at a smaller size, with no band.
- The verse numbers are in the group color.
- Below the heading of a book is the control "About this book" of chapter 8. A later chapter of the same book does not have it.
- Below the heading of each chapter are the control "About this chapter" of chapter 10, for a chapter with a note, and the read-with list of chapter 7.

### 5.3 The chapter text

- The chapter text keeps the section headings, the paragraphs, and the poetry lines of the source. It keeps the verse numbers.
- The cross-reference line of the Berean Standard Bible files shows as a small line below its section heading. Chapter 7 has its controls.
- Footnotes: the page shows only the notes about manuscripts. These are the notes on Mark 16:8 and John 7:52, and the notes for the 16 verses that are not in the main text. A verse that is not in the main text shows its number and its note. The page shows no other footnote.
- Chapter 6 has the differences of the King James Version and of the World English Bible.

A poetry line with the style `qr`:

1. The line is not at the right. It is at the left, with the look of a line with the style `q2`: the same indent, and the same indent of its second line when the line is too long for the column.
2. The rule is for each of the 223 blocks with this style in the Berean Standard Bible, in the two layouts and at each text size. The King James Version and the World English Bible have no such block.
3. Only the look changes. The data keeps the style `qr`. No word, no mark, no block, and no empty line of a Bible text changes.
4. The values of the indent are those of the CSS rule for `q2`.
5. The line has no italics. On the site, italics are the added words of the King James Version.
6. The styles `pc` and `qd` do not change. A line with the style `pc` is in the center. The Berean Standard Bible has 11 blocks with the style `pc` and 1 block with the style `qd`.
7. For the groups of blocks of chapter 10, `qr` stays a poetry style.
8. The block before a `qr` block, in the Berean data: `q2` for 180 blocks, `q1` for 31 blocks, and `li1` for 12 blocks.

### 5.4 Movement

- Continuous scroll: the next chapter follows the current chapter on the same page. At the end of a book, the next book starts with its band, its name, and its color.
- The top bar and the page address change to the chapter in view. The change of the address adds no entry to the browser history.
- A small link above the first heading opens the chapter before.
- The book name moves from the wall into the heading, and back, in browsers that support this move. Other browsers get a cross-fade. Obey `prefers-reduced-motion`.

### 5.5 The addresses of the pages

| Address | Page |
|---|---|
| `#/` | The wall. |
| `#/book/<id>` | The reading page at the last-read chapter of the book, or at chapter 1. |
| `#/book/<id>/<chapter>` | The reading page at that chapter. |
| `#/book/<id>/<chapter>/<verse>` | The reading page at that verse. Travel uses this address. |
| `#/book/<id>/map` | The map page of the book. Chapter 11. |
| `#/timeline` | The timeline. |
| `#/connections` | The quotation diagram, the page "Connections". |
| `#/sources` | The Sources page. |

- The old address `#/quotations` opens the page "Connections", and the site changes the address to `#/connections` with no new entry in the browser history. So old links and bookmarks still work, and "Back" does not open the old address again.
- An address with a verse that the selected translation does not have opens its chapter at the top. Example: `#/book/romans/16/25` in the World English Bible.
- No setting is in an address. Chapter 3 has the settings.

### 5.6 The text size

The site has three text sizes. It has no smaller size. Each step adds 3 px to the Bible text.

| Text size | Narrow layout | Wide layout |
|---|---|---|
| Standard | 18 px | 21 px |
| Large | 21 px | 24 px |
| Largest | 24 px | 27 px |

These change with the text size, each in the same proportion as the Bible text:

- All text of a chapter below its heading area: the paragraphs, the poetry lines, the verse numbers, the section headings, the cross-reference line, and the notes about manuscripts.
- In the pop-up: the passage text and the reason line.

These do not change: the Biblica notes and the Aquifer notes of chapter 10, the top bar, the trail, the three panels, the heading of a chapter with its band, "About this book" and the introduction, the read-with list, the labels in the margin, the marks of the links, the other parts of the pop-up, the wall, and the pages of the Reference section.

In the wide layout, the labels in the margin stay on the lines of their verses after a change of the text size.

### 5.7 The kept place

- When the reader changes the translation, the text size, or the "Study notes" switch on the reading page, the verse at the top of the page stays at the same place.
- When the reader changes the translation and the new text does not have the verse at the top of the page, the page keeps the verse before it.

## 6. Translations and red letters

### 6.1 The rule

- The site has three translations: the Berean Standard Bible (BSB), the King James Version (KJV), and the World English Bible (WEB). The three are in the public domain, and the three are bundled in the repository. The first visit shows the Berean Standard Bible.
- A translation changes only the words, and the words-of-Jesus marks with them: each translation has its own red letters.
- The reading page of each translation shows the section headings, the cross-reference lines, and the text blocks of the Berean data.
- The links, the read-with lists, the introductions, the dates, and the notes are the same for each translation. The exceptions are for a verse that a translation does not have: 2 links in chapter 7, and one group of blocks in chapter 10.
- The site writes no new content for the King James Version or for the World English Bible.
- The site adds no different translation without a decision of the owner.
- The site does not have the ESV. The ESV is available only through the Crossway ESV API. Its terms forbid a published access key, and the site has no server.
- The text service is behind one interface, so that a translation can be added without a change to the pages.
- The data folders are `public/data/text/` for the Berean Standard Bible, `public/data/text-kjv/` for the King James Version, and `public/data/text-web/` for the World English Bible.
- The publisher of the Berean Standard Bible has its own files of the two other translations. Its file of the King James Version uses the same rule: the Berean structure above the words. The copies `resources/kjv.docx` and `resources/web.docx` are evidence only. The site takes no word from them.

### 6.2 The King James Version

The words:

- Source: the standardized text of 1769 from eBible.org, `https://eBible.org/Scriptures/eng-kjv2006_usfm.zip`. The pages of eBible.org state "Public Domain". The record is in `docs/DATA-SOURCES.md`.
- The site does not change a word of the source.
- One exception: in 13 verses, the source splits one word into two, for example "can not" in 2 Timothy 2:13. The Strong's numbers of the source cause the split. The site joins the word in these 13 verses. The change removes a space and changes no letter. `docs/DATA-SOURCES.md` records the 13 split words.
- The site does not show these parts of the source files: the Strong's numbers, the footnotes, the paragraph signs "¶", the marks for the words of Jesus, the paragraphs and the poetry lines, and the `\s1` lines. The `\s1` lines are the letter headings of Psalm 119 and the lines at the end of 14 letters.
- The words that the translators added show in italics, as in a printed copy. The source marks them with `\add`.
- A Psalm title is in italics on the site. In a Psalm title, the added words show upright, so that the reader can see them.
- In the pop-up, all the words of a verse are upright, and a Psalm title is part of verse 1. So the pop-up shows a Psalm title upright, with its added words in italics.
- A Psalm title of the source is a `\d` line. It shows as the title of its Psalm, where the Berean data has the title of that Psalm.
- The King James Version has words for the 16 verses that the main text of the Berean Standard Bible does not have. The King James Version pages show these verses as text, with no note.

The structure of each chapter comes from the Berean data in `public/data/text/`:

- Section headings: the same headings before the same verses. Exception: the King James Version pages do not show the 37 speaker headings of the Song of Solomon. Six of them are in the middle of a verse, and a set with holes misleads the reader.
- Cross-reference lines: the same lines at the same places.
- Text blocks: a text block of the King James Version has the style of its Berean block, and it holds the verses that start in that Berean block. The words of a verse are never cut. A Berean block in which no verse starts has no block in the King James Version. So a poetry verse shows as one line, and a paragraph starts only at the start of a verse.
- Blank lines between stanzas: the same as in the Berean data.
- Notes: the King James Version pages show no footnote and no manuscript note.

### 6.3 The World English Bible

The words:

- Source: the edition `engwebp` of eBible.org, the World English Bible with no Deuterocanon, `https://eBible.org/Scriptures/engwebp_usfm.zip`. The pages of eBible.org state that the World English Bible is in the public domain, and that "World English Bible" is a trademark of eBible.org. The record is in `docs/DATA-SOURCES.md`.
- This edition has "LORD" and "GOD" for the name of God. A different edition has "Yahweh". The site uses "LORD": the Berean headings of the site say "LORD", for example "The LORD Is My Shepherd" above Psalm 23, and the two other translations use "LORD".
- The site does not change a word of the source. The World English Bible has no list of exceptions. Reason: the pages of eBible.org ask that a text with a changed word does not have the name "World English Bible".
- The site does not show these parts of the source files: the Strong's numbers, the footnotes, the cross-reference notes, the paragraphs and the poetry lines, the 33 speaker lines of the Song of Solomon, and the 5 lines "BOOK 1" to "BOOK 5" of the Psalms. The Berean data has the headings "BOOK I" to "BOOK V".
- The source files do not mark the words that the translators added. So the World English Bible pages have no words in italics, apart from a Psalm title.
- A Psalm title of the source is a `\d` line. It shows as the title of its Psalm, where the Berean data has the title of that Psalm. That is in 116 Psalms.
- Psalm 119 has 22 `\d` lines in the source. They are the names of the Hebrew letters, for example "ALEPH" before verse 1. The site does not show them. The Berean headings of the site have the letter names already.
- Zechariah 12: the Berean data has a title block, and the source has no `\d` line. The World English Bible page has no title block there, and verse 1 is in the next text block. The King James Version page does the same.
- The World English Bible has words for 12 of the 16 verses that the main text of the Berean Standard Bible does not have. The pages show these verses as text, with no note.

The verse numbers:

The site keeps the verse numbers of the source, and changes nothing.

- Five verse numbers have no words in the source: Luke 17:36, Acts 8:37, Acts 15:34, Acts 24:7, and Romans 16:25. Each has a footnote in place of words. The World English Bible pages show nothing for them: no verse number and no note. The site data has no item for them. So the site data has 31,098 verses: the 31,103 verse numbers of the source, less these 5.
- Romans 14 has verses 24 to 26 in the source. The Berean Standard Bible has these words as Romans 16:25 to 16:27. On the World English Bible page, the three verses are one text block of the paragraph style, after the last text block of Romans 14. They have no heading of their own.
- Romans 16 ends at verse 24 on the World English Bible page.
- The Berean data has the heading "Doxology" before Romans 16:25, with the cross-reference line "(Jude 1:24–25)". On the World English Bible page, no verse is after that heading. The rule: a section heading with no verse after it in its chapter does not show, and its cross-reference line does not show. This applies to one heading.

### 6.4 Red letters

Red letters are the words of Jesus, as the source files of each translation mark them.

- Each translation uses the marks of its own source files: `sources/bsb/usfm/` for the Berean Standard Bible, and `sources/kjv/usfm/` for the King James Version. The marker is `\wj`.
- The two sets give the same class to all but 46 of the 31,086 verses that the two have. In those 46 verses, each translation shows its own marks. `docs/reviews/task-25-words-of-jesus-report.md` lists them.
- The King James Version files mark 8 verses that the main text of the Berean Standard Bible does not have. They are red on the King James Version pages.
- No person and no agent adds a mark or removes a mark, with the one exception of Mark 12:37 in the King James Version.
- The Berean files have 1,420 marks. 47 of them do not fit the words of the site exactly, because of spaces and the fault characters `[’’]`. The build puts each of them in place with a search that ignores the spaces and these characters. The site shows all 1,420 marks.
- The King James Version files have 2,038 marks. All of them fit the words of the site exactly.
- The World English Bible uses the words-of-Jesus marks of its own source files. The source has 2,290 marks in 2,059 verses.
- The site shows all of them. The World English Bible has no exception.
- In 27 verses, the World English Bible or the Berean Standard Bible has marks and the other has none. `docs/reviews/task-29-web-report.md` lists them. Example: the Berean Standard Bible marks Hebrews 10:5 to 10:9, and the World English Bible does not.
- One red letters selection applies to the three translations.

The one exception, Mark 12:37 in the King James Version:

- The source file marks all words of the verse: "David therefore himself calleth him Lord; and whence is he then his son? And the common people heard him gladly."
- The last sentence, "And the common people heard him gladly.", is words of the writer.
- On the site, the mark ends after "his son?". The source file does not change. `docs/DATA-SOURCES.md` records the exception, as it records the 13 split words.

The look:

- The color of red letters is `#8B1A1A` in the light mode. Its contrast against white is 9.3 to 1. It is darker than each group color, so a reader does not mistake it for a link. Chapter 2 has the dark value.
- Red letters show in the text of a chapter, and in the passage text of the pop-up.
- These do not become red: the verse numbers, which keep the color of their group, the marks and the labels of the links, the headings, the cross-reference lines, and the notes.
- The quotation marks that the Berean marks have inside them are red. The words that the King James Version translators added stay in italics, and are red inside a mark.
- With red letters off, all words have the ink color.

### 6.5 The line of each translation

Each translation has one short line. The line is in one place in the code, and the translation list and the Sources page show the same words.

| Translation | The line |
|---|---|
| Berean Standard Bible | Today’s English, in a literary style. Between literal and thought for thought. |
| King James Version | Older English, in the text of 1769: thee, thou, believeth. |
| World English Bible | Today’s English, in an informal, spoken style. A fairly literal translation. |

The lines of the Berean Standard Bible and of the World English Bible have the same form, so that the reader can compare them: the style of each translation in the words of its publisher, "literary" and "informal, spoken", and then the place of the translation between a literal translation and a thought for thought translation.

The source of each part of a line:

- "Between literal and thought for thought": the page `https://bereanbibles.com/about-berean-study-bible/compare-translations/` says: "The Berean Bible lies somewhere near the middle of the range from “Word for Word” (Literal) Translations to “Thought for Thought” (Dynamic) Translations." Its chart has the BSB as the first name under "THOUGHT FOR THOUGHT (Dynamic)", next to the ESV, which is the last name under "WORD FOR WORD (Formal)".
- "in a literary style": the page `https://berean.bible/print.htm` says that the text is "the result of a careful translation and styling process to maintain core meanings and produce an English text of high literary quality, effective for public reading, study, memorization, and evangelism."
- "in the text of 1769": `sources/kjv/copr.htm` says "using the standardized text of 1769".
- "thee, thou, believeth": these words are in the King James Version data of the site.
- "in an informal, spoken style" and "A fairly literal translation": the preface of the edition, `https://ebible.org/engwebp/FRT01.htm`, says: "The style of the World English Bible, while fairly literally translated, is in informal, spoken English."
- "Today’s English" and "Older English" are a description of the words that the reader sees. They have no source page. The page of the Berean publisher does not have the words "modern English". The preface of the World English Bible says that the update changed old words to "contemporary equivalents".
- The lines do not have the year 1611. The source files of the site do not have it.
- The line of the World English Bible does not have the American Standard Version. The Sources page does not have it also. `docs/DATA-SOURCES.md` keeps the record.

## 7. Links, pop-up, travel, and trail

### 7.1 The sources of the links

Links come only from the three approved sources. No person and no agent adds or removes a link by hand. If the sources have no link between two passages, the site has no link between them.

| Source | Gives | Type of link |
|---|---|---|
| Bible Quotation Database, public domain | Places where one passage quotes a different passage, or comes close to it | Quotation link if the fit is "quote". Echo link if the fit is "close" or "weak". |
| OpenBible.info cross-references, CC BY 4.0 | Passages that share a theme, an event, a person, or wording | Echo link |
| Cross-reference lines in the Berean Standard Bible files, public domain | Passages that the publisher lists under a section heading | Echo link, on the section heading |

- If two sources give the same pair of passages, the link is one link. A quotation link takes priority over an echo link. If an echo link overlaps a quotation link at its two ends, the site shows only the quotation link.
- A link shows at its two ends. Example: Hebrews 9:20 shows the link to Exodus 24:8, and Exodus 24:8 shows the link to Hebrews 9:20.
- Each number that names the OpenBible.info data comes from the scripts, not from a person. This includes the counts of the marks and the read-with lists.

### 7.2 The fit rule

Each link from the Bible Quotation Database has a fit label.

- Fit "quote": the later passage repeats the words of the earlier passage in the Berean Standard Bible, or names it clearly. The link is a quotation link: strong mark, with a reason line.
- Fit "close" or "weak": the two passages share a short phrase, one word, a theme, or the same statement in other words. The link is an echo link: light mark, no reason line.
- No link is removed. Only the type changes. The strong mark tells the reader "this passage quotes that passage", so the reader must be able to see the quotation in the text.
- The fit rule reads only the main text of the Berean Standard Bible. It does not read the footnotes. So the links that end at Mark 9:44 and Mark 15:28 are echo links.
- An echo link from the Bible Quotation Database stays on the site also when it shares no words with its linked verse.
- Where the fit rule cannot decide a link, the link keeps the fit label that it has.

### 7.3 The limit for the marks of OpenBible.info

The OpenBible.info set is very large. The site shows only its strongest links, so that the text is not full of marks.

- A link needs 20 votes or more.
- A chapter has 1 marked verse for each 5 verses, and 2 as a minimum. "1 marked verse for each 5 verses" rounds up.
- A verse has 2 links as a maximum.
- The strongest links come first.
- The limit counts only OpenBible.info links. Quotation links and links from the Berean files do not count.
- An OpenBible.info row and its reverse count as one link. The link has the higher of the two vote counts.
- An OpenBible.info row where a verse links to a passage that starts at the same verse is not used.
- A link with zero votes or fewer is not used for a mark or for the read-with list.
- A cross-reference line that names whole books links to the start of the first book.

### 7.4 A link and a translation

- The pages of each translation show the same marks, margin labels, and pop-ups. The pop-up shows the linked passage in the translation that the reader reads.
- On the pages of a translation, a link does not show when one of its two passages starts at a verse that the data of that translation does not have. The link data does not change.
- This rule applies to 2 of the 3,878 links, on the World English Bible pages only. Both are echo links to Romans 16:25: `o3395` from Matthew 13:35, and `h1733` between the heading "Doxology" of Romans 16 and the heading "Doxology" of Jude. In Jude, the cross-reference line "(Romans 16:25–27)" shows as words, with no control.
- In the Berean data, 2 links start at a verse that the main text does not have, Mark 9:44 and Mark 15:28. The Berean data has an item with a note for each, so these links show.

### 7.5 The read-with list

- What it is: one line below the chapter heading, with the label "Read with". It names the chapters in other books that share the most cross-references with this chapter. Each entry is a control for travel to that chapter.
- How it is made: by arithmetic from the OpenBible.info set. For this chapter and each chapter in a different book, add the votes of all links between the two chapters. Use only links with 1 vote or more. Take the 5 chapters with the highest sums. A chapter needs 3 links or more to be in the list. No person and no agent chooses an entry.
- On a tie, the chapter with more links comes first, then Bible order. A link counts in the chapter of its first verse.
- The source line "From OpenBible.info" is at the end of the list.
- A chapter with no entry has no list.

### 7.6 How a link shows

- One rule for all link controls: a control has the color of the group that it goes to. Example: a link from Hebrews to Exodus is in the Law color.
- A quotation link is a solid dot. An echo link is a ring. A mark stays on the line of its verse number.
- From a window width of 1180 px: the text has no marks. The right margin shows each link as a label, on the line of its verse: the verse number, the dot or ring, and the reference of the linked passage. Where two labels meet, the lower label moves down.
- Below 1180 px: the marks are in the text, after the verse number.
- The echo links switch of chapter 3 switches the echo links on and off.

### 7.7 The cross-reference line

- The line shows as the Berean Standard Bible files give it, for example "(Exodus 40:1–33; Acts 7:44–47)". Each reference that has a link is a control. A reference with no link is plain text.
- In the pop-up of a control in this line, the reference shows as the line gives it, for example "Exodus 40:1–33".
- The text in that pop-up is every verse of the passage that the line names. For a reference to whole chapters or whole books, the text is the first verse, with the label "First verse".

### 7.8 The pop-up

- A tap on a mark, a label, or a control of the cross-reference line opens the pop-up.
- It shows: the band of the linked group, the reference in capitals, the type of link and the passage that it comes from, the text of the linked passage, the reason line for a quotation link, the source, and the actions "Go there" and "Stay here".
- The reason line is one line that says why the linked passage matters here. Only a quotation link has it. The reason line is interpretation, and each reason line must be checked.
- The reason line quotes words of the Berean Standard Bible. On the pages of the King James Version and of the World English Bible, it shows unchanged, with the label "The quoted words are from the Berean Standard Bible."
- The text area of the pop-up keeps a maximum height, and a long passage scrolls inside it.
- Narrow screen: the pop-up opens from the bottom of the screen.
- Wide screen: the pop-up opens near the control. It opens below the control when all of its content fits there. If the content does not fit below, and the space above is larger, it opens above the control.
- The pop-up opens before the text of the passage arrives. When the text arrives, the pop-up can move one time from below the control to above it. The site adds no wait before the pop-up shows.

### 7.9 Travel

- "Go there" is travel. It opens the linked chapter at the linked verse. The change is direct, with no move between the two pages.
- The paragraph of the linked verse has a light background for a short time.
- After "Go there", the reader must have a way to get back. The trail is that way.

### 7.10 The trail

- After the first travel, a thin line below the top bar lists the stops. Each stop is a control in the color of its group. The last stop is the current stop, and it has an underline.
- When the trail has two stops or more, the trail starts with the control "Back". "Back" opens the stop before the last stop, at its verse, and removes the last stop.
- A trail with one stop shows that stop, with no "Back".
- The trail changes only by travel: "Go there", a read-with entry, or a stop in the trail. The Back control of the browser, the chapter grid, and a scroll do not change the trail on a reading page.
- When the reader selects a stop in the trail, the stops after it are removed. Example: the trail is "Matthew 1 > Romans 1:16 > Mark 8:38". The reader selects "Romans 1:16": the trail is "Matthew 1 > Romans 1:16". The reader selects "Matthew 1": the trail is "Matthew 1".
- The trail clears when the wall opens, by each way to the wall: "Books", the Back control of the browser, a link, or the address.
- A page of the Reference section does not clear the trail. A reload does not clear the trail.
- A travel from a place that is not the last stop adds that place and then the target. It is a true record: the reader went to that place by the chapter grid, by a scroll, or by the Back control of the browser.

## 8. "About this book"

### 8.1 The control and the facts

- "About this book" is one control below the heading of a book. It opens the list of the facts.
- The list has these lines: What it is, Author, Written, Where, and Video. Five books have no line "Where".
- Chapter 9 has the rules for the words of the first three lines, and for "Scholars differ".
- "Scholars differ" is a small control next to a fact with a dispute. It opens the detail.
- The label "Draft" shows there until the owner approves the introduction.
- The place of writing is in the line "Written". Example: Ephesians, "while Paul was in prison in Rome".
- The list is the same in the three translations.
- The bottom margin of the list of the facts is 16 px. With "About this book" open, the read-with list starts 16 px below the list of the facts. With "About this book" closed, the read-with list starts 6 px below the control.

### 8.2 The line "Where"

- The line has one link, "The places of this book ›". It opens the map page of chapter 11. The line has no words about the book.
- Five books name no place and have no line "Where": Philemon, James, 1 John, 2 John, and 3 John.

### 8.3 The line "Video"

- Each of the 66 books has the line. It links to the overview videos of the book, by BibleProject, on YouTube.
- The line is a link, and only a link. The page shows no video, and it gets nothing from YouTube or from BibleProject. No page has a video player, an `iframe`, an image, or a script of a different server.
- The link has the name "BibleProject". A video gives the view of BibleProject, and the name tells the reader that the video is not a text of the site.
- The two summary videos of the testaments are not in "About this book". The Sources page has them.

Where the line is:

- It is the last line of the list of the facts: below "Where", or below "Written" in the five books that have no line "Where".
- It is in the list of the facts, so it shows when the introduction shows. It does not wait for a file: the video list is in the code.
- It does not depend on the map index.
- It is the same in the three translations.

The words of the line. The label of the line is "Video".

| Case | Books | What the line shows |
|---|---|---|
| One video | 47 | One link: "BibleProject overview" and the sign "›". Below it, the credit. |
| Two videos | 10 | Two links, one below the other: "BibleProject overview, part 1" and "BibleProject overview, part 2", each with the sign "›". Below them, the credit. |
| A shared video | 9 | One link: "BibleProject overview" and the sign "›". Below it, the credit, with the sentence of the shared video before its first word. |

The credit is these words, with no change: "BibleProject is the author and owner of this content. To find more BibleProject resources, visit bibleproject.com." The words "bibleproject.com" are a link to `https://www.bibleproject.com/`. The words are the credit that BibleProject gives on its help page for app creators.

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
- Its address is `https://www.youtube.com/watch?v=<video id>`, with the video id of the video list and no other parameter.
- It opens in a new tab: `target="_blank"` and `rel="noopener noreferrer"`.
- For a screen reader, its name is its words and then ", on YouTube, in a new tab". Example: "BibleProject overview, part 1, on YouTube, in a new tab". The added words are not visible.

Rules for the credit:

- It is one paragraph, 10 px below the last link to a video.
- It has a line at its left: 2 px wide, in the color name `--credit-line`. The text starts 10 px to the right of the line.
- The text is in the secondary ink color, weight 400, 14 px, with a line height of 21 px.
- The link "bibleproject.com" is in the group color, with a line below the words. It opens in a new tab, with `rel="noopener noreferrer"`. For a screen reader, its name is "bibleproject.com, in a new tab".
- The link "bibleproject.com" is a link in a sentence, as the links of the Sources page are. The rule of 24 px for a control does not apply to it.
- Each book has the credit, with the same words.

The line has no other words, no picture, and no sign of YouTube or of BibleProject.

### 8.4 The video list

This list is the only source of a video address. No person and no agent adds, removes, or changes a row without a decision of the owner. The rows are in the order of the two playlists.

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

The SHA-256 of the 73 lines "video id, tab, title", in the order of this table, with a line feed after each line, is `94e0f6bf2fb0207bea9fbe0cc5913a7ba85d8a740e39727958aa7d38cfe6a46d`.

The numbers of the list:

- 73 rows: 41 and 32.
- 71 rows have a book id. 2 rows have none.
- Each of the 66 book ids of `public/data/books.json` is in the list.
- 56 books have one row, and 10 books have two rows.
- 4 rows have more than one book id. They have 9 book ids together, and each of them has a sentence of the shared video.

The name of a book in a title is the name that BibleProject uses. Example: "Song of Songs" for the book that the site names "Song of Solomon". The words of a link do not name the book, so the two names do not meet on a page.

### 8.5 The terms of BibleProject

What the terms of BibleProject say, at `https://bibleproject.com/terms/`, with the date "Updated October 2026". This is a summary, not the text of the terms:

- The section "Video Content" permits a stream of a video, or a link to a video, in a site of a different owner, until BibleProject tells the owner to remove it.
- The owner does not ask for payment and makes no profit from the videos.
- The owner does not sell, copy, edit, or change a video, and does not put a video on a different server.
- Near the video, the owner puts a clear and prominent notice. The notice names BibleProject as the author and owner of the video, and it has a link to `www.bibleproject.com`.
- The owner agrees to the terms of the service that has the video. For the site, that is YouTube.
- The section "BibleProject Trademarks" gives no right to the name or the logo of BibleProject, other than to refer to BibleProject. Its reason: no reader thinks that BibleProject sponsors a site that only uses its content.

How the site meets each point:

- The site is free, and it has links only. It has no copy of a video.
- The credit is the notice. It is directly below the links, in each book, and it shows when the links show.
- The credit has the words that BibleProject gives for this purpose. Its help page for app creators, `https://help.bibleproject.com/hc/en-us/articles/22547623073687`, asks for a credit to BibleProject at each place that has one of its resources, with these words.
- The name "BibleProject" is in the words of the link, so the reader sees it before a tap.
- The site uses the name as a reference only, with no logo. The Sources page says that BibleProject has no connection with the site.

The credit must not look like a fact of the site. So it has the line at its left, gray text, and 14 px. In the light mode, the gray has a contrast of 5.0 to 1 against white.

## 9. Introductions: the content rules

### 9.1 What an introduction is

- `public/data/intros.json` has the 66 introductions. Each one has three facts: What it is, Author, and Written.
- A fact has two sentences and 35 words at most. A unit test checks this.
- A fact with a dispute has a detail: `authorDetail` or `writtenDetail`. A detail has a `critical` part, and it can have a `conservative` part.
- Each introduction has `review: "draft"` until the owner approves it. Only the owner changes `review: "draft"` to `review: "approved"`. The accuracy reviewer does not approve content.
- The introductions are the same in each translation.

### 9.2 The sources

- No fact about the Bible is written from memory. Each fact of an introduction has a named source and a record in `docs/CONTENT-SOURCES.md`.
- The site uses only the approved sources. The part "Approved sources" of `docs/CONTENT-SOURCES.md` has the list.
- The words of the site are its own. No sentence is copied from a source that is under copyright.
- A video is not a source for an introduction.

### 9.3 The two layers

- Layer 1, the main line: the Author fact and the Written fact give the traditional view only. Where tradition names no author, the fact says so. The main line does not state the view of critical scholars.
- Layer 2, the detail: a book that has a dispute shows a small "Scholars differ" control next to the fact. The control is always visible on that book. It opens a short detail with two parts: what critical scholars say, and what conservative scholars answer.
- A book with no dispute has no control.
- The detail hides nothing and adds nothing: each part needs a source.
- The conservative part gives the view of the ESV Global Study Bible on that fact, with the reason from that page if the page gives one. For most books this is the traditional view. Where it differs from the older tradition, as for the date of Joshua, the part gives the view of the page and does not call it the tradition. Where the page gives no view on that fact, or gives two views and chooses neither, the detail has the critical part only.
- A main line gets no "probably" from the ESV page. The words "By tradition" and "about" tell the reader that the line is a view and that the date is not exact.
- Where the ESV page gives no date of writing, the conservative part of a `writtenDetail` can give the time of the prophet or of the events, if its words say that it is that time. It must not say that the book was written then. Six books have such a part: Deuteronomy, Amos, Jonah, Zephaniah, Zechariah, and Malachi.

### 9.4 Three rules for the record

These rules are also in the part "The authorship rule and the five rules" of `docs/CONTENT-SOURCES.md`.

1. The words "An older view names ..." and "An older view gives ..." report that the view is there. They do not say that the view is correct. Thus they do not carry the hedge word of Easton's Bible Dictionary, and rule 4 does not apply to them.
2. Where the ESV Global Study Bible leads a main line by rule 3 and the record also names Easton, the strength of the main line follows the ESV page and the rule of 9.3 on "probably". A different strength word in Easton is not a fault.
3. A `critical` part is a short summary. It does not have each common view of the Wikipedia page.

### 9.5 The wiki of the Society for Old Testament Study

The wiki is a check, not a source.

1. The site takes no word, no fact, and no count word from the wiki. The wiki is not in the table of approved sources.
2. Where an article of the wiki contradicts a `critical` part, and the two readings of the report `docs/reviews/task-56-sots-wiki-report.md` agree, the part must not give the point as agreed. The part then does one of three things: it names the kind of work that the Wikipedia page cites for the point, it adds the other common view that the same Wikipedia page gives, or it leaves the point out.
3. Each word of the new part comes from the fixed Wikipedia page of the record.
4. The record of such a part gets one line that starts with "Check:". It names the article of the wiki, the address of its copy in the Internet Archive from that report, and the point that the article contradicts.

Why the wiki is not a source: its articles show no author, no date, and no version, and two articles of the wiki disagree. The wiki has the Old Testament only.

## 10. "About this chapter" and study notes

The site shows notes of two sources, word for word, with a credit. A Biblica note is not in the trail, not in a pop-up, and not on the wall. No person and no agent changes a word of a note, and no person and no agent writes a note. The reader gets no setting that selects the source.

- "About this chapter" shows the Biblica Study Notes, in 1,057 chapters. In the 132 psalms that Biblica does not have, it shows one Aquifer note.
- With the "Study notes" switch on, the reading page shows the Aquifer Open Study Notes at the verses.

### 10.1 The Biblica Study Notes: the source and its license

| | |
|---|---|
| Name | Biblica Study Notes |
| Copyright line | Biblica Study Notes © 2023 Biblica Inc. |
| License | Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0) |
| Address of the license | `https://creativecommons.org/licenses/by-sa/4.0/`. The page of the license gives this address as its canonical address. The two files of the repository give `https://creativecommons.org/licenses/by-sa/4.0/legalcode.en`, the legal text of the same license. The site uses the canonical address. |
| Address of the files | `https://github.com/BibleAquifer/BiblicaStudyNotes` |
| Commit | `1a4501d9571f021bc99d07efb14c7bac79e5e13f` |
| Version in `eng/metadata.json` | 1.1.2 |
| Files that the site uses | `eng/json/01.content.json` to `eng/json/66.content.json`, `eng/metadata.json`, and `README.md` |

The copyright line and the license are in `README.md` and in `eng/metadata.json` of the repository.

What the license says. This is a summary of its legal text, at `https://creativecommons.org/licenses/by-sa/4.0/legalcode.en`. It is not the text of the license, and it is not legal advice:

1. A person can copy and share the material, in whole or in part, in each format.
2. With the material, the person must keep the name of the creator, the copyright notice, a notice that refers to the license, and a link to the material, if the licensor supplied them.
3. The person must say if the material was changed.
4. The person must say that the material has this license, with the text of the license or a link to it.
5. A reasonable manner is sufficient for points 2 to 4. A link to a page that has the information can be sufficient.
6. A change of the format is not a change of the material. Part 2(a)(4) of the license.
7. The ShareAlike condition applies to a person who shares changed material.
8. The license gives no permission to say or to suggest that the licensor approves the person or the use.
9. The license gives no rights to a trademark.

How the site meets each point:

- Points 2 to 5: the note credit is in each panel, below the notes. The Sources page has the same information with more detail.
- Points 3, 6, and 7: the site changes no word of a note. The site changes only the format: it removes the tags of the files.
- Points 8 and 9: the site uses the name "Biblica" as a reference only, with no logo. The Sources page says that Biblica has no connection with the site.

### 10.2 The Biblica Study Notes: the data

The source files go into `sources/biblica/`, with no change: `json/01.content.json` to `json/66.content.json`, `metadata.json`, and `README.md`. The number in a file name is the place of the book in the Bible: `01` is Genesis, and `66` is Revelation.

Each source file is a list of notes. The site uses three fields of a note:

| Field | Example | Meaning |
|---|---|---|
| `content_id` | `"132839"` | The number of the note |
| `index_reference` | `"45008001-45008017"` | The range. Each end has 2 digits for the book, 3 digits for the chapter, and 3 digits for the verse |
| `content` | `"<p>...</p><p>...</p>"` | The words, as HTML |

Facts about the 66 files:

- 751 notes, 3,228 paragraphs, and 131,406 words.
- Each `content` is a row of `<p>` elements, with no text between them.
- The tags are `<p>`, `<data ...>`, and `<span>`, and no other tag. The `<data>` tags are links to a list of key terms. There are 2 `<span>` tags and 2 `</span>` tags, in 2 notes.
- The character references are `&apos;` and `&shy;`, and no other one.
- In each file, the notes are in the order of the Bible, and each note is in the book of its file.
- The field `title` of each of the 751 notes is equal to the range label of the panel.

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

### 10.3 Which Biblica notes a chapter shows

A chapter shows each note whose range has a verse of the chapter: the chapter number is not less than the chapter of `from` and not more than the chapter of `to`. The notes are in the order of the file.

Numbers for the tests. The script `scripts/build-notes.mjs` checks them also:

- 1,057 of the 1,189 chapters have a note.
- The 132 chapters with no note are psalms. The psalms with a note are 1, 2, 8, 22, 23, 51, 73, 105, 106, 110, 116, 119, 137, and 146 to 150.
- 817 chapters have 1 note, 160 have 2 notes, 65 have 3 notes, 9 have 4 notes, 5 have 5 notes, and 1 chapter has 6 notes. That chapter is Matthew 26.
- A note with a range of more than one chapter shows in each chapter of its range. Example: the note Job 4:1–31:40 shows in 28 chapters. 19 notes have a range of 9 chapters or more.
- The longest panels are those of 1 Chronicles 9 and of Isaiah 8, with 745 words each. The median panel has 285 words. The words of a panel are the words of each paragraph of each note of the chapter, counted by the spaces. No test uses these two numbers.

### 10.4 The control "About this chapter"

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
- If the notes file of a book did not load, each chapter of that book shows the control, and the panel says "The notes did not load." with the role `alert`. This includes a psalm with no note.
- The page gets the notes file of a book one time, with the text and the links of the first chapter of that book on the page.

For a screen reader: the control has `aria-expanded` and `aria-controls`. The panel has the role `region` and the name "About" with the name of the book and the number of the chapter, for example "About Genesis 22". The page can have many chapters, so the name of the panel has the chapter.

### 10.5 The panel

The panel is below the line of the controls. If the two panels of a chapter are open, the panel of "About this book" is first.

For each note, the panel has the range label and then the paragraphs of the note. After the last note, it has the note credit.

The range label is the name of the book as the site has it, a space, and the range:

- `<chapter>:<verse>–<verse>` for a range in one chapter. Example: "Romans 8:1–17".
- `<chapter>:<verse>–<chapter>:<verse>` for a range of more than one chapter. Example: "Genesis 21:1–22:24".

The dash is the en dash, U+2013. A range label is an `h3` element.

The values:

| Part | Value |
|---|---|
| Panel | Margin 8 px above and 16 px below. A line on the left side: 2 px, solid, the color name `--credit-line`. 14 px from the line to the text. |
| Text of a note | Inrond, weight 400, 15 px, line height 1.5, the color name `--ink`. |
| Paragraph | 8 px below each paragraph. |
| Range label | Inrond, weight 600, 13 px, line height 20 px, the color name `--ink-secondary`. 14 px above and 4 px below. The first label has 0 px above. |
| Note credit | Inrond, weight 400, 14 px, line height 21 px, the color name `--ink-secondary`. 14 px above, then a line of 1 px in the color name `--credit-line`, then 10 px to the text. |
| Links of the note credit | The color of the group, with an underline. |

The panel uses only color names that the site has. It needs no new color, and the dark mode needs no new value.

The line on the left side and the note credit tell the reader that the text has a different owner. A notice of a different owner must not look like the text of the site.

### 10.6 The note credit

The words:

> From the Biblica Study Notes, © 2023 Biblica Inc., licensed under CC BY-SA 4.0. The words have no changes.

- "Biblica Study Notes" is a link to `https://github.com/BibleAquifer/BiblicaStudyNotes`.
- "CC BY-SA 4.0" is a link to `https://creativecommons.org/licenses/by-sa/4.0/`.
- Each link opens in a new tab. The name of each link for a screen reader adds ", in a new tab", as the credit of BibleProject does.

Biblica did not supply these words. WARNING: Do not change a word of the note credit, and do not show a note without it.

### 10.7 The Aquifer Open Study Notes: the source and its license

| | |
|---|---|
| Name | Aquifer Open Study Notes |
| Copyright line | Aquifer Open Study Notes © 2026 Mission Mutual |
| Adaptation | The source says: an adaptation of the Tyndale Open Study Notes © 2023 Tyndale House Publishers, made by Mission Mutual |
| License | CC BY-SA 4.0, for the Tyndale notes and for the adaptation |
| Address of the license | `https://creativecommons.org/licenses/by-sa/4.0/`, as for the Biblica Study Notes |
| Address of the files | `https://github.com/BibleAquifer/AquiferOpenStudyNotes` |
| Commit | `d903df3d9bdbd6399fe83fc3d7046ea29e024962` |
| Version in `eng/metadata.json` | 1.1.2 |
| Files that the site uses | `eng/json/01.content.json` to `eng/json/66.content.json`, `eng/metadata.json`, and `README.md` |


The license is the license of the Biblica Study Notes. Its points 1 to 9 apply. One point is more important here: the credit must keep the statement that the material is an adaptation, because the license asks for "an indication of any previous modifications".

### 10.8 The Aquifer Open Study Notes: the source files

The source files go into `sources/aquifer/`, with no change: `json/01.content.json` to `json/66.content.json`, `metadata.json`, and `README.md`. The 66 files have about 27 MB. A large part of this is the field `associations`, which the site does not use.

The site uses four fields of a note: `content_id`, `title`, `index_reference`, and `content`.

Facts about the 66 files. The script checks each fact, and it stops if one does not fit:

- 16,923 notes. Each `content_id` occurs one time. Each note is in the book of its file.
- `index_reference` has one of two forms: one verse, with 8 digits, or a range, with 8 digits, a hyphen, and 8 digits. The digits are those of the Biblica files.
- 10,581 notes have one verse. 6,012 notes have a range in one chapter that does not end at verse 999. 322 notes have a range of more than one chapter. 8 notes have the range from verse 1 to verse 999 of one psalm. The sum is 16,923. No note has a range of more than one book.
- For 7 of the 8 notes, the `title` ends with ":title". These are the title notes: Psalms 7, 9, 30, 51, 57, 73, and 89.
- The eighth note is a fault of the source: `content_id` `24105` has the `title` "Psalms 142:7" and the range from verse 1 to verse 999. The site uses verse 7 for it. This is the one exception.
- The elements are `p`, `ul`, `ol`, `li`, `em`, `strong`, `sup`, `br`, `h3`, `a`, `data`, and `span`, and no other element.
- The 6 `h3` elements are empty. There is 1 `a` element. 20 `p` elements are empty, and 2 more `p` elements have only a `br` element.
- The character references are `&apos;`, `&quot;`, and `&nbsp;`, and no other one.
- No `content` has a line feed or a tab.

The format of the content on the page:

1. The page keeps these elements, with no attribute: `p`, `ul`, `ol`, `li`, `em`, `strong`, `sup`, `br`.
2. Each `data`, `span`, and `a` tag is removed. The words between the tags stay. The one exception: a `data` tag that is a link by the rules of 10.13 becomes a link element.
3. An element with no text is removed.
4. `&apos;` becomes `'`, `&quot;` becomes `"`, and `&nbsp;` becomes the character U+00A0.

WARNING: Do not change a word, a quotation mark, or a spelling of a note. The four points are changes of the format, and no other change is permitted. In the site data, the content is a tree, not a string of HTML. The page makes a note from that tree.

The text of a note is its `content` with each tag removed and with point 4 applied.

The number that shows that the words have no change: make one line for each of the 16,923 notes, in the order of the 66 file names and in the order of each file. The line is the `content_id`, a tab, and the text of the note. Put the line feed character after each line. Encode the result as UTF-8. The SHA-256 of the result is:

`8f5f57da1f500459091552bb4806747e6ee811c2779f23dd735b1c4a783e0ae1`

The result has 4,584,237 bytes.

### 10.9 The Aquifer Open Study Notes: the data of the site

The script `scripts/build-study-notes.mjs` makes these files:

- `public/data/study/<book id>.json`, 66 files. Each one has all the notes of the book, in the order of the source file, with the number, the range, the mark of a title note, and the content.
- `public/data/study/about-psalms.json`. It has the 132 psalms with no Biblica note, each with its note.

A unit test shows that the files have no element and no attribute other than those of point 1 of the format and the two link elements of 10.13, and that the SHA-256 of the words comes from the 66 files.

- The rules of the groups of blocks are in `src/data/studyGroups.ts`. The script runs them, and each study file has the field `groups`. The page does not run them.
- `scripts/build-study-notes.mjs` imports a TypeScript file. It needs Node 22.18 or newer.

### 10.10 The psalms in "About this chapter"

For each of the 132 psalms with no Biblica note, "About this chapter" shows one Aquifer note. The rule:

1. Take the notes of Psalms whose range has each verse of the psalm, from verse 1 to the last verse of the psalm in the Berean data. A title note is not in this list.
2. Take the note whose range has the smallest number of chapters. The script stops if two notes have the smallest number.

Numbers for the tests:

- 132 psalms get a note. 129 of them get a note for exactly the psalm.
- Psalm 9 gets the note Psalms 9:1–10:18. Psalms 42 and 43 get the note Psalms 42:1–43:5. So the 132 psalms have 131 different notes.
- Make one line for each of the 132 psalms, in the order of the psalm numbers: the number of the psalm, a tab, and the `content_id`. Put the line feed character after each line. The SHA-256 is `651b7fe88ce7ff10d006247efe364b5f58807fe86f19dbbb5f0f497ae01b3b07`.
- The notes are short. The median has 41 words, the shortest has 7 words, and the longest has 151 words, when a tag counts as a space.

The control and the panel are those of the Biblica notes, with these differences:

- The range label is built by the rule of the panel. The `title` of the source has a different form for a range of more than one chapter, "Psalms 42:1–43.5". The page shows "Psalms 42:1–43:5".
- The content can have a list and words in italics. The values of the content are those of a block of notes.
- The credit is the Aquifer credit, in the place and with the values of the note credit.
- A panel never has a Biblica note and an Aquifer note together.
- The page gets `about-psalms.json` with the Biblica notes file of Psalms. The rule for `data-loaded` applies to it also.
- The panel does not need the switch "Study notes".

The 18 psalms with a Biblica note do not change.

### 10.11 The two Aquifer credits

The Aquifer credit, below the note of a psalm in "About this chapter":

> From the Aquifer Open Study Notes, © 2026 Mission Mutual, licensed under CC BY-SA 4.0. They are an adaptation of the Tyndale Open Study Notes, © 2023 Tyndale House Publishers. The words have no changes.

The short credit, at the end of each block of study notes:

> From the Aquifer Open Study Notes, licensed under CC BY-SA 4.0. Full credit

- "Aquifer Open Study Notes" is a link to `https://github.com/BibleAquifer/AquiferOpenStudyNotes`.
- "CC BY-SA 4.0" is a link to `https://creativecommons.org/licenses/by-sa/4.0/`.
- "Full credit" is a link to the Sources page of the site. It opens in the same tab.
- The two links to a different site open in a new tab, with the name for a screen reader of the note credit.

WARNING: Do not change a word of a credit, and do not show an Aquifer note without one of the two credits.

The short credit is sufficient by point 5 of the license: a link to a page that has the information. That page is the Sources page.

### 10.12 The study notes at the verses

The "Study notes" switch of chapter 3 shows and hides these notes.

- With the switch off, the reading page has no notes control, and it does not get a file `public/data/study/<book id>.json` for the notes at the verses. The pop-up of a note link in a psalm gets the study file of its book when it opens, also with the switch off.
- With the switch on, the page gets the study file of each book that is on the page, one time for each book.
- With the switch on at the load, a chapter shows as loaded, with `data-loaded`, only after its study file loads or does not load.
- The study notes show with each of the three translations.

A group is a set of text blocks of a chapter that the reader sees as one paragraph or one stanza. The rule uses the blocks of the Berean data in `public/data/text/`, in their order:

1. A block that is not a text block ends the group. These are the kinds `h`, `b`, and `n`.
2. The styles of a text block have four kinds. Prose: `p`, `pmo`. Poetry: `q1`, `q2`, `qr`, `pc`, `qd`. List: `li1`, `li2`. Title: `d`.
3. A title block always starts a new group.
4. A block after a group that has only a title block goes into that group.
5. A poetry block after a poetry block goes into the same group. A list block after a list block goes into the same group.
6. Each other block starts a new group. So each prose block is a group.

The verses of a group are the verse numbers that are in its blocks. The script stops if a style is not in point 2.

Each note of the 66 study files goes to one group, in the chapter of its first verse:

1. A note that "About this chapter" shows for a psalm is not in the groups of the psalm of its first verse.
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
- The note label is "Verse 3" for one verse and "Verses 19–21" for a range in one chapter, with the en dash. For a range of more than one chapter, it is the range label of the panel, for example "Romans 5:1–8:39". For a title note, it is "Title of the psalm".
- After the last note: the short credit.

The values:

| Part | Value |
|---|---|
| Control | Inrond, weight 600, 13 px, line height 20 px, the color of the group. It is at the left side of the text column. About 8 px from the last line of the group to the control, and the usual space of a paragraph below a closed control. |
| Block | A line on the left side: 2 px, solid, the color name `--credit-line`. 14 px from the line to the text. 2 px above and 26 px below. |
| Text of a note | Inrond, weight 400, 15 px, line height 1.5, the color name `--ink`. Words in italics are slanted by the browser, because Inrond has no italic file. |
| Paragraph | 8 px below each paragraph, also in a list item. |
| List | 20 px from the left side of the block to the text of an item. 8 px between two items: the margin of 8 px of the paragraph in an item and the margin of 6 px of the item join, and the larger one stays. The marks of a list are those of the browser. |
| Note label | The values of the range label of the panel. |
| Short credit | The values of the note credit of the panel. |

The block uses only color names that the site has.

What does not change with the switch on: the Bible text, the marks, the margin labels, the read-with list, and the pop-up. The margin labels stay on the lines of their verses when a block opens.

The study notes and a translation:

- In the King James Version and in the World English Bible, each block of the page goes with its Berean block, and the notes control is after the last block of the group.
- The World English Bible has the words of Romans 16:25–27 as Romans 14:24–26. So the group of Romans 16, verses 25 to 27, has no block on a page of the World English Bible. That page shows no notes control for this group, and its 3 notes do not show there. This is the only group with no block in a translation.
- The verses 24 to 26 of Romans 14 of the World English Bible are in no group, so the control of the verses 22 to 23 is before them.

More rules of the block of notes:

- A note label is a paragraph, not a heading, because the section headings of the Bible text are headings.
- The space of 26 px below an open block joins with the space above a section heading, and the larger one stays.

### 10.13 The links in the Aquifer notes

- The references in the Aquifer notes are links.
- A link has the color of the group of its book, the same as a reference in the cross-reference line.

What the source gives:

- 39,112 `<data class="bible-ref">` tags. Each one has `data-start-ref` and `data-end-ref`, 8 digits each: 2 for the book, 3 for the chapter, 3 for the verse. Example: `45007023` is Romans 7:23.
- 1,244 `<data class="resource-ref">` tags. 1,123 have `data-resource-code="AquiferOpenStudyNotes"` and a `data-content-id` that is the number of a note of the source. 121 have a different code: 92 themes, 25 profiles, and 4 book introductions. The site does not have these texts.
- 6 `bible-ref` tags have a tag inside: `em`, `span`, or `sup`.

A link comes only from one of these tags. The site does not make a link from the words of a note.

The rule: which reference is a link.

1. A `bible-ref` tag is a passage link when its two ends are in one book, each end is a verse of the Berean data, and the end is not before the start. 39,103 tags are passage links. A verse that the Berean data has only as a note of the publisher is a verse of the Berean data. Example: Mark 9:44.
2. The 9 other `bible-ref` tags are plain text: 5 have their ends in two books, 3 have an end verse that is not in the Berean data, and 1 has a start verse that is not in the Berean data.
3. A `resource-ref` tag with the code `AquiferOpenStudyNotes` is a note link when its number is a note of the site. 1,123 tags are note links: 918 to a note of the same book, and 205 to a note of a different book.
4. The 121 other `resource-ref` tags are plain text.
5. The words of a link are the words between the tags, with no change. The check of the words must still give the SHA-256 value of the words.
6. A tag inside a link stays by the rules of the format: `em` and `sup` stay, and `span` goes.

The rule: which text the pop-up shows. Rule 2 is the first-verse rule.

1. All verses: a passage link whose two ends are in one chapter, when the passage is not the whole chapter. 37,132 links. A long passage scrolls in the text area.
2. The first verse, with the label "First verse": a passage link that is one whole chapter or more (1,614 links), or whose ends are in two chapters (357 links). This is the rule of the cross-reference line of chapter 7. A whole chapter starts at verse 1 and ends at the last verse of the chapter in the Berean data.
3. The text is in the selected translation, as for all pop-ups.

The data:

A content can have two link elements. Each one has one object after its name, then its nodes.

- A passage link: `["ref", {"b": "romans", "c": 7, "v": 23}, "7:23"]`. A passage of more than one verse has `"c2"` and `"v2"` also. A link of the first-verse rule has `"first": true` also.
- A note link: `["note", {"b": "romans", "id": "25719", "c": 6, "v": 19}, "study note on 6:19"]`. `b` is the book of the note, and `id` is the number of the note. `c` and `v` are the chapter and the verse of the start of the range of the note.

No other element has an object. The build stops on an object with a different key. `scripts/build-study-notes.mjs` writes the two elements into the files of `public/data/study/`, also into `about-psalms.json`.

The link on the page:

- The element is `<a class="rd-study-ref">` with `href` to the first verse of the passage, or to the first verse of the range of the note. It has `aria-haspopup="dialog"`. It is not a `<button>`, because a button does not break across two lines.
- A plain click or the Enter key opens the pop-up. A click with a modifier key follows the `href`, as for "Go there".
- The look: weight 600, the color of the group of the book of the link, no underline, and an underline with the pointer on it. The font, the size, and the line height are those of the note. The link has no padding. The color is a color name of the group, as in the cross-reference line. No color value in a component.
- The link has no `aria-label`. Its name is its words.
- The links show in each place that shows an Aquifer note: the blocks of notes, and the Aquifer notes of "About this chapter" in the 132 psalms.
- The switch "Echo links" does not change these links.

The pop-up of a passage link:

The pop-up is the link pop-up of chapter 7, with these lines:

- The band: the group of the book of the passage.
- The title: the name of the passage, for example "Hebrews 10:6" or "Romans 8:5-9". For whole chapters: the book and the chapters, for example "Romans 5–7".
- The kind line: "Reference in the study note on Romans 8:3". The passage name in it is the range of the note that has the link. For a title note: "Reference in the study note on the title of Psalm 51".
- The label "First verse", if the first-verse rule applies.
- The text of the passage.
- The source line: "The reference is from the Aquifer Open Study Notes."
- "Go there" and "Stay here". "Go there" goes to the first verse of the passage, and the trail gets a step.
- Until the text loads, a passage link with "First verse" has the title "…".

The pop-up of a note link:

- The band: the group of the book of the note.
- The title: the name of the range of the note, for example "Romans 6:19".
- The kind line: "Study note, from the notes on Romans 8:3".
- The text of the range of the note, by the rules of the passage text.
- The note: a rule on the left as in a block of notes, the note label, the content, and the short credit. A note never shows without a credit.
- The references in a note in a pop-up are plain text. A pop-up does not open a second pop-up.
- If the note does not fit, the note area scrolls and takes the keyboard focus, as the text area does. A reader must be able to read each word of the note. The longest note of a note link has 402 words: "study note on Daniel 9:27", in the note on Daniel 11:22.
- "Go there" goes to the first verse of the range of the note. It does not open the block of notes there.
- The page gets the study file of the book of the note when the pop-up opens. If the file does not load, the pop-up says "The note did not load."
- While a note loads, and if it does not load, the title is "Study note".

## 11. The map

### 11.1 What the map is

- Each book with a place has a map page. The line "Where" of "About this book" opens it.
- The map shows the places that the book names. It is not a map of where the author wrote the book.
- A book with no place has no map and no line "Where": Philemon, James, 1 John, 2 John, and 3 John. A book with one place has a map with that place. Example: Proverbs names Egypt in one verse. Egypt is a region, so its map has one name and no dot.
- The name on the map is the name of the data, the same in each translation. The map and the text differ for some places. Example: the map has "Lod", and Acts has "Lydda" in the three translations.
- The map has no roads, no borders, no satellite picture, no shaded hills, and no route.
- The values of the colors in this chapter are those of the light mode. Chapter 2 has the dark values.

### 11.2 The map data

No person and no agent selects or corrects a place, a position, a name, or a kind: a rule does. The one exception is rule 7 of the places of a book.

**The five regions.**

| Id | Name on the page | Longitude east | Latitude north |
|---|---|---|---|
| `r1` | The land of Israel | 34.0 to 36.7 | 29.4 to 33.7 |
| `r2` | Egypt, Sinai, and Canaan | 29.5 to 37.0 | 27.5 to 34.2 |
| `r3` | Greece and Asia Minor | 20.5 to 31.5 | 35.0 to 42.0 |
| `r4` | Egypt to Persia | 29.0 to 49.0 | 27.5 to 38.5 |
| `r5` | Rome to Jerusalem | 12.0 to 38.0 | 30.0 to 44.0 |

**The places of a book.**

1. A place of a book is an entry of `ancient.jsonl` with one verse or more in that book. The number of verses of a place in a book is the number of its entries in `verses` for that book.
2. The location of a place is the entry of its `modern_associations` with the highest score. If two have the highest score, it is the first of them in the file. The readme of the data says that `custom_lonlat` is a position that the makers of the data made independently when the coordinates come from a commercial source. So the position of the place is the `custom_lonlat` of its location if the location has one, and its `lonlat` if not. If the location has no position, the place has no position.
3. A place with a score below 500 is "not certain".
4. The map leaves out a place that the data puts inside a settlement, by the rule of step 7 of `docs/reviews/task-36-map-report.md`.
5. The name is the `friendly_id` of the place with no number at its end.
6. The kind of a place comes from its `types`, by the first of these rules that applies:
   - "water": it has the type "body of water", "river", "spring", or "wadi", and it does not have the type "settlement".
   - "region": it has the type "region" and not the type "settlement", or it has the type "people group".
   - "mountain": it has the type "mountain", "mountain range", or "hill".
   - "place": each other place.
7. The map data leaves out the places with the name "East", "North", or "South". The data has five: East, North, South 1, South 2, and South 3. They are in no list and in no count. Reason: the name is a direction and not a place. The data says of East: "this isn’t necessarily depicting a specific location". This is the one exception to the rule that no person selects a place.

**The region of a book.** Use the places of the book with a position. Include the places inside a settlement: without them, Nehemiah moves from the land of Israel to the second region, because most of its places are gates of Jerusalem. A place is in a region if its position is in the box, with the limits. The area of a region is its width in degrees, times the cosine of its middle latitude, times its height in degrees. The book opens the smallest region that holds 90% or more of the sum of the verses of these places. If no region does, the book opens the region that holds the most of that sum.

The result:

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

### 11.3 The map page

**The address and the bar.**

1. The address is `#/book/<book id>/map`. The title of the browser tab is "Places of", the name of the book, and the name of the site. Example: "Places of Acts · Bible Wall".
2. The bar is 52 px high, with the look of the top bar. It has one control at the left: the sign "‹" and the name of the book. It opens the book as the wall does: at the last-read chapter, or at chapter 1.
3. An address of a book with no place shows the bar and one sentence. Example: "Philemon names no place." An address of no book shows the page of a book that the site does not have, as the reading page does.

**The parts of the page.** In this order: the band of the group, the name of the book as the reading page shows it, the heading "The places of this book", the line "Map:" with the name of the region, the switch for the places that are not certain, the map, the three signs with their meaning, the counts, and the credit.

1. The three signs, in the group color: a solid dot with "A place that the book names", an open dot with "The position is not certain", and a triangle with "A mountain or a hill".
2. The counts. "On this map" means in the first view. A list of names has the order of the data file of the book. A list shows 8 names at most, and then ", and 3 more." with the number of the other places: the places of the list that the names shown do not stand for. Then the numbers of a sentence add up. A name that is in a list two times shows one time, and the number of the sentence stays the number of the places. The data has different places with one name. Example: Joshua has three places with the name "Hazor".
   - "Acts names 107 places. 100 are on this map." For one place: "Proverbs names 1 place. It is on this map."
   - If places are outside the first view: "5 places are outside this map: Haran, Mesopotamia, Babylon, Chaldea, Ethiopia." For one: "1 place is outside this map: Egypt."
   - If the file has places inside a settlement: "2 places are inside a city, and the map does not show them: Beautiful Gate, Solomon’s Portico." For one: "1 place is inside a city, and the map does not show it: Uzza."
   - If the file has places with no position: "The data has no position for 2 places: Hobah, Kedesh." For one: "The data has no position for 1 place: Hobah."
   - The names in these examples are examples. The numbers and the names come from the data.
   - The lists `inSettlement` and `noPosition` of a book file have the order of the places of the file: the most verses first.
3. The credit: "Places: OpenBible.info. Coast and rivers: Natural Earth. Some positions: © OpenStreetMap contributors." The three names are links, to the same addresses as on the Sources page.

**The layout.**

1. The frame of the map has a ratio of width to height from 0.75 to 2.0. If a rule below gives a height outside this range, the height is the nearest limit.
2. Wide layout: the text column is 340 px wide and starts 80 px from the left. The map starts 40 px to the right of it and is 960 px wide at most, with 20 px to the right of it. The space at the left of the text column is 80 px, or half of the free space if that is more. The free space is the width of the window minus 1,340 px. So the two columns are in the center from a window of 1,500 px, and the space does not jump at a width. The map starts 28 px below the bar, and its height is the height of the window below the bar minus 56 px. The text column scrolls with the page if it is higher than the window.
3. Narrow layout: the text parts have the margins of the reading page. The map has the full width of the window. Its height is its width divided by the ratio of its region, but not more than 62% of the height of the window, and not less than 300 px. Example at 390 by 844 px: Joshua 520 px, Acts 300 px.
4. The ratio of a region is its width in degrees, times the cosine of its middle latitude, divided by its height in degrees.

**The drawing.**

1. The projection: x is the longitude times the cosine of the middle latitude of the region, and y is the latitude. The first view has the box of the region in its center, as large as the frame permits. The frame shows the land around the box.
2. The sea is white. The land is `#f4f1eb`, with a coast line of 0.9 px in `#cfc8bb`. The rivers are lines of 1.1 px in `#a9c0cc`. The lakes are white, with a line of 0.9 px in `#a9c0cc`. The lines keep their width at each zoom. The frame has a line of 1 px in the color of the lines of the site, in the wide layout on its four sides and in the narrow layout above and below.
3. The rivers with a `scalerank` of 6 or less show always. The other rivers show when one degree of latitude is 80 px or more.
4. A dot has a radius of 3.5 px in the wide layout and 3 px in the narrow layout. A solid dot has the group color and a white line of 1 px. An open dot is white, with a line of 1.4 px in the group color. A triangle is 3 px wider than the dot and 2 px higher, with its center on the position: 10 by 9 px in the wide layout, and 9 by 8 px in the narrow layout. It is solid if the position is sure, and white with a line in the group color if not. The list of the signs shows the triangle in this size. In the priority rule, a triangle has a radius of half its width: 5 px in the wide layout, and 4.5 px in the narrow layout. So the distance rule for two marks uses the sum of their two radii plus 2 px, and the name of a mountain is 5 px from the edge of the triangle.
5. The names. A name has no edge. The coast line, the river lines, and the lines of the lakes do not show below a name: each line stops at the box of the name, which is 2 px wider at the left and at the right, with round corners of 3 px. The color of the land and of the water below a name does not change.
   - A place and a mountain: Inrond, 12.5 px in the wide layout and 11 px in the narrow layout, weight 500, in the ink color. If the position is not certain, in `#6b6b6b`. The three places with a dot or a triangle that the book names most are 1 px larger, in the weight 700, but only a place that the book names in 3 verses or more.
   - A region: capitals, Inrond, 10.5 px and 9.5 px, weight 600, 1.6 px between the letters, in `#6b6b6b`. If the position is not certain, weight 400.
   - A water: Lora italic, 13.5 px and 12 px, in `#4a6f84`.
   - Reason for `#6b6b6b` and `#4a6f84`: a contrast of 4.5 to 1 or more on the land color and on white. The contrast is 4.73 and 4.78 on the land color.
6. The scale bar is at the lower left, 14 px from the edges. Its length is 5, 10, 25, 50, 100, 200, 300, 500, or 1000 miles: the first of these that is 50 px or more. One degree of latitude is 69.09 miles.

**Which places show: the priority rule.** The site computes this one time for each scale, for the whole first view. A move of the map does not change it.

1. First, the places at one position. Of the places with a dot or a triangle that have the same position, only the one with the most verses stays. Of the places that have the same name and the same position, of the same kind or of different kinds, only the one with the most verses stays. Example: Joshua has a region "Galilee" and a place "Galilee" at one position, and the region has more verses, so the map shows the name of the region and no dot. The others do not show at any zoom. If two have the same number of verses, the first in the file stays. The data has a name two times at one position in 24 cases. Example: Exodus has "Red Sea" two times at one position, and without the rule the map shows the name two times.
2. Take the places in the order of the file: the most verses first.
3. A place with a dot or a triangle does not show at this scale if its center is nearer than two radii plus 2 px to the center of a dot that shows, or if its dot touches a name that shows.
4. If it shows, it gets its name at the first of these positions that is free: right, left, above, below, upper right, lower right, upper left, lower left. The name is 5 px from the edge of the dot. If no position is free, the dot shows with no name.
5. A region gets its name at the first of these positions that is free: on its point, above, below, right, left. A water: on its point, above, below. If no position is free, the name does not show at this scale.
6. A position is free if the name, with 2 px around it, is in the first view and touches no dot that shows and no name that shows. In the first view with no zoom, the name must not be below the zoom controls or the scale bar. After a zoom, the controls and the scale bar can cover a name, and the reader moves the map.
7. The site measures the width of a name in the browser.

**The switch for the places that are not certain.**

1. The switch is one line below the line "Map:", above the signs: the words "Places that are not certain" at the left, and a switch at the right. In the wide layout, the line is as wide as the text column. In the narrow layout, it has the margins of the text, so the reader sees it with the map and does not scroll.
   - The switch is 38 px wide and 22 px high, with round ends, and a white circle of 18 px that is at the right when the switch is on and at the left when it is off. On: the group color of the book. Off: `#8e8e93`, which has a contrast of 3 to 1 or more on white.
   - The words have the ink color, Inrond, 15 px, weight 500.
   - The full line is the control. For a screen reader it is a switch with the name "Places that are not certain". It has the focus ring of the site.
   - The circle moves in 120 ms, and with no animation when the reader asked for less motion.
2. The first state is "on": the places show. Reason: with the switch off, the first view of Exodus has 1 dot.
3. The browser keeps the state, as it does for the red letters. The key is `bible-map-uncertain`. The state is the same for each book.
4. Only a book with a dot or a triangle that is not certain has the switch.
5. With the switch off, a place with a dot or a triangle whose position is not certain is not on the map at any step: no dot, no triangle, and no name. The site takes these places out first, and then it uses the rules of "Which places show". A water and a region stay on the map always. The sign of the switch in the list is the open dot.
6. With the switch off, one sentence more follows the first sentence of the counts: "194 of them have a position that is not certain, and the map does not show them." For one: "1 of them has a position that is not certain, and the map does not show it." The number is the number of such places in the first view: the places with a dot or a triangle only.
7. What "not certain" means: the text of the book names the place, and the sources of the data do not agree on where it was. Example: Acts 7:30 names Mount Sinai. The data has 14 proposals for the mountain, and the best one, Jebel Musa, has a score of 465, below the limit of 500.

**The zoom.**

1. Two controls at the upper right of the map, 12 px from the edges, each 36 by 36 px, with 4 px between them: "+" above "−". The names for a screen reader are "Zoom in" and "Zoom out". Each step doubles the scale, with the center of the view fixed. The last step is the first one where one mile is 20 px or more. A control that can do nothing is off.
2. The reader moves the map with a drag. The view stays in the first view: the reader cannot move to a part that the first view does not show.
3. On a touch screen, two fingers zoom, and the map goes to the nearest step when the fingers lift. In the first view with no zoom, a drag with one finger scrolls the page. After a zoom, it moves the map.
4. The mouse wheel scrolls the page and does not zoom.
5. With the keyboard: the map takes the focus, the arrow keys move it by 80 px, and the keys "+" and "−" zoom.
6. A change of the zoom has no animation when the reader asked for less motion.
7. A change of the size of the frame keeps the step of the zoom, or the last step of the new frame if that is lower, and it keeps the point at the center of the frame. Reason: a phone changes the height of the window when its address bar hides or shows, and a return to the first view at that moment takes the map away from the reader.
8. A key with Ctrl, Cmd, or Alt goes to the browser and not to the map, and the map has the role description "map" for a screen reader.
9. A double click on the map zooms in one step, and the point below the pointer stays where it is. On a touch screen, a double tap does the same: two taps at one point in 300 ms. At the last step, a double click does nothing. Reason: the controls zoom at the center of the view. In Acts, the center of the region is open sea, and the third step shows one name.

## 12. Reference: Timeline

The Reference section has three pages: "Timeline", "Connections", and "Sources". The order of their links is always this order.

### 12.1 What the timeline shows

- The timeline shows when each book was written, by the traditional view. It shows nothing else.
- Each book name is a control that opens the book.
- The timeline shows no sign where scholars differ on a date. One line below the timeline says that scholars differ on many dates, and that "About this book" gives the detail.

### 12.2 The date of a book

- The date of a book comes from the Written fact of its introduction in `public/data/intros.json`. The timeline needs no new research.
- A fact that gives one year: the book stands at that year.
- A fact that gives a range or a century: the book stands at the middle, and a thin bar under its name shows the range.
- "Early" and "late" are the halves of a century or a decade. "Mid" is the middle part. A decade is a range of 10 years. Two parts of the words make one range. "Soon after" a dated event gives the year of that event.
- Where the words give a year and a century, the year leads. Example: Obadiah stands at 586 BC, as Lamentations does.
- A limit in the words limits the range. "Before" a dated event cuts the end of the range at that year. Example: 2 Kings ends at 538 BC.
- A book is not written before the last event that its Written fact names. The range starts at the year of that event. Example: Daniel starts at 536 BC.
- Where a fact gives one date and says that a second date is "also possible", the first date leads. Example: Mark.
- The time of a person is not a period, unless `public/data/periods.json` has an entry for it.
- Books with the same date stack, so that no name covers a different name.

### 12.3 The estimates

- The timeline has no group "Date not known". A book with no exact date stands at an estimate.
- The estimates are those that the owner approved in `docs/TIMELINE-ESTIMATES.md`. They are in `public/data/dates.json`. 17 books have one.
- The mark of an estimate: the name is in light letters, weight 500, where the other names have weight 800. Its range bar is a dashed line, or its dot is an open dot. In the narrow layout, the date text ends with the word "estimate". A line on the page says that a name in light letters has an estimated date. For a screen reader, the name has the words "estimated date".
- A date text keeps the limit word of its fact, and it keeps "about" where the fact has it. Eight books have such a text: Judges "by 970 BC", Ruth "after about 1010 BC", Job "by 600 BC", Zechariah "from about 520 BC", Luke "about AD 62 or later", Hebrews "before AD 70", 2 John "by AD 99", and 3 John "by AD 99". The year of Job comes from Easton's Bible Dictionary, not from the Written fact. The other dates show their years. The part "Estimates" of `docs/CONTENT-SOURCES.md` gives the fact of each text.

### 12.4 The form of the page

- Wide layout: one line with a break. The Old Testament books have one scale. The New Testament books have a larger scale. A mark on the line shows the years with no books.
- A text below the mark has the words "About N years or more with no books". N is computed from the dates: count from the end of the last range of the Old Testament books to the start of the first range of the New Testament books. No person writes N by hand, and the words name no book. With the current dates, N is 370.
- Narrow layout: a list in date order. The break is one row in the list, with the same words.

## 13. Reference: Connections

### 13.1 The page and its names

- The name that the reader sees is "Connections", with a capital C and no other word: in the menu panel, in the heading `h1` of the page, in the title of the browser tab, and in the name of the current page for a screen reader.
- The address of the page is `#/connections`. Chapter 5 has the rule for the old address `#/quotations`.
- In the code, the names of the page are `quotations` in the router and `QuotationsPage` for the component. The function that gives the address is `connectionsHref`.
- The names of the data have the word "quotation": "Quotations of the Old Testament in the New Testament" is the title of the Bible Quotation Database, and "quotation lines" and "quotation links" are the names of a kind of line and of a kind of link.

The first sentences of the page:

- "Which books of the New Testament quote which books of the Old Testament."
- After the sentences on the quotation lines: "Switch on Cross-references to see which books refer to each other in any direction. A cross-reference is not a quotation."
- Then: "Switch on Parallel passages to see where two books of the same testament tell the same account or give the same words. A parallel passage is not a quotation."

The page opens on quotations only. The two other kinds of line are off at the first visit.

### 13.2 The quotation diagram

- The 66 books are around a circle, in their groups. Curved lines join the books.
- The page has three kinds of line: quotation lines, cross-reference lines, and parallel lines. The order of drawing: cross-reference lines, then parallel lines, then quotation lines.
- A tap on a book name selects the book. Its lines are bright, and the other lines are dim. A list shows for the book. The list is the text form of the lines, for a reader who cannot see them. A control in the list opens the book.
- With a book selected, a book name with a line to it, of any kind, keeps its color. Each other name keeps full opacity and has the color name `--quote-name-dim`.
- Narrow layout: a list control above the diagram selects the book, at 44 px, because the names around the circle are small. A book name of the narrow diagram is smaller than the target size of 24 px. This is the exception "Equivalent" of WCAG 2.5.8. The accessibility test accepts it by the attribute `data-target-equivalent`.

### 13.3 The quotation lines

- A quotation line joins two books that have one quotation link or more between them. Echo links give no line. The data is `public/data/quotation-pairs.json`: 129 book pairs and 523 quotation links, all from the New Testament to the Old Testament.
- The color of a line goes from the group color of the book that quotes to the group color of the book that it quotes.
- Three steps of thickness show the number of quotation links.
- The opacity of a line is 0.4. With a book selected: 0.9 for a line of the book and 0.04 for the others.
- The list of a selected book has the books that it quotes and the books that quote it, with the number of quotation links for each.
- A change of a switch or of a step of the other kinds does not change a quotation line.

### 13.4 The cross-reference lines

The rules:

- A cross-reference line joins two books. Its source is the OpenBible.info set only. The links are those of `readOpenBible` in `scripts/links-common.mjs`: a row and its reverse are one link, with the higher votes. A link counts if it has 20 votes or more, the limit of chapter 7. A link between two passages of the same book does not count.
- The count of a pair of books, `n`, is the number of such links between the two books.
- A pair that has a quotation line gets no cross-reference line. The quotation line takes priority.
- A cross-reference line has no direction and no color of a group. Its color is the name `--quote-name-dim`. It is dashed, and it is under the quotation lines.
- A selected book: its cross-reference lines are bright and the other lines are dim. The list of the book gets a third group, "Cross-references", after "Books that quote it". It has the books with a line at the selected step, with `n` for each, with most links first, then Bible order. A book with no such line shows "None."

The switch "Cross-references":

- A row below the first paragraph, with the shape and the words of the other switches: the label "Cross-references" and the state "On" or "Off". It is off at the first visit. It stores nothing.

The line steps:

1. The line steps have six steps, one for each of these limits: 50, 20, 10, 5, 3, and 1. A pair shows if `n` is the limit of the selected step or more.
2. The order is few lines first: 38, 147, 249, 419, 578, and 1,020 lines. The page counts the lines from `public/data/crossref-pairs.json`. No person writes a count by hand.
3. The first step is the limit 10, with 249 lines. The selected step stays in the state of the page and is not stored.
4. The line steps show only when the switch "Cross-references" is on. A change of the step does not change a quotation line.

The look:

- The label above the steps: "How many cross-reference lines". Inrond 15 px, weight 600, `--ink`.
- The row: the steps side by side, aligned at the bottom, with 6 px between them. In the wide layout the row is 420 px wide at most. In the narrow layout it is as wide as the column.
- A step is one control with three parts, from the top: a bar, the count of lines, and the limit.
- The bar. Its height is 4 px plus 56 px times the square root of the count divided by the largest count. So the step of 38 lines still has a bar. It is 70% as wide as the step, with top corners of 3 px. Not selected: `--switch-off`, opacity 0.45. Selected: `--ink`, opacity 1.
- The count of lines: Inrond 14 px, `--ink`, with figures of one width. Selected: weight 700. A count of 1,000 or more has a comma.
- The limit: the number and "+", for example "10+". Inrond 12 px, `--ink-secondary`.
- A step under the pointer has the background `--hover`, with corners of 6 px.
- The sentence below the row, in `--ink-secondary`, 15 px: "249 lines: pairs of books with 10 links or more. 15 books have no cross-reference line at this setting." The second sentence shows only when the count of books with no cross-reference line is above 0.
- The foot line of the page, with the switch on, ends: "A line needs the number of links that the selected step shows."

Keyboard and screen reader:

- The six steps are one radio group with the name "How many cross-reference lines". The group is one stop of the Tab key. The arrow keys move the selection and the focus to the next step or the previous step, and wrap at the ends.
- The name of a step is the count and the limit, for example "249 lines, 10 links or more".
- The sentence below the row is a polite live region.

The look of a cross-reference line:

- Stroke `--quote-name-dim`. Dash "3 3". Width: the quotation line width of the same count step, times 0.55, and 0.6 at the least. Opacity 0.22. With a book selected: 0.7 for a line of the book and 0.03 for the others.
- The count of books with no line uses the cross-reference lines only. A book with a quotation line but no cross-reference line is in the count.
- The foot line of the page. With the switch on it has a second sentence: "Gray dashed lines are cross-references of OpenBible.info, with 20 votes or more. A line needs the number of links that the selected step shows."

The numbers. Each number that names the OpenBible.info data comes from `scripts/build-crossref-pairs.mjs`, not from a person. If the numbers of a build differ from this table, find the cause and give it. Do not change the code to make the numbers agree:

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

### 13.5 The parallel lines

The rules:

- A parallel line joins two different books of one testament. OT to OT and NT to NT only.
- The count of a pair, `n`, is the number of passages of the UBS file that have a verse of each of the two books. A passage with verses of three books counts once for each of the three pairs. A passage with verses of one book gives no pair.
- The source of a parallel line is the UBS database only. The file `public/data/parallel-pairs.json` has the items `from`, `to`, and `n`, with `from` first in Bible order, like `public/data/crossref-pairs.json`. A pair with a quotation line gets no parallel line. The data has no such pair, and the rule stays for a later source.
- A pair can have a cross-reference line and a parallel line. The page draws both. The parallel line is over the gray line. A pair with the two lines is in the count of the line steps of each kind.
- A parallel line has no direction, because the source has none.
- The switch "Parallel passages" is off at the first visit. It stores nothing. It does not depend on the switch "Cross-references".
- The line steps of the parallel lines show only when their switch is on. They have the same parts and the same keyboard as the line steps of the cross-reference lines, with five steps: the limits 10, 5, 3, 2, and 1, few lines first. A pair shows if `n` is the limit of the selected step or more. The first selected step is the limit 3. At the limit 1 the page has 241 lines, and 105 of them have 1 passage. A page with all 241 lines is dense.
- A selected book. Its parallel lines are bright and the other lines are dim, as for the other kinds. The list of the book gets a group "Parallel passages", after "Cross-references". It has the books with a parallel line at the selected step, with `n` for each, with most passages first, then Bible order. The count has the words "passage" and "passages". A book with no such line shows "None."

The look:

- The switch. A row below the switch "Cross-references" and its line steps, with the shape and the words of the other switches: the label "Parallel passages" and the state "On" or "Off". The line steps of the parallel lines come below this row.
- The line steps. The same component as for the cross-reference lines, with these changes: the label above the steps is "How many parallel lines". The limit under a bar is the number and "+", for example "3+". The name of a step for a screen reader is the count and the limit, for example "85 lines, 3 passages or more". The sentence below the row: "85 lines: pairs of books with 3 passages or more. 23 books have no parallel line at this setting." The second sentence shows only when the count of books is above 0.
- The line. Color: the name `--parallel-line`. Solid. Width: the quotation line width of the same count step: `size.lineWidths[lineStep(n)]`. Opacity 0.5. With a book selected: 0.9 for a line of the book and 0.04 for the others. The order of drawing: gray lines, then parallel lines, then quotation lines.
- The names of the books. With a book selected, a name with a line to it of any kind keeps its color. Other names are gray.
- The foot line of the page. With the switch on it has one more sentence: "Solid blue lines are parallel passages of the UBS Parallel Passages Database, CC BY-SA 4.0. A line needs the number of passages that the selected step shows."
- The color of a parallel line is the name `--parallel-line`. Chapter 2 has its values. Its contrast against the page is 3 to 1 or more in each mode. A unit test checks this.

The files and the licence:

- The UBS database is an approved source of the site for this one use, the parallel lines. The other data of the site keeps its own licence, as `docs/DATA-SOURCES.md` records.
- The notice file `public/licenses/ubs-parallel-passages.txt` has the same credit, the licence name and link, the statement of change, and a line that says that the file `public/data/parallel-pairs.json` is under CC BY-SA 4.0. The folder `public/licenses/` also has the licence files of the fonts.
- The three UBS files stay unchanged in `sources/ubs-parallel-passages/`: `ParallelPassages.xml`, `README.md`, and `LICENSE.md`. The commit of the repository and the SHA-256 of each file are in `docs/DATA-SOURCES.md`.
- The `README.md` of the site has one sentence in its section "License": the file `public/data/parallel-pairs.json` is under CC BY-SA 4.0, and the code is under `GPL-3.0-or-later`.

The numbers. If the numbers of a build differ from this table, find the cause and give it. Do not change the code to make the numbers agree:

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
| `parallel-pairs.json`, bytes | 10,362 |
| `parallel-pairs.json`, SHA-256 | `77b9bc39b4c7d29ba964bc6010cee7ddc832b1e44895771b103d16860d9498c4` |

## 14. Reference: Sources page

The Sources page credits the translations, the data sources, the notes, the videos, and the fonts.

### 14.1 The sections

The sections, in this order:

1. The three translations
2. The Bible text
3. Links between passages
4. Parallel passages
5. Book introductions
6. Notes on the chapters
7. Places
8. Videos
9. Fonts

### 14.2 "The three translations"

- Its words: "The site has three translations of the Bible into English. The translation list in the top bar of a chapter selects one. Here is one verse, 1 Corinthians 13:4, in each translation."
- Then, for each translation in the order of the translation list: the name, the short name, the line of the translation of chapter 6, and the words of 1 Corinthians 13:4 in that translation, in the font of the Bible text.
- The words of the verse are those of the site data, with no change. The added word of the King James Version is in italics, as on the reading page. A unit test compares the words on the page with the site data.
- The section writes nothing about the Bible. The verse is the content.

### 14.3 "The Bible text"

- The first sentence names the three translations.

The King James Version:

- The page names the source of the King James Version, its public-domain statement, and the right to print in the United Kingdom, from `sources/kjv/copr.htm`.
- The page states what the site does not show from the source files, and the exception of the 13 split words.
- The page names each kind of line of the source files that the site does not show: the title lines of the books, the names of the Hebrew letters in Psalm 119, and the line at the end of 14 letters. It names the paragraph signs also. The lines of the file head with the name of the book are not in the list: the site names the book from its own list of books.
- The page states that the section headings, the cross-reference lines, the paragraphs, and the lines of poetry on the King James Version pages are those of the Berean Standard Bible files, and that they are not part of the King James Version. The page does not give the King James Version pages the Berean name.

The World English Bible:

- The page names the edition and its source, the public domain statement, the trademark statement, and the abbreviation "WEBP".
- The page states that the site shows the words without change, and what the site does not show from the source files: the title lines of the books, the names of the speakers in the Song of Solomon, the lines "BOOK 1" to "BOOK 5", and the names of the Hebrew letters in Psalm 119.
- The page states the rules of the verse numbers of chapter 6.
- The statement about the structure of the Berean Standard Bible files applies to the World English Bible pages also.

Red letters:

- One paragraph: the red letters are the words of Jesus as the files of each translation mark them, the three translations differ in some verses, and the one exception of Mark 12:37 in the King James Version.

### 14.4 "Links between passages"

- The section names the three sources of the links.
- It says that the Connections page also counts the OpenBible.info links for each pair of books, with 20 votes or more. This is the statement of a change of the data that CC BY 4.0 asks for.

### 14.5 "Parallel passages"

- The credit line of the UBS README: "UBS Parallel Passage Database, © 2023 United Bible Societies." The Sources page gives this line, a link to the folder `https://github.com/ubsicap/ubs-open-license/tree/main/parallel%20passages`, the name "CC BY-SA 4.0" with a link to `https://creativecommons.org/licenses/by-sa/4.0/`, and the statement of change: "This site counts the passages of each pair of books of one testament. It uses no text and no match numbers of the database."

### 14.6 "Notes on the chapters"

The words:

> The text of "About this chapter" is from the Biblica Study Notes, © 2023 Biblica Inc. The license is the Creative Commons Attribution-ShareAlike 4.0 International license (CC BY-SA 4.0).
>
> The site got the files from the repository BibleAquifer/BiblicaStudyNotes on GitHub, version 1.1.2. The site shows the words of the notes with no change. It does not show the links to the key terms of the files.
>
> The Biblica Study Notes have no text for 132 psalms. For these psalms, the text of "About this chapter" is from the Aquifer Open Study Notes, © 2026 Mission Mutual. The study notes at the verses are from the same source. They are an adaptation of the Tyndale Open Study Notes, © 2023 Tyndale House Publishers. The license of both is CC BY-SA 4.0.
>
> The site got the files from the repository BibleAquifer/AquiferOpenStudyNotes on GitHub, version 1.1.2. The site shows the words of the notes with no change. The references of the notes to passages and to other notes are links on this site. The site does not show the other links of the files.
>
> Biblica, Mission Mutual, and Tyndale House Publishers have no connection with this site.

- On the page, the quotation marks around the words About this chapter are the typographic marks “ and ”, as in the other sections of the page.
- "Biblica Study Notes" and "BibleAquifer/BiblicaStudyNotes" are links to `https://github.com/BibleAquifer/BiblicaStudyNotes`.
- "Aquifer Open Study Notes" and "BibleAquifer/AquiferOpenStudyNotes" are links to `https://github.com/BibleAquifer/AquiferOpenStudyNotes`.
- "CC BY-SA 4.0" is a link to `https://creativecommons.org/licenses/by-sa/4.0/`.

### 14.7 "Places"

- The section credits the places data of OpenBible.info, OpenStreetMap, and Natural Earth. The licence of the places data asks for a credit and for a statement of the changes.
- The section names the Open Database License and has no link to its text.

### 14.8 "Videos"

- It is after the section "Places" and before the section "Fonts".
- Its first paragraph: "Each book has a link to a video about the book. The link is in “About this book”. The videos are by BibleProject, and each link opens a video on YouTube. A video gives the view of BibleProject. The introductions of this site do not come from the videos. BibleProject has no connection with this site."
- Its second paragraph: "BibleProject also has a video about each part of the Bible:" and then two links, "Old Testament overview" and "New Testament overview". They go to rows 1 of the two playlists in the video list of chapter 8.
- Its third paragraph is the credit of the line "Video", with the same words and the same link. It is in the normal text of the Sources page, with no line at its left. Reason: the terms ask for the notice near each link to a video, and this section has two.
- The two links to a video open in a new tab, by the rules of chapter 8 for the address, the new tab, and the name for a screen reader.
- The two links are a list with bullets. Each link is as high as its line of 27 px.

### 14.9 "Fonts"

- The section credits Inrond and Lora, with their copyright lines and their licences.
- The credit only acknowledges the work of the copyright holders. It does not promote the site's copy of the font.

## 15. Name, icon, and browser tab

### 15.1 The name

- The name of the site is "Bible Wall".
- No page shows the name to the eye. The name is in the title of the browser tab, in the label of a home screen icon, and in a hidden heading on the wall for a screen reader.
- `src/pageTitle.ts` is the one place in the code that has the name. `index.html` and `public/manifest.webmanifest` have it also.
- The words "Books of the Bible" are the name of the wall image, in the documents.
- The address of the site and the name of the repository do not have the name of the site.

### 15.2 The title of the browser tab

- The wall: "Bible Wall".
- The reading page: the book name and the chapter number of the top bar, then " · ", then the name. Example: "John 3 · Bible Wall". The title follows the chapter of the top bar when the reader scrolls.
- The pages of the Reference section: "Timeline · Bible Wall", "Connections · Bible Wall", and "Sources · Bible Wall".
- Each other page: "Bible Wall".
- On a phone, a tab shows only the start of its title. The place is the useful part, so it is first.

### 15.3 The icon

- The icon is ten blocks in three columns, one block for each group, in Bible order and in the light group colors of chapter 2, with white lines between them. The blocks fill a tile to its edges.
- The blocks are on the pixel grid of a 16 px icon: the tile is 16 units wide, the columns are 5, 4, and 5 units wide, and each line is 1 unit.
- The files are in `public/`:

| File | Use |
|---|---|
| `favicon.svg` | The browser tab. The tile has round corners. |
| `favicon-32.png`, `favicon-16.png` | The browser tab, for a browser that does not use the SVG file. |
| `apple-touch-icon.png` | The home screen of an iPhone, 180 px. A full square: the phone cuts the corners. |
| `icon-192.png`, `icon-512.png` | The home screen of an Android phone. Full squares. |
| `icon-maskable-512.png` | An Android phone that cuts the icon to a circle. The blocks are smaller, on white, so that the circle cuts no block. |
| `manifest.webmanifest` | The name "Bible Wall" and the icons, for a phone home screen. |

- The manifest has `"display": "browser"`. A home screen icon opens the site in the browser, as a bookmark does. The site does not become an app with no browser controls.

## 16. Accessibility and tests

### 16.1 Contrast

- Text contrast: 4.5 to 1 or more. 3 to 1 or more for text of 24 px or larger.
- Each group color has a contrast of 4.5 to 1 or more against the page color, in the light mode and in the dark mode. A unit test keeps this.

### 16.2 Controls

- Each control is a native element: `button`, `a`, `select`, or `input`. Each action has keyboard access.
- Each control is 24 by 24 px or more, on all screens. This is the target size of WCAG 2.2. Chapter 13 has the one exception.
- The numbers of the chapter grid are 44 px high or more.
- The name of a control for a screen reader contains the words that the reader sees on the control. This is WCAG 2.5.3.
- A selection does not show by color only.

### 16.3 Motion

- Obey `prefers-reduced-motion`.

### 16.4 The tests

- Vitest runs the unit tests. Playwright runs the browser tests in `e2e/`, with axe-core for the accessibility check.
- A browser test operates the page as a reader does, and checks what the reader sees. It does not check a class name or the structure of the code. A unit test checks a value, a count, or the words of the data.
- The accessibility check with axe-core has a view with the menu panel open, in the wide layout and in the narrow layout, in the light mode and in the dark mode, for the wall, the reading page, and one page of the Reference section.

The checks of "Menu":

- "Menu" is in the bar at 1440 by 900 px on the wall, on the reading page, and on the pages "Timeline", "Connections", and "Sources".
- The pop-up is 340 px wide, 56 px from the top, and completely in the window.
- The rows are those of chapter 3.
- The Escape key, a click outside, and a second click on "Menu" close the pop-up. A switch row keeps the pop-up open. A change of the layout closes it.
- Each test of a setting opens "Menu".

The checks of the dark mode switch, at 1440 by 900 px and at 390 by 844 px, on the wall and on the page "Timeline":

- "Menu" shows the row "Dark mode" above a thin line and the three links.
- A click makes the page dark at once, the state shows "On", and the menu panel stays open.
- The selection stays after a new load, and it applies on a reading page.
- The row works with the keyboard, and its state is in `aria-pressed`.
- One check on each of the pages "Connections" and "Sources": the menu panel has the row "Dark mode".

The checks of a line with the style `qr`, at 1440 by 900 px and at 390 by 844 px, with the Berean Standard Bible:

- In Hosea 2, the left edge of the words "declares the LORD." of verse 13 is at the left edge of the words "and went after her lovers." of the same verse, and the line is the next line below "But Me she forgot,".
- The same check for one `qr` line after a `q2` line, in Amos 4, for Psalm 136:1, and for Deuteronomy 27:15.
- One check that a line with the style `pc` is in the center.

## 17. Known limits

These are true facts about the site as it is. They are not rules, and they are not tasks. An idea for a change is in `docs/BACKLOG.md`.

### 17.1 Not tested

- No record says that a person tested the site with a test plan on a real phone.
- The browser tests run in Chromium only. No test runs in Safari or in Firefox.
- No record says that a person tested a page with a screen reader. The check with axe-core is automatic. It is not a screen reader.
- No test has the case where the Biblica notes file of Psalms does not load.
- No test has a reader who does not see red and green well. With red letters off, all words have the ink color.

### 17.2 The wall and the reading page

- The narrow layout of the wall between 520 px and 900 px wide was not tested by a person.
- The trail: when "Back" leaves one stop, the control "Back" goes away, and no control has the focus. A keyboard user must start again from "Books".
- At the text size "Largest" on a phone, poetry lines break more.
- A passage with a strong tie to a different passage can have no quotation link. Example: Hebrews 9 and Leviticus 16. The link can be an echo link only, and only if the cross-reference data has it.

### 17.3 Translations and red letters

- On a page of the King James Version or of the World English Bible, the section headings and the paragraphs are those of the Berean Standard Bible.
- In the 613 verses where the Berean Standard Bible and the King James Version each mark a part of the verse as words of Jesus, no person compared the marked parts. The same is true for the World English Bible.
- No person searched all marks for a fault of the kind of Mark 12:37.
- In the section "The three translations" of the Sources page, 1 Corinthians 13:4 ends with a comma in the King James Version and in the World English Bible, because the sentence goes on in verse 5.

### 17.4 Colors and fonts

- In the dark mode, the red letters are near the dark colors of History and of Poetry & Wisdom.
- On the dark map, the land is only a little lighter than the sea. The coast line carries the shape.
- Law, History, and Poetry & Wisdom are three warm colors. They are distinct on the dark wall, but less than on white.
- Inrond makes its corners by a rule, not by hand. Some joins of a cap and a curve change direction by a few degrees.
- The kerning of Inrond was not compared with the kerning of Inter.

### 17.5 The line "Video"

- A video can go away. BibleProject can remove a video or put a new one in its place. The site does not check its links.
- On a phone, a link possibly opens the YouTube app and not a new tab.
- A reader with a video on YouTube gets the tracking of YouTube there. The site cannot change this.
- It is not known if BibleProject accepts the credit of the site for a text link. Only BibleProject can say.

### 17.6 The introductions

- Each of the 66 introductions has `review: "draft"`.
- The pages of the ESV Global Study Bible have no fixed revision. They can differ from the pages that the site used.
- Nehemiah, Esther, and Job have no conservative part for the date, because the ESV page gives no date. Six books have one that gives the time of the prophet or of the events: Deuteronomy, Amos, Jonah, Zephaniah, Zechariah, and Malachi. A person can see this as not consistent.

### 17.7 The notes

- No person checked the teaching of the notes outside a few chapters.
- The two credits say "The words have no changes." This is true for the files of the two repositories. No person checked that the English files of the repositories have the words of Biblica, and of the adaptation of Mission Mutual, with no change by a third person.
- The Biblica notes have British spelling. The Bible text and the Aquifer notes have American spelling.
- The notes and the 66 introductions have different writers, and they can differ on a point. The Biblica notes and the Aquifer notes can differ on a point also.
- A long Biblica note shows in many chapters. A reader who opens the panel in Job 5 and in Job 6 gets the same text.
- In a chapter with three notes or more, the open panel is longer than one screen.
- The phrases in italics of the Aquifer notes follow the Berean Standard Bible. On a page of the King James Version or of the World English Bible, a phrase in italics is frequently not in the text above it.
- The Aquifer notes of the 132 psalms are short. Some have one sentence.
- A long chapter gets many notes controls: Mark 14 gets 35.
- A note with many references has many colors. One note has 56 references.
- 130 references of the Aquifer notes are plain text: 9 to a passage, and 121 to a text that the site does not have.

### 17.8 The map

- A region has one point in the data, and its name is at that point. Example: the point of Judea is the point of Jerusalem.
- The coast and the rivers are those of today. Example: the Dead Sea is in two parts.
- At a large zoom, the coast and the lakes are lines with clear corners: the data is made for the scale 1:10 million.
- The page has no list of the places for a reader who cannot see the map.
- The map has no route.

### 17.9 The page "Connections"

- A cross-reference line and a parallel line have no direction, because their sources have none. A parallel line is not a quotation.
- The count of a pair grows with the length of the two books. At the limit 10, 15 short books have no cross-reference line, for example Jude and Philemon.
- With the switch "Cross-references" on and the limit 1, the diagram is dense: 1,020 lines.
- The pairs of the parallel lines with `n` of 1 are many, and a passage with many verses gives many of them. One passage has 17 verses, one greeting verse of each of 17 books of the New Testament.
- The units of the three kinds of line differ: links of OpenBible.info, passages of the UBS database, and quotation links. The page never adds them.
- The Old Testament references of the UBS file use the verse numbers of the Hebrew text in places, not those of the Berean Standard Bible. A pair of books does not depend on this.
- No lawyer has checked the licence rule for the data file of the parallel passages. The page of Creative Commons on compatible licences names GPLv3, and the code of the site says "or later". No person checked if "or later" is a conflict.

### 17.10 The icon and the name

- The icon images were made with Chrome. No person tested them in Safari, on an iPhone, or on an Android phone.
- `public/manifest.webmanifest` has one value for its colors, the light one.

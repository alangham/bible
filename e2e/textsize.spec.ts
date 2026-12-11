/// <reference lib="dom" />
// The text size. docs/DESIGN.md section 10, docs/TASKS.md Task 24 step 11.
// From Task 65, the row "Text size" of the menu panel is the one place of the text size, in the two layouts. The
// tests of the text control and of the text list are removed: docs/DESIGN.md section 28.11.
// The axe-core checks with "Largest" are in a11y.spec.ts, with the other axe-core checks.

import { expect, test, type Locator, type Page } from '@playwright/test'

const WIDE = { width: 1440, height: 900 }
const NARROW = { width: 390, height: 844 }
const VIEWPORTS = [
  { name: '1440 by 900 px', size: WIDE },
  { name: '390 by 844 px', size: NARROW },
] as const
const KEY = 'bible-text-size'
const BAR_PX = 52

/** The size of the Bible text, in px, for each text size: docs/DESIGN.md section 10.2. */
const TEXT_PX = {
  wide: { Standard: 21, Large: 24, Largest: 27 },
  narrow: { Standard: 18, Large: 21, Largest: 24 },
} as const
type SizeName = keyof (typeof TEXT_PX)['wide']

/**
 * The sizes with "Standard", as the build of Task 23 has them, before the text size. I read them from
 * that build at 1440 by 900 px and at 390 by 844 px.
 */
const BEFORE = {
  wide: { s1: 17, s2: 15, linkLine: 13, verseNumber: 12.6, popText: 17 },
  narrow: { s1: 17, s2: 15, linkLine: 13, verseNumber: 10.8, popText: 17 },
} as const

const chapter = (page: Page, book: string, n: number) => page.locator(`section.rd-chapter[data-book="${book}"][data-chapter="${n}"]`)
const paragraph = (page: Page) => chapter(page, 'john', 3).locator('.chapter-body p.tb-p').first()
const menu = (page: Page) => page.getByRole('button', { name: 'Menu', exact: true })
const menuPanel = (page: Page) => page.locator('#menu-panel')
const menuSizes = (page: Page) => menuPanel(page).getByRole('group', { name: 'Text size' })
/** The size button of the menu panel that has aria-pressed "true". */
const listedSize = async (page: Page) => {
  await menu(page).click()
  const pressed = menuSizes(page).locator('button[aria-pressed="true"]')
  const name = await pressed.textContent()
  await page.keyboard.press('Escape')
  await expect(menuPanel(page)).toBeHidden()
  return name
}
const layoutOf = (size: { width: number }) => (size.width >= 900 ? 'wide' : 'narrow')

async function openChapter(page: Page, size: { width: number; height: number }, book: string, n: number) {
  await page.setViewportSize(size)
  await page.goto(`./#/book/${book}/${n}`)
  await expect(chapter(page, book, n)).toHaveAttribute('data-loaded', 'true')
  await page.evaluate(() => document.fonts.ready)
}

const px = (locator: Locator) => locator.evaluate((el) => parseFloat(getComputedStyle(el).fontSize))

/** Selects a text size in the menu panel, in the two layouts. docs/DESIGN.md section 28.5. */
async function selectSize(page: Page, name: SizeName) {
  if (!(await menuPanel(page).isVisible())) await menu(page).click()
  await menuSizes(page).getByRole('button', { name, exact: true }).click()
  await expect(menuSizes(page).getByRole('button', { name, exact: true })).toHaveAttribute('aria-pressed', 'true')
  // The panel stays open after a size. The Escape key closes it, so that it does not cover the page.
  await expect(menuPanel(page)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menuPanel(page)).toBeHidden()
}

for (const vp of VIEWPORTS) {
  const layout = layoutOf(vp.size)
  test.describe(`the text size, at ${vp.name}`, () => {
    test('the first visit shows "Standard": the paragraph and the other parts have the sizes of before Task 24', async ({ page }) => {
      await openChapter(page, vp.size, 'john', 3)
      expect(await px(paragraph(page))).toBe(TEXT_PX[layout].Standard)
      const john3 = chapter(page, 'john', 3)
      expect(await px(john3.locator('.sh-s1').first())).toBe(BEFORE[layout].s1)
      expect(await px(john3.locator('.link-line').first())).toBe(BEFORE[layout].linkLine)
      expect(await px(john3.locator('.chapter-body p.tb-p .vn').first())).toBeCloseTo(BEFORE[layout].verseNumber, 3)
      await openChapter(page, vp.size, 'genesis', 1)
      expect(await px(chapter(page, 'genesis', 1).locator('.sh-s2').first())).toBe(BEFORE[layout].s2)
      await openChapter(page, vp.size, 'hebrews', 9)
      const name = vp.size.width >= 1180 ? 'Verse 20 has a quotation link to Exodus 24:8' : 'Quotation link to Exodus 24:8'
      await page.getByRole('button', { name, exact: true }).click()
      await expect(page.locator('.pop .pop-text .pop-vn').first()).toBeVisible()
      expect(await px(page.locator('.pop .pop-text'))).toBe(BEFORE[layout].popText)
    })

    test('"Largest" makes the section headings and the pop-up text larger in the proportion of the Bible text', async ({ page }) => {
      const ratio = TEXT_PX[layout].Largest / TEXT_PX[layout].Standard
      await openChapter(page, vp.size, 'john', 3)
      const s1 = chapter(page, 'john', 3).locator('.sh-s1').first()
      const standard = await px(s1)
      await selectSize(page, 'Largest')
      await expect.poll(() => px(paragraph(page))).toBe(TEXT_PX[layout].Largest)
      expect(Math.abs((await px(s1)) - standard * ratio)).toBeLessThanOrEqual(0.1)

      await openChapter(page, vp.size, 'hebrews', 9)
      const name = vp.size.width >= 1180 ? 'Verse 20 has a quotation link to Exodus 24:8' : 'Quotation link to Exodus 24:8'
      await page.getByRole('button', { name, exact: true }).click()
      await expect(page.locator('.pop .pop-text .pop-vn').first()).toBeVisible()
      expect(Math.abs((await px(page.locator('.pop .pop-text'))) - BEFORE[layout].popText * ratio)).toBeLessThanOrEqual(0.1)
    })

    test('the top bar, the heading, "About this book", the read-with list, and the labels keep their sizes', async ({ page }) => {
      await openChapter(page, vp.size, 'john', 3)
      const john3 = chapter(page, 'john', 3)
      const parts = [
        page.locator('header.rd-bar .rd-books'),
        page.locator('header.rd-bar .rd-where b'),
        page.locator('header.rd-bar .rd-tr'),
        john3.locator('.rd-heading'),
        // "About this book", and from Task 47 "About this chapter" on its line: docs/DESIGN.md section 19.6.
        john3.locator('.rd-about-control:not(.rd-chapter-control)'),
        john3.locator('.rd-chapter-control'),
        john3.getByRole('navigation', { name: 'Read with' }).getByRole('link').first(),
        page.locator('header.rd-bar .bar-menu'),
        ...(layout === 'wide' ? [john3.locator('.rd-label').first()] : []),
      ]
      const sizes = async () => Promise.all(parts.map((p) => px(p)))
      const standard = await sizes()
      for (const name of ['Large', 'Largest'] as const) {
        await selectSize(page, name)
        await expect.poll(() => px(paragraph(page))).toBe(TEXT_PX[layout][name])
        expect(await sizes()).toEqual(standard)
      }
    })

    test('the text size stays after a reload, in the storage with the key bible-text-size', async ({ page }) => {
      await openChapter(page, vp.size, 'john', 3)
      await selectSize(page, 'Large')
      expect(await page.evaluate((key) => localStorage.getItem(key), KEY)).toBe('large')
      await page.reload()
      await expect(chapter(page, 'john', 3)).toHaveAttribute('data-loaded', 'true')
      expect(await px(paragraph(page))).toBe(TEXT_PX[layout].Large)
      expect(await page.evaluate((key) => localStorage.getItem(key), KEY)).toBe('large')
      await menu(page).click()
      await expect(menuSizes(page).getByRole('button', { name: 'Large', exact: true })).toHaveAttribute('aria-pressed', 'true')
    })

    test('a wrong value in the storage gives "Standard"', async ({ page }) => {
      await page.addInitScript((key) => localStorage.setItem(key, 'huge'), KEY)
      await openChapter(page, vp.size, 'john', 3)
      expect(await px(paragraph(page))).toBe(TEXT_PX[layout].Standard)
      await expect(page.locator('.reading')).toHaveAttribute('data-text-size', 'standard')
    })

    test('the verse at the top stays at its place for each change between two sizes', async ({ page }) => {
      await openChapter(page, vp.size, 'john', 3)
      // John 3:16 near the top of the page, below the bar.
      const v16 = chapter(page, 'john', 3).locator('.chapter-body .vn[data-verse="16"]')
      await v16.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - 160))
      const topVerse = () =>
        page.evaluate((bar) => {
          for (const n of document.querySelectorAll<HTMLElement>('.rd-column section.rd-chapter .chapter-body .vn[data-verse]')) {
            const top = n.getBoundingClientRect().top
            if (top < bar) continue
            const s = n.closest<HTMLElement>('section.rd-chapter')!
            return { at: `${s.dataset.book} ${s.dataset.chapter}:${n.dataset.verse}`, top }
          }
          return null
        }, BAR_PX)
      // The six changes between two sizes.
      for (const name of ['Large', 'Largest', 'Standard', 'Largest', 'Large', 'Standard'] as const) {
        const before = (await topVerse())!
        expect(before).not.toBeNull()
        await selectSize(page, name)
        await expect.poll(() => px(paragraph(page))).toBe(TEXT_PX[layout][name])
        const at = before.at.split(/[ :]/)
        const after = await chapter(page, at[0], Number(at[1])).locator(`.chapter-body .vn[data-verse="${at[2]}"]`).evaluate((el) => el.getBoundingClientRect().top)
        expect(Math.abs(after - before.top), `${before.at} after the change to ${name}`).toBeLessThanOrEqual(2)
      }
    })
  })
}

test.describe('the text size, wide layout', () => {
  test('with "Largest", each label in the margin of John 3 is on the line of its verse number', async ({ page }) => {
    await page.addInitScript((key) => localStorage.setItem(key, 'largest'), KEY)
    await openChapter(page, WIDE, 'john', 3)
    const john3 = chapter(page, 'john', 3)
    await expect(john3).toHaveAttribute('data-labels-ready', 'true')
    expect(await px(paragraph(page))).toBe(27)
    const check = () =>
      john3.evaluate((s) => {
        const out: string[] = []
        let prevBottom = -Infinity
        for (const label of s.querySelectorAll<HTMLElement>('.rd-label')) {
          const v = label.querySelector('.rd-label-verse')!.textContent!.replace(/\D/g, '')
          const number = s.querySelector<HTMLElement>(`.chapter-body .vn[data-verse="${v}"]`)!
          const top = label.getBoundingClientRect().top
          const verse = number.getBoundingClientRect().top
          // On the line of its verse number, with the tolerance of e2e/links.spec.ts. Where two labels meet, the lower label is directly below the upper label.
          const onLine = Math.abs(top - verse) < 12
          const below = top >= prevBottom - 0.5 && top <= prevBottom + 3
          if (!onLine && !below) out.push(`verse ${v}: label ${top}, verse number ${verse}`)
          prevBottom = label.getBoundingClientRect().bottom
        }
        return out
      })
    expect(await john3.locator('.rd-label').count()).toBeGreaterThan(5)
    await expect.poll(check).toEqual([])
    // Also after a change of the text size on the page.
    await selectSize(page, 'Standard')
    await selectSize(page, 'Largest')
    await expect.poll(check).toEqual([])
  })

  test('at 900 by 800 px, the top bar of 2 Thessalonians 3 is one line, and no two items overlap', async ({ page }) => {
    await openChapter(page, { width: 900, height: 800 }, '2-thessalonians', 3)
    const r = await page.evaluate(() => {
      const box = (s: string) => {
        const b = document.querySelector(s)!.getBoundingClientRect()
        return { s, left: b.left, right: b.right, top: b.top, bottom: b.bottom }
      }
      return { bar: document.querySelector('.rd-bar')!.getBoundingClientRect().height, items: ['.rd-books', '.rd-where', '.rd-bar-rule', '.rd-tr', '.bar-menu'].map(box) }
    })
    expect(r.bar).toBe(BAR_PX)
    for (const [i, a] of r.items.entries()) {
      expect(a.top, a.s).toBeGreaterThanOrEqual(0)
      expect(a.bottom, a.s).toBeLessThanOrEqual(BAR_PX)
      if (i > 0) expect(a.left, `${a.s} after ${r.items[i - 1].s}`).toBeGreaterThanOrEqual(r.items[i - 1].right)
    }
    await expect(page.locator('.rd-where b')).toHaveText('2 Thessalonians')
    expect(await page.locator('.rd-where b').evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(false)
  })
})

// From Task 65, the menu panel has the row "Text size" in the two layouts: docs/DESIGN.md section 28.5.
for (const vp of VIEWPORTS) {
  const layout = layoutOf(vp.size)
  test.describe(`the row "Text size" of the menu panel, at ${vp.name}`, () => {
    test('"Menu" has the row "Text size"; a size changes the text, and the panel stays open', async ({ page }) => {
      await openChapter(page, vp.size, 'john', 3)
      await menu(page).click()
      const panel = menuPanel(page)
      await expect(panel.locator('.menu-size')).toContainText('Text size')
      // The order: "Echo links", "Text size", "Red letters" from Task 27, "Dark mode" from Task 45, "Study notes" from
      // Task 49, the line, the links.
      const order = await panel.evaluate((el) => [...el.children].map((c) => c.className))
      expect(order.slice(0, 6)).toEqual(['menu-row', 'menu-size', 'menu-row', 'menu-row', 'menu-row', 'menu-rule'])
      const sizes = menuSizes(page).getByRole('button')
      await expect(sizes).toHaveText(['Standard', 'Large', 'Largest'])
      await expect(sizes.nth(0)).toHaveAttribute('aria-pressed', 'true')
      await sizes.nth(1).click()
      expect(await px(paragraph(page))).toBe(TEXT_PX[layout].Large)
      await expect(panel).toBeVisible()
      await expect(sizes.nth(1)).toHaveAttribute('aria-pressed', 'true')
      await expect(sizes.nth(0)).toHaveAttribute('aria-pressed', 'false')
      await sizes.nth(2).click()
      expect(await px(paragraph(page))).toBe(TEXT_PX[layout].Largest)
      await expect(panel).toBeVisible()
      // The look: the selected size has the ink color, the weight 600, and a line of 2 px below its name.
      await expect(sizes.nth(2)).toHaveCSS('color', 'rgb(29, 29, 31)')
      await expect(sizes.nth(2)).toHaveCSS('font-weight', '600')
      await expect(sizes.nth(2).locator('span')).toHaveCSS('border-bottom-width', '2px')
      await expect(sizes.nth(2).locator('span')).toHaveCSS('border-bottom-color', 'rgb(29, 29, 31)')
      await expect(sizes.nth(0)).toHaveCSS('color', 'rgb(110, 110, 115)')
      await expect(sizes.nth(0)).toHaveCSS('font-weight', '500')
      // The words "Text size" are not a control.
      await expect(panel.locator('.menu-size').getByRole('button', { name: 'Text size' })).toHaveCount(0)
      // The same size again: nothing changes, and the panel stays open.
      await sizes.nth(2).click()
      expect(await px(paragraph(page))).toBe(TEXT_PX[layout].Largest)
      await expect(sizes.nth(2)).toHaveAttribute('aria-pressed', 'true')
      await expect(panel).toBeVisible()
    })

    test('the sizes are 36 px high or more, and work with the keyboard', async ({ page }) => {
      await openChapter(page, vp.size, 'john', 3)
      await menu(page).click()
      await expect(menuPanel(page).getByRole('button', { name: 'Echo links' })).toBeFocused()
      const sizes = menuSizes(page).getByRole('button')
      for (const b of await sizes.all()) {
        const box = (await b.boundingBox())!
        expect(box.height).toBeGreaterThanOrEqual(36)
        expect(box.width).toBeGreaterThanOrEqual(24)
        // The size of the words of a row: 16 px in the panel of the narrow layout, 15 px in the pop-up of the wide layout.
        await expect(b).toHaveCSS('font-size', layout === 'wide' ? '15px' : '16px')
      }
      await page.keyboard.press('Tab')
      await expect(sizes.nth(0)).toBeFocused()
      await page.keyboard.press('Tab')
      await expect(sizes.nth(1)).toBeFocused()
      await page.keyboard.press('Enter')
      expect(await px(paragraph(page))).toBe(TEXT_PX[layout].Large)
      await expect(menuPanel(page)).toBeVisible()
      await page.keyboard.press('Tab')
      await expect(sizes.nth(2)).toBeFocused()
      await page.keyboard.press('Space')
      expect(await px(paragraph(page))).toBe(TEXT_PX[layout].Largest)
      // The focus shows on a size, as on the other controls of the menu panel.
      expect(await sizes.nth(2).evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none')
    })
  })
}

/**
 * The row "Text size" in the pop-up of the wide layout, 340 px wide. docs/TASKS.md Task 65 step 6, docs/DESIGN.md
 * section 28.10 item 1: the words "Text size" and the three size names are complete on one line, with no overlap,
 * and each size name is a control of 36 px high or more and 24 px wide or more.
 */
for (const mode of ['light', 'dark'] as const) {
  test(`at 1440 by 900 px in the ${mode} mode, the row "Text size" of the pop-up is one line with each of the three sizes selected`, async ({ page }) => {
    await page.addInitScript((m) => localStorage.setItem('bible-dark-mode', m === 'dark' ? 'on' : 'off'), mode)
    await openChapter(page, WIDE, 'john', 3)
    expect(await page.evaluate(() => document.documentElement.getAttribute('data-mode'))).toBe(mode === 'dark' ? 'dark' : null)
    for (const name of ['Standard', 'Large', 'Largest'] as const) {
      await selectSize(page, name)
      await menu(page).click()
      await expect(menuPanel(page)).toBeVisible()
      const r = await menuPanel(page).evaluate((panel) => {
        const box = (e: Element) => {
          const b = e.getBoundingClientRect()
          return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, width: b.width, height: b.height }
        }
        // The number of lines of the words of an element with only text: the distinct tops of the boxes of its text.
        const lines = (e: Element) => {
          const range = document.createRange()
          range.selectNodeContents(e)
          return new Set([...range.getClientRects()].map((c) => Math.round(c.top))).size
        }
        const row = panel.querySelector('.menu-size')!
        const words = row.querySelector(':scope > span')!
        return {
          panel: box(panel),
          row: box(row),
          words: { text: words.textContent, lines: lines(words), cut: words.scrollWidth > words.clientWidth + 0.5, ...box(words) },
          // The text of a size name is in the span of its button.
          sizes: [...row.querySelectorAll('button')].map((b) => ({ text: b.textContent, lines: lines(b.querySelector('span')!), ...box(b) })),
        }
      })
      const label = `${name} selected, ${mode} mode`
      console.log(`Task 65 step 6, ${label}: ${JSON.stringify(r)}`)
      expect(r.panel.width, label).toBe(340)
      expect(r.row.height, label).toBe(44)
      expect(r.words.text, label).toBe('Text size')
      expect(r.words.lines, label).toBe(1)
      expect(r.words.cut, label).toBe(false)
      expect(r.sizes.map((s) => s.text), label).toEqual(['Standard', 'Large', 'Largest'])
      // One line: the words and the three size names are in the row, and the size names have the same top.
      for (const part of [r.words, ...r.sizes]) {
        expect(part.lines, `${label}: ${part.text}`).toBe(1)
        expect(part.top, `${label}: ${part.text}`).toBeGreaterThanOrEqual(r.row.top - 0.5)
        expect(part.bottom, `${label}: ${part.text}`).toBeLessThanOrEqual(r.row.bottom + 0.5)
        expect(part.left, `${label}: ${part.text}`).toBeGreaterThanOrEqual(r.panel.left)
        expect(part.right, `${label}: ${part.text}`).toBeLessThanOrEqual(r.panel.right)
      }
      for (const s of r.sizes) {
        expect(Math.abs(s.top - r.sizes[0].top), `${label}: ${s.text}`).toBeLessThanOrEqual(0.5)
        expect(s.height, `${label}: ${s.text}`).toBeGreaterThanOrEqual(36)
        expect(s.width, `${label}: ${s.text}`).toBeGreaterThanOrEqual(24)
      }
      // No overlap: from left to right, the words, "Standard", "Large", "Largest".
      const parts = [r.words, ...r.sizes]
      for (let i = 1; i < parts.length; i++) expect(parts[i].left, `${label}: ${parts[i].text} after ${parts[i - 1].text}`).toBeGreaterThanOrEqual(parts[i - 1].right - 0.5)
      await page.keyboard.press('Escape')
      await expect(menuPanel(page)).toBeHidden()
    }
  })
}

test.describe('the row "Text size" of the menu panel, narrow layout', () => {
  test('with "Largest" at 390 px and at 320 px wide, Psalm 23, Psalm 119, John 3, and Genesis 1 do not scroll sideways', async ({ page }) => {
    await page.addInitScript((key) => localStorage.setItem(key, 'largest'), KEY)
    for (const width of [390, 320]) {
      for (const [book, n] of [['psalms', 23], ['psalms', 119], ['john', 3], ['genesis', 1]] as const) {
        await openChapter(page, { width, height: 844 }, book, n)
        expect(await px(chapter(page, book, n).locator('.chapter-body p.tb').first())).toBe(24)
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${book} ${n} at ${width} px`).toBeLessThanOrEqual(width)
      }
    }
  })

  test('at 320 px wide, the row "Text size" is completely in the window', async ({ page }) => {
    for (const width of [390, 320]) {
      await openChapter(page, { width, height: 844 }, 'john', 3)
      await menu(page).click()
      const r = await menuPanel(page).evaluate((el) => {
        const row = el.querySelector('.menu-size')!
        return [row, ...row.querySelectorAll('span, button')].map((e) => {
          const b = e.getBoundingClientRect()
          return { left: b.left, right: b.right, cut: e.scrollWidth > e.clientWidth + 0.5 }
        })
      })
      for (const b of r) {
        expect(b.left).toBeGreaterThanOrEqual(0)
        expect(b.right).toBeLessThanOrEqual(width)
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })

  test('select "Largest" at 390 px, then a window of 1440 by 900 px: the paragraph is 27 px', async ({ page }) => {
    await openChapter(page, NARROW, 'john', 3)
    await selectSize(page, 'Largest')
    expect(await px(paragraph(page))).toBe(24)
    await page.setViewportSize(WIDE)
    await expect(page.locator('.app')).toHaveAttribute('data-layout', 'wide')
    expect(await px(paragraph(page))).toBe(27)
    expect(await listedSize(page)).toBe('Largest')
  })
})

test.describe('the wall', () => {
  for (const vp of VIEWPORTS) {
    test(`has no control with the words "Text size", at ${vp.name}`, async ({ page }) => {
      await page.setViewportSize(vp.size)
      await page.goto('./')
      await expect(page.locator('main.wall')).toHaveAttribute('data-ready', 'true')
      await expect(page.getByText('Text size')).toHaveCount(0)
      // From Task 65, the wall has "Menu" in the two layouts.
      await menu(page).click()
      await expect(page.locator('#menu-panel')).toBeVisible()
      await expect(page.getByText('Text size')).toHaveCount(0)
    })
  }
})

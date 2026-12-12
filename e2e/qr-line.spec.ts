/// <reference lib="dom" />
// The position of a line with the style qr: at the left, with the look of a q2 line. It is not at the right of the
// text column. docs/DESIGN.md section 30, docs/TASKS.md Task 68. The tests run with the Berean Standard Bible, at
// 1440 by 900 px and at 390 by 844 px. They measure the words that the reader sees.

import { expect, test, type Locator, type Page } from '@playwright/test'

const VIEWPORTS = [
  { name: '1440 by 900 px', size: { width: 1440, height: 900 } },
  { name: '390 by 844 px', size: { width: 390, height: 844 } },
] as const

const chapter = (page: Page, book: string, n: number) => page.locator(`section.rd-chapter[data-book="${book}"][data-chapter="${n}"]`)

async function openChapter(page: Page, size: { width: number; height: number }, book: string, n: number, translation = 'bsb', textSize = 'standard') {
  await page.addInitScript(
    ([t, s]) => {
      localStorage.setItem('bible-translation', t)
      localStorage.setItem('bible-text-size', s)
    },
    [translation, textSize],
  )
  await page.setViewportSize(size)
  await page.goto(`./#/book/${book}/${n}`)
  await expect(chapter(page, book, n)).toHaveAttribute('data-loaded', 'true')
  await page.evaluate(() => document.fonts.ready)
}

interface Line {
  left: number
  right: number
  top: number
  bottom: number
}

interface Measure {
  /** The lines of the words of the block, from the top. */
  lines: Line[]
  /** The box of the block. */
  box: Line
  /** The left side of the content of the block, after the padding: the place of a line with no indent. */
  contentLeft: number
  contentRight: number
  fontSize: number
  textAlign: string
}

/** The lines of the words of a text block, as the reader sees them, and the box of the block. */
function measure(block: Locator): Promise<Measure> {
  return block.evaluate((el) => {
    const range = document.createRange()
    range.selectNodeContents(el)
    const lines: { left: number; right: number; top: number; bottom: number }[] = []
    for (const r of range.getClientRects()) {
      if (r.width === 0) continue
      const line = lines.find((l) => Math.abs(l.top - r.top) < r.height / 2)
      if (line) {
        line.left = Math.min(line.left, r.left)
        line.right = Math.max(line.right, r.right)
      } else lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom })
    }
    lines.sort((a, b) => a.top - b.top)
    const b = el.getBoundingClientRect()
    const s = getComputedStyle(el)
    return {
      lines,
      box: { left: b.left, right: b.right, top: b.top, bottom: b.bottom },
      contentLeft: b.left + parseFloat(s.paddingLeft),
      contentRight: b.right - parseFloat(s.paddingRight),
      fontSize: parseFloat(s.fontSize),
      textAlign: s.textAlign,
    }
  })
}

/** The text block of the chapter with these words. */
const block = (page: Page, book: string, n: number, words: string) => chapter(page, book, n).locator('p.tb', { hasText: words })

/**
 * The look of a q2 line: the first line starts 2.8 em from the left side of the block (the indent of 3.8 em, less the
 * hang of 1 em), and each next line starts 3.8 em from it. The values of the CSS rule of q2: docs/DESIGN.md section 30.4.
 */
function expectQ2Look(m: Measure) {
  const blockLeft = m.box.left
  expect(m.textAlign).not.toBe('right')
  expect(m.textAlign).not.toBe('end')
  expect(Math.abs(m.lines[0].left - (blockLeft + 2.8 * m.fontSize))).toBeLessThanOrEqual(0.5)
  for (const line of m.lines.slice(1)) expect(Math.abs(line.left - (blockLeft + 3.8 * m.fontSize))).toBeLessThanOrEqual(0.5)
}

/** The block is the next line below the block before it: no space and no stanza break between. */
async function expectNextLine(qr: Locator) {
  const gap = await qr.evaluate((el) => {
    const prev = el.previousElementSibling!
    return { prevIsText: prev.matches('p.tb'), space: el.getBoundingClientRect().top - prev.getBoundingClientRect().bottom }
  })
  expect(gap.prevIsText).toBe(true)
  expect(Math.abs(gap.space)).toBeLessThanOrEqual(0.5)
}

for (const vp of VIEWPORTS) {
  test.describe(`a line with the style qr, Berean Standard Bible, ${vp.name}`, () => {
    test('Hosea 2:13: "declares the LORD." is the next line below "But Me she forgot,", at the left edge of "and went after her lovers."', async ({ page }) => {
      await openChapter(page, vp.size, 'hosea', 2)
      const qrs = chapter(page, 'hosea', 2).locator('p.tb-qr')
      await expect(qrs).toHaveCount(1)
      const qr = qrs.first()
      await expect(qr).toHaveText('declares the LORD.')
      // The block before is the line "But Me she forgot,” of verse 13.
      expect(await qr.evaluate((el) => el.previousElementSibling?.textContent?.trim())).toBe('But Me she forgot,”')
      await expectNextLine(qr)
      const m = await measure(qr)
      expect(m.lines).toHaveLength(1)
      const lovers = await measure(block(page, 'hosea', 2, 'and went after her lovers.').first())
      expect(Math.abs(m.lines[0].left - lovers.lines[0].left)).toBeLessThanOrEqual(0.5)
      expectQ2Look(m)
      // The line is not at the right of the text column.
      expect(m.contentRight - m.lines[0].right).toBeGreaterThan(m.fontSize * 4)
    })

    test('Amos 4: each "declares the LORD." after a q2 line starts at the left edge of that line, as the next line below it', async ({ page }) => {
      await openChapter(page, vp.size, 'amos', 4)
      const qrs = await chapter(page, 'amos', 4).locator('p.tb-qr').all()
      expect(qrs).toHaveLength(7)
      for (const qr of qrs) {
        const prev = qr.locator('xpath=preceding-sibling::*[1]')
        await expect(prev).toHaveClass(/\btb-q2\b/)
        await expectNextLine(qr)
        const m = await measure(qr)
        const before = await measure(prev)
        expect(Math.abs(m.lines[0].left - before.lines[0].left)).toBeLessThanOrEqual(0.5)
        expectQ2Look(m)
      }
    })

    test('Psalm 136:1: "His loving devotion endures forever." has the look of a q2 line, as the next line below verse 1', async ({ page }) => {
      await openChapter(page, vp.size, 'psalms', 136)
      const qrs = chapter(page, 'psalms', 136).locator('p.tb-qr')
      await expect(qrs).toHaveCount(26)
      const qr = qrs.first()
      await expect(qr).toHaveText('His loving devotion endures forever.')
      await expectNextLine(qr)
      const m = await measure(qr)
      expectQ2Look(m)
      await expect(qr.locator('xpath=preceding-sibling::*[1]')).toHaveClass(/\btb-q1\b/)
    })

    test('Deuteronomy 27:15: "And let all the people say, ‘Amen!’" after a list line has the look of a q2 line, as the next line below', async ({ page }) => {
      await openChapter(page, vp.size, 'deuteronomy', 27)
      const qrs = chapter(page, 'deuteronomy', 27).locator('p.tb-qr')
      await expect(qrs).toHaveCount(12)
      const qr = qrs.first()
      await expect(qr).toHaveText('And let all the people say, ‘Amen!’')
      await expect(qr.locator('xpath=preceding-sibling::*[1]')).toHaveClass(/\btb-li1\b/)
      await expectNextLine(qr)
      expectQ2Look(await measure(qr))
    })

    test('no line with the style qr is at the right in the four chapters: each has the look of a q2 line', async ({ page }) => {
      for (const [book, n] of [['hosea', 2], ['amos', 4], ['psalms', 136], ['deuteronomy', 27]] as const) {
        await openChapter(page, vp.size, book, n)
        for (const qr of await chapter(page, book, n).locator('p.tb-qr').all()) expectQ2Look(await measure(qr))
      }
    })

    test('Daniel 5:25: the line with the style pc is in the center, as before', async ({ page }) => {
      await openChapter(page, vp.size, 'daniel', 5)
      const pc = chapter(page, 'daniel', 5).locator('p.tb-pc')
      await expect(pc).toHaveText('MENE, MENE, TEKEL, PARSIN.')
      const m = await measure(pc)
      expect(m.textAlign).toBe('center')
      const middle = (m.lines[0].left + m.lines[0].right) / 2
      expect(Math.abs(middle - (m.contentLeft + m.contentRight) / 2)).toBeLessThanOrEqual(1)
    })
  })
}

test('at 390 by 844 px with the text size "Largest", a qr line of Psalm 136 that is too long for the column has the second-line indent of a q2 line', async ({ page }) => {
  await openChapter(page, { width: 390, height: 844 }, 'psalms', 136, 'bsb', 'largest')
  await expect(page.locator('.reading')).toHaveAttribute('data-text-size', 'largest')
  let wrapped = 0
  for (const qr of await chapter(page, 'psalms', 136).locator('p.tb-qr').all()) {
    const m = await measure(qr)
    expectQ2Look(m)
    if (m.lines.length > 1) wrapped++
  }
  expect(wrapped).toBeGreaterThan(0)
})

test('the King James Version and the World English Bible have no line with the style qr in Hosea 2, Amos 4, Psalm 136, and Deuteronomy 27', async ({ page }) => {
  for (const translation of ['kjv', 'web']) {
    for (const [book, n] of [['hosea', 2], ['amos', 4], ['psalms', 136], ['deuteronomy', 27]] as const) {
      await openChapter(page, { width: 1440, height: 900 }, book, n, translation)
      // A goto that changes only the hash does not load the page again, and the site reads the translation only when
      // the page loads. The reload runs the init script of this translation.
      await page.reload()
      await expect(chapter(page, book, n)).toHaveAttribute('data-loaded', 'true')
      await expect(page.getByRole('button', { name: /^Translation: / })).toHaveText(translation.toUpperCase())
      await expect(chapter(page, book, n).locator('p.tb').first()).toBeVisible()
      await expect(chapter(page, book, n).locator('p.tb-qr')).toHaveCount(0)
    }
  }
})

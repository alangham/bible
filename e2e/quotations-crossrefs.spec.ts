/// <reference lib="dom" />
// The Quotations page: the switch "Cross-references" and the line steps. docs/DESIGN.md section 24, docs/TASKS.md Task 59
// step 9 and Task 60 step 6.
// The axe checks of the page with the switch on are in a11y.spec.ts.

import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

const WIDE = { width: 1440, height: 900 }
const NARROW = { width: 390, height: 844 }

interface Pair {
  from: string
  to: string
  n: number
}
const crossrefs = JSON.parse(readFileSync(new URL('../public/data/crossref-pairs.json', import.meta.url), 'utf8')) as Pair[]
const books = JSON.parse(readFileSync(new URL('../public/data/books.json', import.meta.url), 'utf8')) as { id: string; name: string }[]
const nameOf = (id: string) => books.find((b) => b.id === id)!.name

async function openQuotations(page: Page, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport)
  await page.goto('./#/connections')
  await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
}

const crossrefSwitch = (page: Page) => page.getByRole('button', { name: 'Cross-references' })
const steps = (page: Page) => page.getByRole('radiogroup', { name: 'How many cross-reference lines' })
const step = (page: Page, name: string) => steps(page).getByRole('radio', { name, exact: true })
const meaning = (page: Page) => page.locator('.q-steps-meaning')

/** The six line steps of docs/DESIGN.md section 24.7: the name of each step and its count of lines. */
const STEPS = [
  ['37 lines, 50 links or more', 37],
  ['146 lines, 20 links or more', 146],
  ['247 lines, 10 links or more', 247],
  ['414 lines, 5 links or more', 414],
  ['574 lines, 3 links or more', 574],
  ['1,014 lines, 1 link or more', 1014],
] as const
const diagram = (page: Page) => page.getByRole('group', { name: 'Diagram of the quotation links between books' })

test.describe('Quotations page, cross-reference lines', () => {
  for (const [name, viewport] of [
    ['wide', WIDE],
    ['narrow', NARROW],
  ] as const) {
    test(`with the switch off: no cross-reference line, no line steps, and 129 quotation lines, ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'false')
      await expect(crossrefSwitch(page)).toHaveText('Cross-referencesOff')
      await expect(page.locator('.q-echo')).toHaveCount(0)
      await expect(page.locator('.q-steps')).toHaveCount(0)
      await expect(steps(page)).toHaveCount(0)
      await expect(page.getByRole('slider')).toHaveCount(0)
      await expect(page.getByText('Least links for a line')).toHaveCount(0)
      await expect(page.locator('.q-line')).toHaveCount(129)
      await expect(page.locator('.ref-foot')).toHaveText('From the Bible Quotation Database. A thicker line has more quotation links.')
    })

    test(`with the switch on: 247 cross-reference lines at 10, and each step selects its count, ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await crossrefSwitch(page).click()
      await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'true')
      await expect(crossrefSwitch(page)).toHaveText('Cross-referencesOn')
      await expect(page.getByRole('slider')).toHaveCount(0)
      await expect(steps(page).getByRole('radio')).toHaveCount(6)
      await expect(page.locator('.q-steps-step')).toHaveText(['3750+', '14620+', '24710+', '4145+', '5743+', '1,0141+'])
      await expect(step(page, '247 lines, 10 links or more')).toBeChecked()
      await expect(steps(page).locator('input:checked')).toHaveCount(1)
      await expect(page.locator('.q-echo')).toHaveCount(247)
      await expect(page.locator('.q-line')).toHaveCount(129)
      await expect(meaning(page)).toHaveText('247 lines: pairs of books with 10 links or more. 15 books have no cross-reference line at this setting.')
      await expect(page.locator('.ref-foot')).toHaveText(
        'From the Bible Quotation Database. A thicker line has more quotation links. Gray dashed lines are cross-references of OpenBible.info, with 20 votes or more. A line needs the number of links that the selected step shows.',
      )
      for (const [stepName, count] of STEPS) {
        await step(page, stepName).click()
        await expect(step(page, stepName)).toBeChecked()
        await expect(steps(page).locator('input:checked')).toHaveCount(1)
        await expect(page.locator('.q-echo')).toHaveCount(count)
        await expect(meaning(page)).toContainText(`${count.toLocaleString('en-US')} lines: pairs of books with`)
        await expect(page.locator('.q-line')).toHaveCount(129)
      }
      // At 1, each book has a cross-reference line, so the sentence has no second sentence about books.
      await expect(meaning(page)).toHaveText('1,014 lines: pairs of books with 1 link or more.')
      await expect(page.locator('.q-steps-none')).toHaveCount(0)
      // Each line is in the data file, with n at the limit or more, and it is gray and dashed.
      await step(page, '146 lines, 20 links or more').click()
      const lines = await page.locator('.q-echo').evaluateAll((els) =>
        els.map((e) => ({ from: e.getAttribute('data-from')!, to: e.getAttribute('data-to')!, n: Number(e.getAttribute('data-n')), dash: e.getAttribute('stroke-dasharray') })),
      )
      expect(lines.map(({ from, to, n }) => ({ from, to, n }))).toEqual(crossrefs.filter((p) => p.n >= 20))
      expect(new Set(lines.map((l) => l.dash))).toEqual(new Set(['3 3']))
      // The switch off removes the lines and the line steps.
      await crossrefSwitch(page).click()
      await expect(page.locator('.q-echo')).toHaveCount(0)
      await expect(steps(page)).toHaveCount(0)
    })

    test(`after a book is selected, the list has the group "Cross-references", ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await crossrefSwitch(page).click()
      if (name === 'narrow') await page.getByRole('combobox', { name: 'Select a book' }).selectOption('jude')
      else await diagram(page).getByRole('button', { name: 'Jude', exact: true }).click()
      const list = page.locator('.q-list')
      await expect(list.locator('h3')).toHaveText(['Books that it quotes', 'Books that quote it', 'Cross-references'])
      // Jude has no cross-reference line at 10.
      await expect(list.locator('h3').nth(2).locator('+ p')).toHaveText('None.')
      await step(page, '1,014 lines, 1 link or more').click()
      const others = crossrefs
        .filter((p) => p.from === 'jude' || p.to === 'jude')
        .map((p) => ({ id: p.from === 'jude' ? p.to : p.from, n: p.n }))
        .sort((x, y) => y.n - x.n || books.findIndex((b) => b.id === x.id) - books.findIndex((b) => b.id === y.id))
      const expected = others.map((x) => `${nameOf(x.id)}${x.n} ${x.n === 1 ? 'cross-reference link' : 'cross-reference links'}`)
      await expect(list.getByRole('list', { name: 'Books with cross-reference lines to Jude' }).getByRole('listitem')).toHaveText(expected)
      // The lines of Jude are bright, and the other cross-reference lines are dim.
      const on = await page.locator('.q-echo').evaluateAll((els) => els.map((e) => [e.getAttribute('data-on'), e.getAttribute('stroke-opacity'), e.getAttribute('data-from'), e.getAttribute('data-to')]))
      for (const [state, opacity, from, to] of on) {
        const mine = from === 'jude' || to === 'jude'
        expect(state).toBe(String(mine))
        expect(opacity).toBe(mine ? '0.7' : '0.03')
      }
      // A name with a cross-reference line to Jude keeps its color.
      for (const x of others) await expect(diagram(page).locator(`.q-book[data-book="${x.id}"]`)).toHaveAttribute('data-gray', 'false')
    })
  }

  test('the switch and the line steps work with the keyboard: one Tab stop, and the arrow keys wrap at the ends', async ({ page }) => {
    await openQuotations(page, WIDE)
    await crossrefSwitch(page).focus()
    await page.keyboard.press('Space')
    await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'true')
    await page.keyboard.press('Tab')
    await expect(step(page, '247 lines, 10 links or more')).toBeFocused()
    // The other steps are not stops of the Tab key: the next Tab leaves the group.
    await page.keyboard.press('Tab')
    await expect(steps(page).locator('input:focus')).toHaveCount(0)
    await page.keyboard.press('Shift+Tab')
    await expect(step(page, '247 lines, 10 links or more')).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(step(page, '414 lines, 5 links or more')).toBeFocused()
    await expect(step(page, '414 lines, 5 links or more')).toBeChecked()
    await expect(page.locator('.q-echo')).toHaveCount(414)
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await expect(step(page, '1,014 lines, 1 link or more')).toBeFocused()
    await expect(page.locator('.q-echo')).toHaveCount(1014)
    // At the end, the next step is the first step.
    await page.keyboard.press('ArrowRight')
    await expect(step(page, '37 lines, 50 links or more')).toBeFocused()
    await expect(step(page, '37 lines, 50 links or more')).toBeChecked()
    await expect(page.locator('.q-echo')).toHaveCount(37)
    // At the start, the previous step is the last step.
    await page.keyboard.press('ArrowLeft')
    await expect(step(page, '1,014 lines, 1 link or more')).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await expect(step(page, '574 lines, 3 links or more')).toBeFocused()
    await expect(page.locator('.q-echo')).toHaveCount(574)
    await expect(meaning(page)).toHaveText('574 lines: pairs of books with 3 links or more. 3 books have no cross-reference line at this setting.')
    await crossrefSwitch(page).focus()
    await page.keyboard.press('Enter')
    await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('.q-echo')).toHaveCount(0)
  })

  test('the switch and the line steps store nothing: a new visit has the switch off and the step of 247 lines', async ({ page }) => {
    await openQuotations(page, WIDE)
    await crossrefSwitch(page).click()
    await step(page, '574 lines, 3 links or more').click()
    await page.reload()
    await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
    await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'false')
    await crossrefSwitch(page).click()
    await expect(step(page, '247 lines, 10 links or more')).toBeChecked()
  })

  test('the bars: a taller bar has more lines, and the selected bar has a different color', async ({ page }) => {
    await openQuotations(page, WIDE)
    await crossrefSwitch(page).click()
    const heights = await page.locator('.q-steps-bar').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))
    expect(heights).toHaveLength(6)
    for (let i = 1; i < heights.length; i++) expect(heights[i]).toBeGreaterThan(heights[i - 1])
    // The largest bar is 4 + 56 px high, and the bar of 37 lines is 4 + 56 * sqrt(37 / 1014) px high.
    expect(heights[5]).toBeCloseTo(60, 0)
    expect(heights[0]).toBeCloseTo(4 + 56 * Math.sqrt(37 / 1014), 0)
    const colors = await page.locator('.q-steps-bar').evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundColor))
    expect(new Set(colors.filter((_, i) => i !== 2)).size).toBe(1)
    expect(colors[2]).not.toBe(colors[0])
  })

  test('in the narrow layout, the switch row and the line steps are above the list control, as wide as the column, and each step target is 24 px or more', async ({ page }) => {
    await openQuotations(page, NARROW)
    await crossrefSwitch(page).click()
    const box = async (selector: string) => (await page.locator(selector).first().boundingBox())!
    expect((await box('.q-switch')).y).toBeLessThan((await box('.q-steps')).y)
    expect((await box('.q-steps')).y).toBeLessThan((await box('.q-select')).y)
    // The row is as wide as the list control below it: the width of the column.
    expect(Math.abs((await box('.q-steps-row')).width - (await box('.q-select')).width)).toBeLessThanOrEqual(1)
    for (const b of await page.locator('.q-steps-step').all()) {
      const r = (await b.boundingBox())!
      expect(r.width).toBeGreaterThanOrEqual(24)
      expect(r.height).toBeGreaterThanOrEqual(24)
    }
    const widths = await page.evaluate(() => ({ page: document.documentElement.scrollWidth, screen: window.innerWidth }))
    expect(widths.page).toBeLessThanOrEqual(widths.screen)
  })

  test('the Sources page says that the Quotations page counts the OpenBible.info links for each pair of books', async ({ page }) => {
    await page.goto('./#/sources')
    await expect(page.locator('.credit-openbible')).toContainText('The Connections page also counts these links for each pair of books, the ones with 20 votes or more.')
  })
})

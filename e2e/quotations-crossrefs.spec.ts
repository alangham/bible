/// <reference lib="dom" />
// The Quotations page: the switch "Cross-references" and the slider. docs/DESIGN.md section 24, docs/TASKS.md Task 59 step 9.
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
  await page.goto('./#/quotations')
  await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
}

const crossrefSwitch = (page: Page) => page.getByRole('button', { name: 'Cross-references' })
const slider = (page: Page) => page.getByRole('slider', { name: 'Least links for a line' })
const diagram = (page: Page) => page.getByRole('group', { name: 'Diagram of the quotation links between books' })

test.describe('Quotations page, cross-reference lines', () => {
  for (const [name, viewport] of [
    ['wide', WIDE],
    ['narrow', NARROW],
  ] as const) {
    test(`with the switch off: no cross-reference line, no slider, and 129 quotation lines, ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'false')
      await expect(crossrefSwitch(page)).toHaveText('Cross-referencesOff')
      await expect(page.locator('.q-echo')).toHaveCount(0)
      await expect(page.locator('.q-limit')).toHaveCount(0)
      await expect(slider(page)).toHaveCount(0)
      await expect(page.locator('.q-line')).toHaveCount(129)
      await expect(page.locator('.ref-foot')).toHaveText('From the Bible Quotation Database. A thicker line has more quotation links.')
    })

    test(`with the switch on: 247 cross-reference lines at 10, and the count follows the slider, ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await crossrefSwitch(page).click()
      await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'true')
      await expect(crossrefSwitch(page)).toHaveText('Cross-referencesOn')
      await expect(slider(page)).toHaveValue('10')
      await expect(page.locator('.q-echo')).toHaveCount(247)
      await expect(page.locator('.q-line')).toHaveCount(129)
      await expect(page.locator('.q-limit-value')).toHaveText('10')
      await expect(page.locator('.q-limit-count')).toHaveText('247 lines. 15 books have no cross-reference line at this setting.')
      await expect(page.locator('.ref-foot')).toHaveText(
        'From the Bible Quotation Database. A thicker line has more quotation links. Gray dashed lines are cross-references of OpenBible.info, with 20 votes or more. A line needs the number of links that the slider shows.',
      )
      for (const [limit, count] of [
        [3, 574],
        [1, 1014],
        [50, 37],
      ] as const) {
        await slider(page).fill(String(limit))
        await expect(page.locator('.q-echo')).toHaveCount(count)
        await expect(page.locator('.q-limit-value')).toHaveText(String(limit))
        await expect(page.locator('.q-limit-count')).toContainText(`${count} lines`)
        await expect(page.locator('.q-line')).toHaveCount(129)
      }
      // At 1, each book has a cross-reference line, so the row has no sentence about books.
      await slider(page).fill('1')
      await expect(page.locator('.q-limit-count')).toHaveText('1014 lines')
      await expect(page.locator('.q-limit-none')).toHaveCount(0)
      // Each line is in the data file, with n at the limit or more, and it is gray and dashed.
      await slider(page).fill('20')
      const lines = await page.locator('.q-echo').evaluateAll((els) =>
        els.map((e) => ({ from: e.getAttribute('data-from')!, to: e.getAttribute('data-to')!, n: Number(e.getAttribute('data-n')), dash: e.getAttribute('stroke-dasharray') })),
      )
      expect(lines.map(({ from, to, n }) => ({ from, to, n }))).toEqual(crossrefs.filter((p) => p.n >= 20))
      expect(new Set(lines.map((l) => l.dash))).toEqual(new Set(['3 3']))
      // The switch off removes the lines and the slider.
      await crossrefSwitch(page).click()
      await expect(page.locator('.q-echo')).toHaveCount(0)
      await expect(slider(page)).toHaveCount(0)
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
      await slider(page).fill('1')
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

  test('the switch and the slider work with the keyboard', async ({ page }) => {
    await openQuotations(page, WIDE)
    await crossrefSwitch(page).focus()
    await page.keyboard.press('Space')
    await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'true')
    await page.keyboard.press('Tab')
    await expect(slider(page)).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(slider(page)).toHaveValue('11')
    await expect(page.locator('.q-echo')).toHaveCount(crossrefs.filter((p) => p.n >= 11).length)
    await expect(page.locator('.q-limit-count')).toContainText(`${crossrefs.filter((p) => p.n >= 11).length} lines`)
    await page.keyboard.press('Home')
    await expect(slider(page)).toHaveValue('1')
    await expect(page.locator('.q-echo')).toHaveCount(1014)
    await page.keyboard.press('End')
    await expect(slider(page)).toHaveValue('50')
    await expect(page.locator('.q-echo')).toHaveCount(37)
    await crossrefSwitch(page).focus()
    await page.keyboard.press('Enter')
    await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('.q-echo')).toHaveCount(0)
  })

  test('the switch and the slider store nothing: a new visit has the switch off and the slider at 10', async ({ page }) => {
    await openQuotations(page, WIDE)
    await crossrefSwitch(page).click()
    await slider(page).fill('3')
    await page.reload()
    await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
    await expect(crossrefSwitch(page)).toHaveAttribute('aria-pressed', 'false')
    await crossrefSwitch(page).click()
    await expect(slider(page)).toHaveValue('10')
  })

  test('in the narrow layout, the switch row and the slider row are above the list control, and the slider target is 24 px high or more', async ({ page }) => {
    await openQuotations(page, NARROW)
    await crossrefSwitch(page).click()
    const top = async (selector: string) => (await page.locator(selector).boundingBox())!.y
    expect(await top('.q-switch')).toBeLessThan(await top('.q-limit'))
    expect(await top('.q-limit')).toBeLessThan(await top('.q-select'))
    expect((await slider(page).boundingBox())!.height).toBeGreaterThanOrEqual(24)
    const widths = await page.evaluate(() => ({ page: document.documentElement.scrollWidth, screen: window.innerWidth }))
    expect(widths.page).toBeLessThanOrEqual(widths.screen)
  })

  test('the Sources page says that the Quotations page counts the OpenBible.info links for each pair of books', async ({ page }) => {
    await page.goto('./#/sources')
    await expect(page.locator('.credit-openbible')).toContainText('The Quotations page also counts these links for each pair of books, the ones with 20 votes or more.')
  })
})

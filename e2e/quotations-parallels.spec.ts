/// <reference lib="dom" />
// The Quotations page: the switch "Parallel passages" and its line steps. docs/DESIGN.md section 25, docs/TASKS.md
// Task 62 steps 9 and 10.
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
const parallels = JSON.parse(readFileSync(new URL('../public/data/parallel-pairs.json', import.meta.url), 'utf8')) as Pair[]
const books = JSON.parse(readFileSync(new URL('../public/data/books.json', import.meta.url), 'utf8')) as { id: string; name: string }[]
const nameOf = (id: string) => books.find((b) => b.id === id)!.name

async function openQuotations(page: Page, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport)
  await page.goto('./#/connections')
  await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
}

const crossrefSwitch = (page: Page) => page.getByRole('button', { name: 'Cross-references' })
const parallelSwitch = (page: Page) => page.getByRole('button', { name: 'Parallel passages' })
const crossrefSteps = (page: Page) => page.getByRole('radiogroup', { name: 'How many cross-reference lines' })
const steps = (page: Page) => page.getByRole('radiogroup', { name: 'How many parallel lines' })
const step = (page: Page, name: string) => steps(page).getByRole('radio', { name, exact: true })
/** The sentence below the row of the parallel steps: the last .q-steps on the page. */
const meaning = (page: Page) => page.locator('.q-steps').last().locator('.q-steps-meaning')
const diagram = (page: Page) => page.getByRole('group', { name: 'Diagram of the quotation links between books' })

/** The five line steps of docs/DESIGN.md section 25.3 rule 8: the name of each step and its count of lines. */
const STEPS = [
  ['25 lines, 10 passages or more', 25],
  ['37 lines, 5 passages or more', 37],
  ['85 lines, 3 passages or more', 85],
  ['136 lines, 2 passages or more', 136],
  ['241 lines, 1 passage or more', 241],
] as const

const FOOT = 'From the Bible Quotation Database. A thicker line has more quotation links.'
const FOOT_CROSSREF = ' Gray dashed lines are cross-references of OpenBible.info, with 20 votes or more. A line needs the number of links that the selected step shows.'
const FOOT_PARALLEL = ' Solid blue lines are parallel passages of the UBS Parallel Passages Database, CC BY-SA 4.0. A line needs the number of passages that the selected step shows.'

test.describe('Quotations page, parallel lines', () => {
  for (const [name, viewport] of [
    ['wide', WIDE],
    ['narrow', NARROW],
  ] as const) {
    test(`with both switches off: no gray line, no parallel line, and 129 quotation lines, ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await expect(parallelSwitch(page)).toHaveAttribute('aria-pressed', 'false')
      await expect(parallelSwitch(page)).toHaveText('Parallel passagesOff')
      await expect(page.locator('.q-echo')).toHaveCount(0)
      await expect(page.locator('.q-parallel')).toHaveCount(0)
      await expect(page.locator('.q-steps')).toHaveCount(0)
      await expect(page.locator('.q-line')).toHaveCount(129)
      await expect(page.locator('.ref-foot')).toHaveText(FOOT)
      await expect(page.locator('.ref-lead')).toContainText(
        'Switch on Parallel passages to see where two books of the same testament tell the same account or give the same words. A parallel passage is not a quotation.',
      )
    })

    test(`with only "Parallel passages" on: 85 lines at 3, and each step selects its count, ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await parallelSwitch(page).click()
      await expect(parallelSwitch(page)).toHaveAttribute('aria-pressed', 'true')
      await expect(parallelSwitch(page)).toHaveText('Parallel passagesOn')
      await expect(crossrefSteps(page)).toHaveCount(0)
      await expect(steps(page).getByRole('radio')).toHaveCount(5)
      await expect(page.locator('.q-steps-step')).toHaveText(['2510+', '375+', '853+', '1362+', '2411+'])
      await expect(step(page, '85 lines, 3 passages or more')).toBeChecked()
      await expect(page.locator('.q-parallel')).toHaveCount(85)
      await expect(page.locator('.q-echo')).toHaveCount(0)
      await expect(page.locator('.q-line')).toHaveCount(129)
      await expect(meaning(page)).toHaveText('85 lines: pairs of books with 3 passages or more. 23 books have no parallel line at this setting.')
      await expect(page.locator('.ref-foot')).toHaveText(FOOT + FOOT_PARALLEL)
      for (const [stepName, count] of STEPS) {
        await step(page, stepName).click()
        await expect(step(page, stepName)).toBeChecked()
        await expect(steps(page).locator('input:checked')).toHaveCount(1)
        await expect(page.locator('.q-parallel')).toHaveCount(count)
        await expect(page.locator('.q-line')).toHaveCount(129)
      }
      await expect(meaning(page)).toHaveText('241 lines: pairs of books with 1 passage or more. 15 books have no parallel line at this setting.')
      // Each line is in the data file, with n at the limit or more. It is solid, in the color --parallel-line.
      await step(page, '37 lines, 5 passages or more').click()
      const lines = await page.locator('.q-parallel').evaluateAll((els) =>
        els.map((e) => ({ from: e.getAttribute('data-from')!, to: e.getAttribute('data-to')!, n: Number(e.getAttribute('data-n')), dash: e.getAttribute('stroke-dasharray'), stroke: e.getAttribute('stroke') })),
      )
      expect(lines.map(({ from, to, n }) => ({ from, to, n }))).toEqual(parallels.filter((p) => p.n >= 5))
      expect(new Set(lines.map((l) => l.dash))).toEqual(new Set([null]))
      expect(new Set(lines.map((l) => l.stroke))).toEqual(new Set(['var(--parallel-line)']))
      // The switch off removes the lines and the line steps.
      await parallelSwitch(page).click()
      await expect(page.locator('.q-parallel')).toHaveCount(0)
      await expect(steps(page)).toHaveCount(0)
    })

    test(`with both switches on: 247 gray lines and 85 parallel lines, and a step of one kind does not change the other, ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await crossrefSwitch(page).click()
      await parallelSwitch(page).click()
      await expect(page.locator('.q-echo')).toHaveCount(247)
      await expect(page.locator('.q-parallel')).toHaveCount(85)
      await expect(page.locator('.q-line')).toHaveCount(129)
      await expect(page.locator('.ref-foot')).toHaveText(FOOT + FOOT_CROSSREF + FOOT_PARALLEL)
      await crossrefSteps(page).getByRole('radio', { name: '1,014 lines, 1 link or more', exact: true }).click()
      await expect(page.locator('.q-echo')).toHaveCount(1014)
      await expect(page.locator('.q-parallel')).toHaveCount(85)
      await step(page, '25 lines, 10 passages or more').click()
      await expect(page.locator('.q-parallel')).toHaveCount(25)
      await expect(page.locator('.q-echo')).toHaveCount(1014)
      // The order of drawing: gray lines, then parallel lines, then quotation lines.
      const order = await diagram(page).evaluate((svg) => {
        const paths = [...svg.querySelectorAll('path.q-echo, path.q-parallel, path.q-line')]
        const last = (c: string) => paths.map((p) => p.classList.contains(c)).lastIndexOf(true)
        const first = (c: string) => paths.findIndex((p) => p.classList.contains(c))
        return { echoLast: last('q-echo'), parallelFirst: first('q-parallel'), parallelLast: last('q-parallel'), lineFirst: first('q-line') }
      })
      expect(order.echoLast).toBeLessThan(order.parallelFirst)
      expect(order.parallelLast).toBeLessThan(order.lineFirst)
    })

    test(`after a book is selected with both switches on, the list has "Cross-references" and then "Parallel passages", ${name} layout`, async ({ page }) => {
      await openQuotations(page, viewport)
      await crossrefSwitch(page).click()
      await parallelSwitch(page).click()
      if (name === 'narrow') await page.getByRole('combobox', { name: 'Select a book' }).selectOption('2-chronicles')
      else await diagram(page).getByRole('button', { name: '2 Chronicles', exact: true }).click()
      const list = page.locator('.q-list')
      await expect(list.locator('h3')).toHaveText(['Books that it quotes', 'Books that quote it', 'Cross-references', 'Parallel passages'])
      const others = parallels
        .filter((p) => (p.from === '2-chronicles' || p.to === '2-chronicles') && p.n >= 3)
        .map((p) => ({ id: p.from === '2-chronicles' ? p.to : p.from, n: p.n }))
        .sort((x, y) => y.n - x.n || books.findIndex((b) => b.id === x.id) - books.findIndex((b) => b.id === y.id))
      expect(others[0]).toEqual({ id: '1-kings', n: 215 })
      const expected = others.map((x) => `${nameOf(x.id)}${x.n} ${x.n === 1 ? 'passage' : 'passages'}`)
      await expect(list.getByRole('list', { name: 'Books with parallel lines to 2 Chronicles' }).getByRole('listitem')).toHaveText(expected)
      // The parallel lines of 2 Chronicles are bright, and the other parallel lines are dim.
      const on = await page.locator('.q-parallel').evaluateAll((els) => els.map((e) => [e.getAttribute('data-on'), e.getAttribute('stroke-opacity'), e.getAttribute('data-from'), e.getAttribute('data-to')]))
      for (const [state, opacity, from, to] of on) {
        const mine = from === '2-chronicles' || to === '2-chronicles'
        expect(state).toBe(String(mine))
        expect(opacity).toBe(mine ? '0.9' : '0.04')
      }
      // A name with a parallel line to 2 Chronicles keeps its color.
      for (const x of others) await expect(diagram(page).locator(`.q-book[data-book="${x.id}"]`)).toHaveAttribute('data-gray', 'false')
    })
  }

  test('the line steps of the parallel lines work with the keyboard: the arrow keys move the selection and wrap at the ends', async ({ page }) => {
    await openQuotations(page, WIDE)
    await parallelSwitch(page).focus()
    await page.keyboard.press('Space')
    await expect(parallelSwitch(page)).toHaveAttribute('aria-pressed', 'true')
    await page.keyboard.press('Tab')
    await expect(step(page, '85 lines, 3 passages or more')).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(step(page, '136 lines, 2 passages or more')).toBeChecked()
    await page.keyboard.press('ArrowRight')
    await expect(step(page, '241 lines, 1 passage or more')).toBeFocused()
    await expect(page.locator('.q-parallel')).toHaveCount(241)
    // At the end, the next step is the first step.
    await page.keyboard.press('ArrowRight')
    await expect(step(page, '25 lines, 10 passages or more')).toBeFocused()
    await expect(step(page, '25 lines, 10 passages or more')).toBeChecked()
    await expect(page.locator('.q-parallel')).toHaveCount(25)
    // At the start, the previous step is the last step.
    await page.keyboard.press('ArrowLeft')
    await expect(step(page, '241 lines, 1 passage or more')).toBeFocused()
    await expect(page.locator('.q-parallel')).toHaveCount(241)
  })

  test('the switch stores nothing: a new visit has the switch off and the step of 85 lines', async ({ page }) => {
    await openQuotations(page, WIDE)
    await parallelSwitch(page).click()
    await step(page, '241 lines, 1 passage or more').click()
    await page.reload()
    await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
    await expect(parallelSwitch(page)).toHaveAttribute('aria-pressed', 'false')
    await parallelSwitch(page).click()
    await expect(step(page, '85 lines, 3 passages or more')).toBeChecked()
  })

  test('the Sources page has the section "Parallel passages" with the credit and the two links', async ({ page }) => {
    await page.goto('./#/sources')
    const section = page.locator('section[aria-labelledby="sources-parallels"]')
    await expect(section.getByRole('heading', { level: 2 })).toHaveText('Parallel passages')
    await expect(section).toContainText('UBS Parallel Passage Database, © 2023 United Bible Societies.')
    await expect(section).toContainText('This site counts the passages of each pair of books of one testament. It uses no text and no match numbers of the database.')
    await expect(section.getByRole('link', { name: 'UBS Parallel Passage Database' })).toHaveAttribute('href', 'https://github.com/ubsicap/ubs-open-license/tree/main/parallel%20passages')
    await expect(section.getByRole('link', { name: 'CC BY-SA 4.0' })).toHaveAttribute('href', 'https://creativecommons.org/licenses/by-sa/4.0/')
  })
})

/// <reference lib="dom" />
// The Reference section: the top bar, the quotation diagram, and the Sources page.
// docs/DESIGN.md section 7.8, docs/TASKS.md Task 15 step 11.
// The axe-core checks of the two pages at the two sizes are in a11y.spec.ts.

import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

const WIDE = { width: 1440, height: 900 }
const NARROW = { width: 390, height: 844 }

interface Pair {
  from: string
  to: string
  n: number
}
const pairs = JSON.parse(readFileSync(new URL('../public/data/quotation-pairs.json', import.meta.url), 'utf8')) as Pair[]
const books = JSON.parse(readFileSync(new URL('../public/data/books.json', import.meta.url), 'utf8')) as { id: string; name: string }[]
const nameOf = (id: string) => books.find((b) => b.id === id)!.name

async function openQuotations(page: Page, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport)
  await page.goto('./#/connections')
  await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
}

const diagram = (page: Page) => page.getByRole('group', { name: 'Diagram of the quotation links between books' })

/** The rows of a list as "Name n", from the data file. Most links first; the order of a tie is not tested. */
function rows(items: Pair[], key: 'from' | 'to') {
  return items.map((p) => `${nameOf(p[key])} ${p.n}`).sort()
}

test.describe('Reference section', () => {
  test('the three links in the menu panel of the wall open the three pages', async ({ page }) => {
    await page.setViewportSize(WIDE)
    for (const [name, hash, heading] of [
      ['Timeline', '#/timeline', /timeline/i],
      ['Connections', '#/connections', /connections/i],
      ['Sources', '#/sources', /sources/i],
    ] as const) {
      await page.goto('./')
      // From Task 65, the links are in the menu panel. docs/DESIGN.md section 28.4.
      await page.getByRole('button', { name: 'Menu', exact: true }).click()
      const links = page.getByRole('navigation', { name: 'Reference' }).getByRole('link')
      await expect(links).toHaveText(['Timeline', 'Connections', 'Sources'])
      await links.filter({ hasText: name }).click()
      await expect(page).toHaveURL(new RegExp(`${hash}$`))
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    }
  })

  test('the old address #/quotations opens the page "Connections" at #/connections, and "Back" does not return to it', async ({ page }) => {
    // docs/DESIGN.md section 26.5, docs/TASKS.md Task 63b.
    await page.setViewportSize(WIDE)
    await page.goto('./#/timeline')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Timeline')
    await page.goto('./#/quotations')
    await expect(page).toHaveURL(/#\/connections$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Connections')
    await expect(page).toHaveTitle('Connections · Bible Wall')
    await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
    await page.goBack()
    await expect(page).toHaveURL(/#\/timeline$/)
  })

  test('a first load at the old address #/quotations opens the page "Connections" at #/connections', async ({ page }) => {
    // docs/DESIGN.md section 26.5: an old bookmark or a link from a different site.
    await page.setViewportSize(WIDE)
    await page.goto('./#/quotations')
    await expect(page).toHaveURL(/#\/connections$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Connections')
    await expect(page).toHaveTitle('Connections · Bible Wall')
    await expect(page.locator('.q-layout')).toHaveAttribute('data-ready', 'true')
    // "Back" leaves the site: the page before is the blank page of the test browser, not #/quotations.
    await page.goBack()
    expect(page.url()).toBe('about:blank')
  })

  // From Task 66, the three pages are in the menu panel, and the row of the current page has the check mark: docs/DESIGN.md section 28.6.
  test('the top bar of a Reference page has "Books" and "Menu", and the menu panel marks the current page', async ({ page }) => {
    for (const viewport of [WIDE, NARROW]) {
      await openQuotations(page, viewport)
      const bar = page.locator('.ref-bar')
      await expect(bar.getByRole('link')).toHaveText(['‹ Books'])
      await bar.getByRole('button', { name: 'Menu', exact: true }).click()
      const rows = page.locator('#menu-panel').getByRole('navigation', { name: 'Reference' }).getByRole('link')
      await expect(rows).toHaveText(['Timeline', 'Connections', 'Sources'])
      const current = rows.filter({ hasText: 'Connections' })
      await expect(current).toHaveAttribute('aria-current', 'page')
      await expect(current).toHaveCSS('font-weight', '600')
      await expect(current.locator('svg.tr-check path')).toHaveCount(1)
      await expect(rows.filter({ hasText: 'Sources' })).not.toHaveAttribute('aria-current', 'page')
      await page.keyboard.press('Escape')
      const widths = await page.evaluate(() => ({ page: document.documentElement.scrollWidth, screen: window.innerWidth }))
      expect(widths.page).toBeLessThanOrEqual(widths.screen)
    }
    await page.locator('.ref-bar').getByRole('link', { name: 'Books' }).click()
    await expect(page).toHaveURL(/#\/$/)
  })

  test('the diagram has 66 book controls in Bible order, and one line for each pair of books', async ({ page }) => {
    await openQuotations(page, WIDE)
    const controls = diagram(page).getByRole('button')
    await expect(controls).toHaveCount(66)
    expect(await controls.evaluateAll((els) => els.map((e) => e.getAttribute('data-book')))).toEqual(books.map((b) => b.id))
    await expect(page.locator('.q-line')).toHaveCount(pairs.length)
    // Three steps of thickness: 1 or 2 links, 3 to 9 links, and 10 links or more.
    const widths = await page.locator('.q-line').evaluateAll((els) => els.map((e) => [Number(e.getAttribute('data-n')), Number(e.getAttribute('stroke-width'))]))
    const step = (n: number) => (n >= 10 ? 2 : n >= 3 ? 1 : 0)
    for (const [n, w] of widths) expect(w).toBe([1.1, 2.1, 3.6][step(n)])
    // Each name is in the color of its group: Law, #C2255C. From Task 44, the attribute has the name of the color, so the test reads the color that the page shows.
    await expect(diagram(page).getByRole('button', { name: 'Genesis', exact: true }).locator('text')).toHaveCSS('fill', 'rgb(194, 37, 92)')
  })

  test('with Romans selected, the list has the books and counts of quotation-pairs.json, and the other lines are dim', async ({ page }) => {
    await openQuotations(page, WIDE)
    const romans = diagram(page).getByRole('button', { name: 'Romans', exact: true })
    await romans.click()
    await expect(romans).toHaveAttribute('aria-pressed', 'true')
    const quotes = page.getByRole('list', { name: 'Books that Romans quotes' }).getByRole('listitem')
    const shown = (await quotes.evaluateAll((els) => els.map((li) => `${li.querySelector('button')!.textContent} ${li.querySelector('span')!.firstChild!.textContent}`))).sort()
    expect(shown).toEqual(rows(pairs.filter((p) => p.from === 'romans'), 'to'))
    const counts = (await quotes.evaluateAll((els) => els.map((li) => Number(li.querySelector('span')!.firstChild!.textContent))))
    expect(counts).toEqual([...counts].sort((a, b) => b - a))
    // No New Testament book quotes Romans in the data: the second list says "None.".
    expect(pairs.filter((p) => p.to === 'romans')).toHaveLength(0)
    await expect(page.locator('.q-list .q-none')).toHaveText('None.')
    // The lines of Romans are bright, and the other lines are dim.
    const on = await page.locator('.q-line[data-on="true"]').evaluateAll((els) => els.map((e) => `${e.getAttribute('data-from')}>${e.getAttribute('data-to')}`))
    expect(on.sort()).toEqual(pairs.filter((p) => p.from === 'romans' || p.to === 'romans').map((p) => `${p.from}>${p.to}`).sort())
    // A name with no line to Romans is gray at full opacity. A name with a line keeps its group color.
    const linked = new Set(pairs.flatMap((p) => (p.from === 'romans' ? [p.to] : p.to === 'romans' ? [p.from] : [])))
    const names = await diagram(page)
      .getByRole('button')
      .evaluateAll((els) => els.map((g) => ({ id: g.getAttribute('data-book')!, fill: getComputedStyle(g.querySelector('text')!).fill, opacity: getComputedStyle(g.querySelector('text')!).fillOpacity })))
    for (const n of names) {
      expect(n.opacity).toBe('1')
      // The gray is #6E6E73, the name --quote-name-dim from Task 44.
      if (n.id === 'romans' || linked.has(n.id)) expect(n.fill).not.toBe('rgb(110, 110, 115)')
      else expect(n.fill).toBe('rgb(110, 110, 115)')
    }
    // Select it again to clear.
    await romans.click()
    await expect(romans).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('.q-list')).toHaveCount(0)
    await expect(page.locator('.q-line[data-on="false"]')).toHaveCount(0)
  })

  test('the list of Isaiah has the books that quote it, a book in the list selects that book, and "Open" opens the book', async ({ page }) => {
    await openQuotations(page, WIDE)
    await diagram(page).getByRole('button', { name: 'Isaiah', exact: true }).focus()
    await page.keyboard.press('Enter')
    const quotedBy = page.getByRole('list', { name: 'Books that quote Isaiah' }).getByRole('listitem')
    const shown = (await quotedBy.evaluateAll((els) => els.map((li) => `${li.querySelector('button')!.textContent} ${li.querySelector('span')!.firstChild!.textContent}`))).sort()
    expect(shown).toEqual(rows(pairs.filter((p) => p.to === 'isaiah'), 'from'))
    await page.getByRole('list', { name: 'Books that quote Isaiah' }).getByRole('button', { name: 'Matthew' }).click()
    await expect(page.locator('.q-list h2')).toHaveText('Matthew')
    await expect(page.locator('.q-list h2')).toBeFocused()
    await expect(diagram(page).getByRole('button', { name: 'Matthew', exact: true })).toHaveAttribute('aria-pressed', 'true')
    await page.getByRole('link', { name: 'Open Matthew' }).click()
    // The reading page opens chapter 1 and puts it in the address.
    await expect(page).toHaveURL(/#\/book\/matthew(\/1)?$/)
  })

  test('in the narrow layout, the list control above the diagram selects a book', async ({ page }) => {
    await openQuotations(page, NARROW)
    const select = page.getByRole('combobox', { name: 'Select a book' })
    await expect(select).toBeVisible()
    const box = (await select.boundingBox())!
    expect(box.y).toBeLessThan((await diagram(page).boundingBox())!.y)
    await select.selectOption('hebrews')
    await expect(page.locator('.q-list h2')).toHaveText('Hebrews')
    await expect(diagram(page).getByRole('button', { name: 'Hebrews', exact: true })).toHaveAttribute('aria-pressed', 'true')
    await select.selectOption('')
    await expect(page.locator('.q-list')).toHaveCount(0)
    // In the wide layout, the names are big enough, and there is no list control.
    await openQuotations(page, WIDE)
    await expect(page.getByRole('combobox', { name: 'Select a book' })).toHaveCount(0)
  })

  test('no book name is cut at the edge of the diagram or of the screen', async ({ page }) => {
    for (const viewport of [{ width: 320, height: 640 }, NARROW, { width: 899, height: 900 }, WIDE]) {
      await openQuotations(page, viewport)
      const room = await diagram(page).evaluate((svg) => {
        const s = svg.getBoundingClientRect()
        return Math.min(
          ...[...svg.querySelectorAll('.q-book text')].map((t) => {
            const r = t.getBoundingClientRect()
            return Math.min(r.left - s.left, s.right - r.right, r.top - s.top, s.bottom - r.bottom, r.left, window.innerWidth - r.right)
          }),
        )
      })
      expect(room, `width ${viewport.width}`).toBeGreaterThanOrEqual(0)
    }
  })

  test('the first sentence names the two Testaments, and the line below the diagram names the source', async ({ page }) => {
    await openQuotations(page, WIDE)
    await expect(page.locator('.ref-lead')).toHaveText(/^Which books of the New Testament quote which books of the Old Testament\. /)
    await expect(page.locator('.ref-foot')).toHaveText('From the Bible Quotation Database. A thicker line has more quotation links.')
  })

  test('the Sources page has the top bar, a column of 700 px at most, and the new sentence about the introductions', async ({ page }) => {
    for (const viewport of [WIDE, NARROW]) {
      await page.setViewportSize(viewport)
      await page.goto('./#/sources')
      await page.locator('.ref-bar').getByRole('button', { name: 'Menu', exact: true }).click()
      await expect(page.locator('#menu-panel').getByRole('link', { name: 'Sources' })).toHaveAttribute('aria-current', 'page')
      await page.keyboard.press('Escape')
      await expect(page.getByRole('link', { name: 'Back to the table' })).toHaveCount(0)
      await expect(page.getByText('The introductions of the books use facts from these sources.')).toBeVisible()
      await expect(page.getByText('book covers')).toHaveCount(0)
      for (const section of await page.locator('.sources-page > section').all()) expect((await section.boundingBox())!.width).toBeLessThanOrEqual(700)
      await expect(page.getByRole('heading', { level: 2 }).first()).toHaveCSS('font-family', /^Inrond/)
    }
  })
})

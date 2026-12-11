/// <reference lib="dom" />
// The top bar of the wall and of the reading page, the translation list, and "Menu".
// docs/DESIGN.md section 9, docs/TASKS.md Task 22 step 14. From Task 65, "Menu" is at the right of the bar of the
// wall and of the reading page in the two layouts: docs/DESIGN.md section 28. From Task 66, it is also on the pages of
// the Reference section: docs/DESIGN.md section 28.6. The selection of the translation and
// the verse at the top of the page are in translation.spec.ts. The axe-core checks are in a11y.spec.ts.

import { readFileSync } from 'node:fs'
import { expect, test, type Locator, type Page } from '@playwright/test'

const WIDE = { width: 1440, height: 900 }
const NARROW = { width: 390, height: 844 }
const VIEWPORTS = [
  { name: '1440 by 900 px', size: WIDE },
  { name: '390 by 844 px', size: NARROW },
]
const BAR_PX = 52

const books = JSON.parse(readFileSync(new URL('../public/data/books.json', import.meta.url), 'utf8')) as { id: string; name: string; chapters: number }[]

type Rect = { top: number; bottom: number; left: number; right: number; width: number; height: number }

async function openWall(page: Page, size: { width: number; height: number }) {
  await page.setViewportSize(size)
  await page.goto('./')
  await expect(page.locator('main.wall')).toHaveAttribute('data-ready', 'true')
  await page.evaluate(() => document.fonts.ready)
}

const chapter = (page: Page, book: string, n: number) => page.locator(`section.rd-chapter[data-book="${book}"][data-chapter="${n}"]`)

async function openChapter(page: Page, size: { width: number; height: number }, book: string, n: number) {
  await page.setViewportSize(size)
  await page.goto(`./#/book/${book}/${n}`)
  await expect(chapter(page, book, n)).toHaveAttribute('data-loaded', 'true')
  await page.evaluate(() => document.fonts.ready)
}

const menu = (page: Page) => page.getByRole('button', { name: 'Menu', exact: true })
const menuPanel = (page: Page) => page.locator('#menu-panel')
/** The dark mode switch, the first row of the menu panel on each page from Task 67. docs/DESIGN.md section 29.3. */
const darkRow = (page: Page) => menuPanel(page).getByRole('button', { name: 'Dark mode', exact: true })
const translationControl = (page: Page) => page.getByRole('button', { name: /^Translation: / })
const translationList = (page: Page) => page.locator('#translation-list')
const where = (page: Page) => page.locator('header.rd-bar .rd-where')

async function rect(locator: Locator): Promise<Rect> {
  return locator.evaluate((el) => {
    const r = el.getBoundingClientRect()
    return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height }
  })
}

/** The space between the bar and the top of the columns, and between the bottom of the columns and the bottom of the window. */
async function wallSpaces(page: Page) {
  return page.evaluate((bar) => {
    const columns = [...document.querySelectorAll('.wall-column')].map((c) => c.getBoundingClientRect())
    const top = Math.min(...columns.map((c) => c.top))
    const bottom = Math.max(...columns.map((c) => c.bottom))
    return { above: top - bar, below: window.innerHeight - bottom, height: bottom - top }
  }, BAR_PX)
}

/**
 * The pop-up of the wide layout: 340 px wide, 4 px below the bar, its center below the center of "Menu", 12 px or
 * more from each side of the window, and completely in the window. docs/DESIGN.md section 28.3 rule 4.
 */
async function expectPopup(page: Page) {
  const panel = await rect(menuPanel(page))
  const control = await rect(menu(page))
  const width = await page.evaluate(() => document.documentElement.clientWidth)
  expect(panel.width).toBe(340)
  expect(panel.top).toBe(BAR_PX + 4)
  const centered = Math.min(control.left + control.width / 2 - 170, width - 12 - 340)
  expect(Math.abs(panel.left - Math.max(12, centered))).toBeLessThanOrEqual(1)
  expect(panel.left).toBeGreaterThanOrEqual(12)
  expect(panel.right).toBeLessThanOrEqual(width - 12)
  expect(panel.bottom).toBeLessThanOrEqual(WIDE.height)
  // The look of the translation list: the round corners of 12 px and the shadow, rows of 44 px with the weight 500.
  // On a page of the Reference section, the row of the current page has the weight 600: docs/DESIGN.md section 28.6.
  await expect(menuPanel(page)).toHaveCSS('border-top-left-radius', '12px')
  await expect(menuPanel(page)).toHaveCSS('box-shadow', /rgba\(0, 0, 0, 0\.14\) 0px 14px 34px 0px/)
  for (const row of await menuPanel(page).locator('.menu-row').all()) {
    expect((await rect(row)).height).toBe(44)
    if ((await row.getAttribute('aria-current')) !== 'page') await expect(row).toHaveCSS('font-weight', '500')
  }
  // No shade.
  await expect(page.locator('.bar-shade, .rd-shade')).toHaveCount(0)
}

/** Each control is 24 by 24 px or more. */
async function bigEnough(controls: Locator[]) {
  for (const c of controls) {
    const box = (await c.boundingBox())!
    expect(box.width, (await c.textContent()) ?? '').toBeGreaterThanOrEqual(24)
    expect(box.height, (await c.textContent()) ?? '').toBeGreaterThanOrEqual(24)
  }
}

test.describe('the top bar of the wall', () => {
  for (const vp of VIEWPORTS) {
    test(`the wall has no line at the bottom and no translation control, at ${vp.name}`, async ({ page }) => {
      await openWall(page, vp.size)
      await expect(page.locator('header.wall-bar')).toBeVisible()
      await expect(page.locator('.wall-foot, footer')).toHaveCount(0)
      await expect(page.getByRole('group', { name: 'Translation', includeHidden: true })).toHaveCount(0)
      await expect(page.getByRole('button', { name: /Translation|Berean|King James|World English/, includeHidden: true })).toHaveCount(0)
      await expect(page.getByText(/Berean Standard Bible|King James Version|World English Bible|BSB|KJV|\bWEB\b/)).toHaveCount(0)
    })
  }

  test('at 1440 by 900 px, the bar has "Menu" and no link, and the bar and the 66 book names are in the window with no scroll', async ({ page }) => {
    await openWall(page, WIDE)
    // docs/DESIGN.md section 28.4: the right part of the bar has "Menu" only. The three links are in the menu panel.
    await expect(page.locator('header.wall-bar').getByRole('link')).toHaveCount(0)
    await expect(page.locator('header.wall-bar').getByRole('button')).toHaveText(['Menu'])
    await expect(menu(page)).toBeInViewport({ ratio: 1 })
    await menu(page).click()
    const links = menuPanel(page).getByRole('navigation', { name: 'Reference' }).getByRole('link')
    await expect(links).toHaveText(['Timeline', 'Connections', 'Sources'])
    for (const link of await links.all()) await expect(link).not.toHaveAttribute('aria-current')
    await page.keyboard.press('Escape')
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(WIDE.height)
    const bar = await rect(page.locator('header.wall-bar'))
    expect(bar.top).toBe(0)
    expect(bar.height).toBe(BAR_PX)
    const names = page.getByRole('navigation', { name: 'Books' }).getByRole('link')
    await expect(names).toHaveCount(66)
    for (const name of await names.all()) await expect(name).toBeInViewport({ ratio: 1 })
    const s = await wallSpaces(page)
    expect(s.above).toBeGreaterThanOrEqual(24)
    expect(Math.abs(s.above - s.below)).toBeLessThanOrEqual(2)
  })

  test('at 1440 by 900 px, each link of the menu panel opens its page', async ({ page }) => {
    for (const [name, address] of [['Timeline', /#\/timeline$/], ['Connections', /#\/connections$/], ['Sources', /#\/sources$/]] as const) {
      await openWall(page, WIDE)
      await menu(page).click()
      await menuPanel(page).getByRole('link', { name }).click()
      await expect(page).toHaveURL(address)
      await expect(page.locator('header.ref-bar')).toBeVisible()
    }
  })

  test('at 1920 by 1080 px, the space above the columns is equal to the space below them', async ({ page }) => {
    await openWall(page, { width: 1920, height: 1080 })
    const s = await wallSpaces(page)
    expect(s.above).toBeGreaterThanOrEqual(24)
    expect(Math.abs(s.above - s.below)).toBeLessThanOrEqual(2)
  })

  test('at 1440 by 700 px, the page scrolls, and the first band is 24 px below the bar', async ({ page }) => {
    await openWall(page, { width: 1440, height: 700 })
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeGreaterThan(700)
    const band = await rect(page.locator('.wall-band').first())
    expect(Math.abs(band.top - BAR_PX - 24)).toBeLessThanOrEqual(2)
  })

  test('at 390 by 844 px, "Menu" opens the menu panel with the three links, and Escape closes it', async ({ page }) => {
    await openWall(page, NARROW)
    await expect(page.locator('header.wall-bar').getByRole('link')).toHaveCount(0)
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    await menu(page).click()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'true')
    const links = menuPanel(page).getByRole('navigation', { name: 'Reference' }).getByRole('link')
    await expect(links).toHaveText(['Timeline', 'Connections', 'Sources'])
    // From Task 67, the first row is "Dark mode", and the focus goes to it: docs/DESIGN.md section 29.3.
    await expect(darkRow(page)).toBeFocused()
    await expect(page.locator('.bar-shade')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(menuPanel(page)).toBeHidden()
    await expect(menu(page)).toBeFocused()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    // A tap on the shade closes the panel.
    await menu(page).click()
    await page.mouse.click(200, 700)
    await expect(menuPanel(page)).toBeHidden()
  })

  test('at 1440 by 900 px, "Menu" opens the pop-up with the three links; Escape, a click outside, and a second click on "Menu" close it', async ({ page }) => {
    await openWall(page, WIDE)
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    await menu(page).click()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'true')
    await expect(menuPanel(page)).toBeVisible()
    const links = menuPanel(page).getByRole('navigation', { name: 'Reference' }).getByRole('link')
    await expect(links).toHaveText(['Timeline', 'Connections', 'Sources'])
    // From Task 67, the first row is "Dark mode", and the focus goes to it: docs/DESIGN.md section 29.3.
    await expect(darkRow(page)).toBeFocused()
    await expectPopup(page)
    // The rows have the hover background of a row of the translation list.
    await links.nth(1).hover()
    await expect(links.nth(1)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.05)')
    await page.keyboard.press('Escape')
    await expect(menuPanel(page)).toBeHidden()
    await expect(menu(page)).toBeFocused()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    // A click outside the pop-up closes it: a click on the empty left part of the bar.
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await page.mouse.click(200, BAR_PX / 2)
    await expect(menuPanel(page)).toBeHidden()
    // The click opened no page.
    await expect(page.locator('main.wall')).toBeVisible()
    // A second click on "Menu" closes it.
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await menu(page).click()
    await expect(menuPanel(page)).toBeHidden()
  })

  test('at 390 by 844 px, each link of the menu panel opens its page', async ({ page }) => {
    for (const [name, address] of [['Timeline', /#\/timeline$/], ['Connections', /#\/connections$/], ['Sources', /#\/sources$/]] as const) {
      await openWall(page, NARROW)
      await menu(page).click()
      await menuPanel(page).getByRole('link', { name }).click()
      await expect(page).toHaveURL(address)
      await expect(page.locator('header.ref-bar')).toBeVisible()
    }
  })

  test('at 390 by 844 px, the bar stays at the top of the window after a scroll of 900 px', async ({ page }) => {
    await openWall(page, NARROW)
    await page.mouse.move(200, 400)
    await page.mouse.wheel(0, 900)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThanOrEqual(899)
    const bar = await rect(page.locator('header.wall-bar'))
    expect(bar.top).toBe(0)
    expect(bar.height).toBe(BAR_PX)
  })

  test('at 390 by 844 px, after "Books" on John, the book name JOHN on the wall is completely below the bar', async ({ page }) => {
    await openWall(page, NARROW)
    await page.getByRole('link', { name: 'John', exact: true }).click()
    await expect(chapter(page, 'john', 1)).toHaveAttribute('data-loaded', 'true')
    await page.locator('header.rd-bar').getByRole('link', { name: 'Books' }).click()
    await expect(page.locator('main.wall')).toHaveAttribute('data-ready', 'true')
    await page.waitForTimeout(800)
    const john = await rect(page.getByRole('link', { name: 'John', exact: true }))
    expect(john.top).toBeGreaterThanOrEqual(BAR_PX)
    // The browser scrolls JOHN to the bottom of the window, to a part of a pixel.
    expect(john.bottom).toBeLessThanOrEqual(NARROW.height + 0.5)
  })

  test('at 390 by 844 px, the focus from the keyboard on a book name below the bar moves the name below the bar', async ({ page }) => {
    await openWall(page, NARROW)
    const john = page.getByRole('link', { name: 'John', exact: true })
    // JOHN is partly behind the bar. The focus is on the next name, Acts, and Shift+Tab goes back to JOHN.
    await john.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - 30))
    await page.getByRole('link', { name: 'Acts', exact: true }).evaluate((el) => el.focus({ preventScroll: true }))
    expect((await rect(john)).top).toBeLessThan(BAR_PX)
    await page.keyboard.press('Shift+Tab')
    await expect(john).toBeFocused()
    expect((await rect(john)).top).toBeGreaterThanOrEqual(BAR_PX)
  })

  test('at 390 by 844 px, "Menu" and the rows of the menu panel are 24 by 24 px or more, and work with the keyboard', async ({ page }) => {
    await openWall(page, NARROW)
    await bigEnough([menu(page)])
    // The bar is first on the page: the first Tab goes to "Menu".
    await page.keyboard.press('Tab')
    await expect(menu(page)).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(menuPanel(page)).toBeVisible()
    const links = await menuPanel(page).getByRole('link').all()
    await bigEnough([darkRow(page), ...links])
    // From Task 67, the focus goes to the first row, "Dark mode", and Tab goes to the links.
    await expect(darkRow(page)).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(links[0]).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(links[1]).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#\/connections$/)
  })

  test('at 1440 by 900 px, "Menu" and the rows of the menu panel are 24 by 24 px or more, and work with the keyboard', async ({ page }) => {
    await openWall(page, WIDE)
    await bigEnough([menu(page)])
    // The bar is first on the page: the first Tab goes to "Menu".
    await page.keyboard.press('Tab')
    await expect(menu(page)).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(menuPanel(page)).toBeVisible()
    const links = await menuPanel(page).getByRole('link').all()
    await bigEnough([darkRow(page), ...links])
    // From Task 67, the focus goes to the first row, "Dark mode", and Tab goes to each link.
    await expect(darkRow(page)).toBeFocused()
    for (const link of links) {
      await page.keyboard.press('Tab')
      await expect(link).toBeFocused()
    }
    // The focus shows on a row.
    expect(await links[2].evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#\/sources$/)
  })
})

test.describe('the top bar of the reading page', () => {
  for (const vp of VIEWPORTS) {
    test(`the panel of the chapter grid has no translation buttons, at ${vp.name}`, async ({ page }) => {
      await openChapter(page, vp.size, 'ruth', 1)
      await where(page).click()
      const panel = page.locator('.rd-grid-panel')
      await expect(panel).toBeVisible()
      await expect(panel.getByRole('group', { name: 'Translation' })).toHaveCount(0)
      await expect(panel.getByRole('button')).toHaveCount(0)
      await expect(panel.getByRole('link')).toHaveCount(4)
    })

    test(`the translation control: a caret that points up, and Escape and a second tap close the list, at ${vp.name}`, async ({ page }) => {
      await openChapter(page, vp.size, 'ruth', 1)
      const control = translationControl(page)
      await expect(control).toHaveAccessibleName('Translation: Berean Standard Bible, BSB')
      await expect(control).toHaveAttribute('aria-expanded', 'false')
      await bigEnough([control])
      const caret = control.locator('.rd-caret')
      expect(await caret.evaluate((el) => getComputedStyle(el).transform)).toBe('none')
      await control.click()
      await expect(control).toHaveAttribute('aria-expanded', 'true')
      await expect(translationList(page)).toBeVisible()
      await expect.poll(() => caret.evaluate((el) => getComputedStyle(el).transform)).toMatch(/^matrix\(-1, .*, -1, 0, 0\)$/)
      await page.keyboard.press('Escape')
      await expect(translationList(page)).toBeHidden()
      await expect(control).toBeFocused()
      await control.click()
      await expect(translationList(page)).toBeVisible()
      await control.click()
      await expect(translationList(page)).toBeHidden()
    })

    test(`the rows of the translation list are 24 by 24 px or more, and work with the keyboard, at ${vp.name}`, async ({ page }) => {
      await openChapter(page, vp.size, 'ruth', 1)
      const control = translationControl(page)
      // From the control of the chapter grid, Tab goes to the translation control.
      await where(page).focus()
      await page.keyboard.press('Tab')
      await expect(control).toBeFocused()
      await page.keyboard.press('Enter')
      const group = translationList(page).getByRole('group', { name: 'Translation' })
      const rows = await group.getByRole('button').all()
      expect(rows).toHaveLength(3)
      await bigEnough(rows)
      // Since Task 33, a row is as high as its content: the name, and the line of the translation below it. It is
      // 44 px or more in the wide layout, and 48 px or more in the narrow layout. docs/DESIGN.md section 14.3: a row
      // with a line of two lines of text is 74 px high. With the lines of Task 34 and of Task 35, each of the three rows
      // has a line of two lines of text.
      const heights = await Promise.all(rows.map(async (row) => (await row.boundingBox())!.height))
      for (const h of heights) expect(h).toBeGreaterThanOrEqual(vp.size.width >= 900 ? 44 : 48)
      expect(heights).toEqual([74, 74, 74])
      await expect(rows[0]).toBeFocused()
      // The Tab key goes through the three rows and then the link "About the translations", and Shift+Tab goes back.
      // docs/TASKS.md Task 33 step 4.
      await page.keyboard.press('Tab')
      await expect(rows[1]).toBeFocused()
      await page.keyboard.press('Tab')
      await expect(rows[2]).toBeFocused()
      await expect(rows[2]).toHaveAccessibleName('World English Bible Today’s English, in an informal, spoken style. A fairly literal translation.')
      await page.keyboard.press('Tab')
      await expect(translationList(page).getByRole('link', { name: 'About the translations' })).toBeFocused()
      await page.keyboard.press('Shift+Tab')
      await expect(rows[2]).toBeFocused()
      await page.keyboard.press('Shift+Tab')
      await expect(rows[1]).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(translationList(page)).toBeHidden()
      await expect(control).toBeFocused()
      await expect(control).toHaveText('KJV')
      await expect(chapter(page, 'ruth', 1)).toHaveAttribute('data-translation', 'kjv')
      // The row of the selected translation has the check mark and the weight 600. The short name is not a second name.
      await page.keyboard.press('Enter')
      await expect(rows[1]).toBeFocused()
      await expect(rows[1]).toHaveAccessibleName('King James Version Older English, in the text of 1769: thee, thou, believeth.')
      await expect(rows[1].locator('.tr-check path')).toHaveCount(1)
      await expect(rows[0].locator('.tr-check path')).toHaveCount(0)
      await expect(rows[2].locator('.tr-check path')).toHaveCount(0)
      expect(await rows[1].evaluate((el) => getComputedStyle(el).fontWeight)).toBe('600')
      expect(await rows[0].evaluate((el) => getComputedStyle(el).fontWeight)).toBe('500')
      expect(await rows[2].evaluate((el) => getComputedStyle(el).fontWeight)).toBe('500')
      // The row of the translation that is already selected: the list closes, and nothing changes.
      await page.keyboard.press('Space')
      await expect(translationList(page)).toBeHidden()
      await expect(control).toBeFocused()
      await expect(control).toHaveText('KJV')
    })

    test(`when the chapter grid is open, the translation control closes it and opens the translation list, at ${vp.name}`, async ({ page }) => {
      await openChapter(page, vp.size, 'ruth', 1)
      await where(page).click()
      await expect(page.locator('.rd-grid-panel')).toBeVisible()
      await translationControl(page).click()
      await expect(page.locator('.rd-grid-panel')).toBeHidden()
      await expect(where(page)).toHaveAttribute('aria-expanded', 'false')
      await expect(translationList(page)).toBeVisible()
      await expect(translationList(page).getByRole('button', { name: 'Berean Standard Bible' })).toBeFocused()
      // And back: the control of the chapter grid closes the list.
      await where(page).click()
      await expect(translationList(page)).toBeHidden()
      await expect(page.locator('.rd-grid-panel')).toBeVisible()
    })

    test(`after travel with "Go there", the translation list starts below the trail, at ${vp.name}`, async ({ page }) => {
      await openChapter(page, vp.size, 'hebrews', 9)
      const name = vp.size.width >= 1180 ? 'Verse 20 has a quotation link to Exodus 24:8' : 'Quotation link to Exodus 24:8'
      await page.getByRole('button', { name }).click()
      await page.getByRole('dialog', { name: 'Exodus 24:8' }).getByRole('link', { name: 'Go there' }).click()
      const trail = page.getByRole('navigation', { name: 'Trail' })
      await expect(trail).toBeVisible()
      await expect(chapter(page, 'exodus', 24)).toHaveAttribute('data-loaded', 'true')
      await translationControl(page).click()
      await expect(translationList(page)).toBeVisible()
      const trailBottom = (await rect(page.locator('.rd-trail'))).bottom
      expect((await rect(translationList(page))).top).toBeGreaterThanOrEqual(trailBottom - 0.5)
      await expect(translationList(page).getByRole('button', { name: 'Berean Standard Bible' })).toBeInViewport({ ratio: 1 })
    })
  }

  test('at 1440 by 900 px, the translation list is 340 px wide, below the control, and completely in the window', async ({ page }) => {
    await openChapter(page, WIDE, 'john', 3)
    await translationControl(page).click()
    const list = await rect(translationList(page))
    const control = await rect(translationControl(page))
    expect(list.width).toBe(340)
    expect(list.top).toBe(BAR_PX + 4)
    expect(Math.abs(list.left + list.width / 2 - (control.left + control.width / 2))).toBeLessThanOrEqual(1)
    expect(list.left).toBeGreaterThanOrEqual(12)
    expect(list.right).toBeLessThanOrEqual(WIDE.width - 12)
    expect(list.bottom).toBeLessThanOrEqual(WIDE.height)
    // The wide list has no shade, and a click outside the list closes it.
    await expect(page.locator('.rd-shade')).toHaveCount(0)
    await page.mouse.click(200, 600)
    await expect(translationList(page)).toBeHidden()
  })

  test('at 1440 by 900 px, the center of the bar is in the center of the window, and the right part has "Menu" only', async ({ page }) => {
    await openChapter(page, WIDE, 'john', 3)
    const center = await rect(page.locator('.rd-center'))
    expect(Math.abs(center.left + center.width / 2 - WIDE.width / 2)).toBeLessThanOrEqual(1)
    // docs/DESIGN.md section 28.5: no text control, no echo links switch, and no link to the Reference section in the bar.
    await expect(page.locator('header.rd-bar .rd-right').getByRole('button')).toHaveText(['Menu'])
    await expect(page.locator('header.rd-bar .rd-right').getByRole('link')).toHaveCount(0)
    await expect(page.locator('header.rd-bar').getByRole('button', { name: 'Echo links' })).toHaveCount(0)
    await expect(page.locator('header.rd-bar').getByRole('button', { name: /^Text/ })).toHaveCount(0)
    await expect(page.locator('header.rd-bar').getByRole('link', { name: /^(Timeline|Connections|Sources)$/ })).toHaveCount(0)
    await expect(menu(page)).toBeInViewport({ ratio: 1 })
    const right = await rect(menu(page))
    expect(right.right).toBeLessThanOrEqual(WIDE.width - 12)
    await expect(where(page)).toHaveText(/^John\s*Chapter 3$/)
    const rule = await rect(page.locator('.rd-bar-rule'))
    expect([rule.width, rule.height]).toEqual([1, 18])
  })

  for (const width of [390, 320]) {
    test(`at ${width} px wide, the bar of the last chapter of each of the 66 books is one line, and its controls are complete in the window`, async ({ page }) => {
      await openChapter(page, { width, height: 844 }, 'genesis', 50)
      for (const book of books) {
        await page.evaluate((hash) => (window.location.hash = hash), `#/book/${book.id}/${book.chapters}`)
        await expect(where(page).locator('b')).toHaveText(book.name)
        await expect(where(page).locator('.rd-where-n')).toHaveText(String(book.chapters))
        await expect(where(page)).toHaveAccessibleName(`${book.name} ${book.chapters}`)
        const r = await page.evaluate(() => {
          const box = (s: string) => {
            const b = document.querySelector(s)!.getBoundingClientRect()
            return { left: b.left, right: b.right, top: b.top, bottom: b.bottom }
          }
          const n = document.querySelector('.rd-where-n')!
          return {
            bar: document.querySelector('.rd-bar')!.getBoundingClientRect().height,
            scrollWidth: document.documentElement.scrollWidth,
            books: box('.rd-books'),
            n: box('.rd-where-n'),
            nCut: n.scrollWidth > n.clientWidth + 0.5,
            caret: box('.rd-where .rd-caret'),
            tr: box('.rd-tr'),
            menu: box('.bar-menu'),
          }
        })
        const label = `${book.name} ${book.chapters} at ${width} px`
        expect(r.bar, label).toBe(BAR_PX)
        expect(r.scrollWidth, label).toBeLessThanOrEqual(width)
        expect(r.nCut, label).toBe(false)
        for (const part of [r.books, r.n, r.caret, r.tr, r.menu]) {
          expect(part.left, label).toBeGreaterThanOrEqual(0)
          expect(part.right, label).toBeLessThanOrEqual(width)
          expect(part.top, label).toBeGreaterThanOrEqual(0)
          expect(part.bottom, label).toBeLessThanOrEqual(BAR_PX)
        }
        // The parts do not cover each other.
        expect(r.n.left, label).toBeGreaterThanOrEqual(r.books.right - 0.5)
        expect(r.caret.left, label).toBeGreaterThanOrEqual(r.n.right - 0.5)
        expect(r.tr.left, label).toBeGreaterThanOrEqual(r.caret.right - 0.5)
        expect(r.menu.left, label).toBeGreaterThanOrEqual(r.tr.right - 0.5)
      }
    })
  }

  test('at 390 px wide, "2 Thessalonians 3" and "Song of Solomon 8" show with no cut', async ({ page }) => {
    for (const [book, n] of [['2-thessalonians', 3], ['song-of-solomon', 8]] as const) {
      await openChapter(page, NARROW, book, n)
      const name = where(page).locator('b')
      expect(await name.evaluate((el) => el.scrollWidth <= el.clientWidth), `${book} ${n}`).toBe(true)
    }
  })

  // The World English Bible: the translation control shows "WEB". docs/DESIGN.md section 13.6, docs/TASKS.md Task 31 step 11.
  for (const width of [390, 375]) {
    test(`at ${width} px wide with "WEB", the bar of "2 Thessalonians 3" and "Song of Solomon 8" is one line, and only the book name can be cut`, async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem('bible-translation', 'web'))
      for (const [book, n] of [
        ['2-thessalonians', 3],
        ['song-of-solomon', 8],
      ] as const) {
        await openChapter(page, { width, height: 844 }, book, n)
        await expect(chapter(page, book, n)).toHaveAttribute('data-translation', 'web')
        await expect(translationControl(page)).toHaveText('WEB')
        const label = `${book} ${n} at ${width} px`
        const r = await page.evaluate(() => {
          const box = (s: string) => {
            const el = document.querySelector(s)!
            const b = el.getBoundingClientRect()
            return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, cut: el.scrollWidth > el.clientWidth + 0.5 }
          }
          return {
            bar: document.querySelector('.rd-bar')!.getBoundingClientRect().height,
            scrollWidth: document.documentElement.scrollWidth,
            books: box('.rd-books'),
            name: box('.rd-where b'),
            n: box('.rd-where-n'),
            tr: box('.rd-tr'),
            menu: box('.bar-menu'),
            nameOverflow: getComputedStyle(document.querySelector('.rd-where b')!).textOverflow,
          }
        })
        expect(r.bar, label).toBe(BAR_PX)
        expect(r.scrollWidth, label).toBeLessThanOrEqual(width)
        for (const [part, b] of Object.entries({ books: r.books, n: r.n, tr: r.tr, menu: r.menu })) {
          expect(b.cut, `${label}: ${part}`).toBe(false)
          expect(b.left, `${label}: ${part}`).toBeGreaterThanOrEqual(0)
          expect(b.right, `${label}: ${part}`).toBeLessThanOrEqual(width)
          expect(b.top, `${label}: ${part}`).toBeGreaterThanOrEqual(0)
          expect(b.bottom, `${label}: ${part}`).toBeLessThanOrEqual(BAR_PX)
        }
        expect(r.n.left, label).toBeGreaterThanOrEqual(r.books.right - 0.5)
        expect(r.tr.left, label).toBeGreaterThanOrEqual(r.n.right - 0.5)
        expect(r.menu.left, label).toBeGreaterThanOrEqual(r.tr.right - 0.5)
        // At 390 px, the two names show with no cut. At 375 px, "Song of Solomon" can end with "…".
        if (width === 390 || book === '2-thessalonians') expect(r.name.cut, label).toBe(false)
        else if (r.name.cut) expect(r.nameOverflow, label).toBe('ellipsis')
      }
    })
  }

  test('at 320 px wide, the name "Song of Solomon" ends with "…"', async ({ page }) => {
    await openChapter(page, { width: 320, height: 844 }, 'song-of-solomon', 8)
    const name = where(page).locator('b')
    expect(await name.evaluate((el) => ({ cut: el.scrollWidth > el.clientWidth, overflow: getComputedStyle(el).textOverflow }))).toEqual({ cut: true, overflow: 'ellipsis' })
  })

  test('the control of the chapter grid shows "John 3" at 390 px and "John Chapter 3" at 1440 px, and its name for a screen reader is the same words', async ({ page }) => {
    await openChapter(page, NARROW, 'john', 3)
    await expect(where(page)).toHaveAccessibleName('John 3')
    // The control has no hidden word, and a space character is between its parts: its text is the text that it shows.
    expect(await where(page).evaluate((el) => el.textContent)).toBe('John 3')
    expect(await where(page).evaluate((el) => (el as HTMLElement).innerText.replace(/\s+/g, ' ').trim())).toBe('John 3')
    await page.setViewportSize(WIDE)
    await expect(where(page)).toHaveAccessibleName('John Chapter 3')
    expect(await where(page).evaluate((el) => el.textContent)).toBe('John Chapter 3')
    await page.setViewportSize(NARROW)
    await expect(page.locator('header.rd-bar').getByRole('button', { name: 'Echo links' })).toHaveCount(0)
  })

  for (const vp of VIEWPORTS) {
    test(`"Menu" opens the menu panel with the seven items of docs/DESIGN.md section 28.5, and the echo links switch works, at ${vp.name}`, async ({ page }) => {
      await openChapter(page, vp.size, 'hebrews', 9)
      // From the translation control, Tab goes to "Menu".
      await translationControl(page).focus()
      await page.keyboard.press('Tab')
      await expect(menu(page)).toBeFocused()
      await page.keyboard.press('Enter')
      const panel = menuPanel(page)
      await expect(panel).toBeVisible()
      // The seven items, in this order: the four switch rows and the row "Text size", a thin line, the three links.
      const items = await panel.evaluate((el) =>
        [...el.children].flatMap((c) =>
          c.classList.contains('menu-rule') ? ['line'] : c.tagName === 'NAV' ? [...c.children].map((a) => a.textContent) : [(c.firstChild?.textContent ?? '').trim()],
        ),
      )
      expect(items).toEqual(['Echo links', 'Text size', 'Red letters', 'Dark mode', 'Study notes', 'line', 'Timeline', 'Connections', 'Sources'])
      const echo = panel.getByRole('button', { name: 'Echo links' })
      await expect(echo).toBeFocused()
      await expect(echo).toHaveAttribute('aria-pressed', 'true')
      await expect(echo.locator('.menu-state')).toHaveText('On')
      await expect(panel.locator('.menu-rule')).toBeVisible()
      await expect(panel.getByRole('navigation', { name: 'Reference' }).getByRole('link')).toHaveText(['Timeline', 'Connections', 'Sources'])
      await expect(page.locator('[data-kind="echo"]:visible').first()).toBeAttached()
      await echo.click()
      await expect(echo).toHaveAttribute('aria-pressed', 'false')
      await expect(echo.locator('.menu-state')).toHaveText('Off')
      await expect(panel).toBeVisible()
      await expect(page.locator('[data-kind="echo"]:visible')).toHaveCount(0)
      // The keyboard: Space on the row changes the setting back.
      await echo.focus()
      await page.keyboard.press('Space')
      await expect(echo).toHaveAttribute('aria-pressed', 'true')
      await expect(panel).toBeVisible()
      await bigEnough([menu(page), echo, ...(await panel.getByRole('link').all())])
      await page.keyboard.press('Escape')
      await expect(panel).toBeHidden()
      await expect(menu(page)).toBeFocused()
    })

    test(`each link of the menu panel on the reading page opens its page, at ${vp.name}`, async ({ page }) => {
      for (const [name, address] of [['Timeline', /#\/timeline$/], ['Connections', /#\/connections$/], ['Sources', /#\/sources$/]] as const) {
        await openChapter(page, vp.size, 'ruth', 1)
        await menu(page).click()
        await menuPanel(page).getByRole('link', { name }).click()
        await expect(page).toHaveURL(address)
        await expect(page.locator('header.ref-bar')).toBeVisible()
      }
    })

    test(`after travel with "Go there", the menu panel starts below the trail, at ${vp.name}`, async ({ page }) => {
      await openChapter(page, vp.size, 'hebrews', 9)
      const name = vp.size.width >= 1180 ? 'Verse 20 has a quotation link to Exodus 24:8' : 'Quotation link to Exodus 24:8'
      await page.getByRole('button', { name, exact: true }).click()
      await page.getByRole('dialog', { name: 'Exodus 24:8' }).getByRole('link', { name: 'Go there' }).click()
      await expect(page.getByRole('navigation', { name: 'Trail' })).toBeVisible()
      await expect(chapter(page, 'exodus', 24)).toHaveAttribute('data-loaded', 'true')
      await menu(page).click()
      await expect(menuPanel(page)).toBeVisible()
      const trailBottom = (await rect(page.locator('.rd-trail'))).bottom
      const top = (await rect(menuPanel(page))).top
      expect(top).toBeGreaterThanOrEqual(trailBottom - 0.5)
      // Wide layout: 4 px below the trail, as the translation list.
      if (vp.size === WIDE) expect(top).toBe(trailBottom + 4)
      await expect(menuPanel(page).getByRole('button', { name: 'Echo links' })).toBeInViewport({ ratio: 1 })
      await expect(menuPanel(page).getByRole('link', { name: 'Sources' })).toBeInViewport({ ratio: 1 })
    })
  }

  test('the menu panel has the same items in the same order at 1440 px and at 390 px', async ({ page }) => {
    const itemsAt = async (size: { width: number; height: number }) => {
      await openChapter(page, size, 'john', 3)
      await menu(page).click()
      await expect(menuPanel(page)).toBeVisible()
      // Each control and each line, with its name for a screen reader.
      return menuPanel(page).evaluate((el) =>
        [...el.querySelectorAll('button, a, .menu-rule, [role="group"]')].map((e) => (e.classList.contains('menu-rule') ? 'line' : `${e.tagName} ${e.getAttribute('aria-label') ?? e.textContent}`)),
      )
    }
    const wide = await itemsAt(WIDE)
    const narrow = await itemsAt(NARROW)
    expect(wide).toEqual(narrow)
    // Five rows with eight controls, the group of the sizes, the line, and the three links.
    expect(wide).toHaveLength(12)
  })

  test('at 1440 by 900 px, "Menu" opens the pop-up; a switch row and a size keep it open; Escape, a click outside, and a second click close it', async ({ page }) => {
    await openChapter(page, WIDE, 'john', 3)
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    await menu(page).click()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'true')
    await expect(menuPanel(page)).toBeVisible()
    await expectPopup(page)
    // The rows have the hover background of a row of the translation list.
    const red = menuPanel(page).getByRole('button', { name: 'Red letters' })
    await red.hover()
    await expect(red).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.05)')
    // A switch row and a size change the state, and the pop-up stays open. docs/DESIGN.md section 28.3 rule 8.
    for (const row of ['Echo links', 'Red letters', 'Dark mode', 'Study notes']) {
      const button = menuPanel(page).getByRole('button', { name: row, exact: true })
      const before = await button.getAttribute('aria-pressed')
      await button.click()
      await expect(button).not.toHaveAttribute('aria-pressed', before!)
      await expect(menuPanel(page)).toBeVisible()
      await button.click()
      await expect(button).toHaveAttribute('aria-pressed', before!)
    }
    await menuPanel(page).getByRole('button', { name: 'Large', exact: true }).click()
    await expect(menuPanel(page).getByRole('button', { name: 'Large', exact: true })).toHaveAttribute('aria-pressed', 'true')
    await expect(menuPanel(page)).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(menuPanel(page)).toBeHidden()
    await expect(menu(page)).toBeFocused()
    // A click outside the pop-up closes it.
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await page.mouse.click(200, 600)
    await expect(menuPanel(page)).toBeHidden()
    // A second click on "Menu" closes it.
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await menu(page).click()
    await expect(menuPanel(page)).toBeHidden()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
  })

  test('at 1440 by 900 px, only one panel is open: "Menu", the translation control, and the control of the chapter grid close the open panel', async ({ page }) => {
    await openChapter(page, WIDE, 'ruth', 1)
    await translationControl(page).click()
    await expect(translationList(page)).toBeVisible()
    await menu(page).click()
    await expect(translationList(page)).toBeHidden()
    await expect(menuPanel(page)).toBeVisible()
    await translationControl(page).click()
    await expect(menuPanel(page)).toBeHidden()
    await expect(translationList(page)).toBeVisible()
    await where(page).click()
    await expect(translationList(page)).toBeHidden()
    await expect(page.locator('.rd-grid-panel')).toBeVisible()
    await menu(page).click()
    await expect(page.locator('.rd-grid-panel')).toBeHidden()
    await expect(menuPanel(page)).toBeVisible()
    await where(page).click()
    await expect(menuPanel(page)).toBeHidden()
    await expect(page.locator('.rd-grid-panel')).toBeVisible()
  })

  test('at 390 px wide, when the chapter grid is open, "Menu" closes it and opens the menu panel', async ({ page }) => {
    await openChapter(page, NARROW, 'ruth', 1)
    await where(page).click()
    await expect(page.locator('.rd-grid-panel')).toBeVisible()
    await menu(page).click()
    await expect(page.locator('.rd-grid-panel')).toBeHidden()
    await expect(menuPanel(page)).toBeVisible()
    // And the translation control closes the menu panel.
    await translationControl(page).click()
    await expect(menuPanel(page)).toBeHidden()
    await expect(translationList(page)).toBeVisible()
    // A tap on the shade closes the list.
    await page.mouse.click(200, 700)
    await expect(translationList(page)).toBeHidden()
  })
})

test.describe('a change of the layout', () => {
  test('from narrow to wide, closes the menu panel, so that it does not open again by itself, on the wall and on the reading page', async ({ page }) => {
    await openWall(page, NARROW)
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await page.setViewportSize(WIDE)
    await expect(page.locator('main.wall')).toHaveAttribute('data-layout', 'wide')
    await page.setViewportSize(NARROW)
    await expect(page.locator('main.wall')).toHaveAttribute('data-layout', 'narrow')
    await expect(menuPanel(page)).toBeHidden()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')

    await openChapter(page, NARROW, 'john', 3)
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await page.setViewportSize(WIDE)
    await expect(page.locator('.app')).toHaveAttribute('data-layout', 'wide')
    await expect(menuPanel(page)).toBeHidden()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    await page.setViewportSize(NARROW)
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    await expect(menuPanel(page)).toBeHidden()
  })

  // From Task 65, the menu panel is also in the wide layout: docs/DESIGN.md section 28.3 rule 7.
  test('from wide to narrow, closes the menu panel, so that it does not open again by itself, on the wall and on the reading page', async ({ page }) => {
    await openWall(page, WIDE)
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await page.setViewportSize(NARROW)
    await expect(page.locator('main.wall')).toHaveAttribute('data-layout', 'narrow')
    await expect(menuPanel(page)).toBeHidden()
    await expect(page.locator('.bar-shade')).toHaveCount(0)
    await page.setViewportSize(WIDE)
    await expect(page.locator('main.wall')).toHaveAttribute('data-layout', 'wide')
    await expect(menuPanel(page)).toBeHidden()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')

    await openChapter(page, WIDE, 'john', 3)
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await page.setViewportSize(NARROW)
    await expect(page.locator('.app')).toHaveAttribute('data-layout', 'narrow')
    await expect(menuPanel(page)).toBeHidden()
    await expect(page.locator('.rd-shade')).toHaveCount(0)
    await page.setViewportSize(WIDE)
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    await expect(menuPanel(page)).toBeHidden()
  })
})

// The pages of the Reference section. docs/DESIGN.md sections 28.3 and 28.6, docs/TASKS.md Task 66.
const REFERENCE = [
  { name: 'Timeline', hash: '#/timeline', address: /#\/timeline$/ },
  { name: 'Connections', hash: '#/connections', address: /#\/connections$/ },
  { name: 'Sources', hash: '#/sources', address: /#\/sources$/ },
] as const

async function openReference(page: Page, size: { width: number; height: number }, hash: string) {
  await page.setViewportSize(size)
  await page.goto(`./${hash}`)
  await expect(page.locator('header.ref-bar')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
}

const referenceRows = (page: Page) => menuPanel(page).getByRole('navigation', { name: 'Reference' }).getByRole('link')

test.describe('the top bar of the pages of the Reference section', () => {
  for (const vp of VIEWPORTS) {
    test(`on each of the three pages, the bar has "Books" and "Menu" only, and the row of the current page has the check mark, at ${vp.name}`, async ({ page }) => {
      for (const current of REFERENCE) {
        await openReference(page, vp.size, current.hash)
        const bar = page.locator('header.ref-bar')
        await expect(bar.getByRole('link')).toHaveText(['‹ Books'])
        await expect(bar.getByRole('button')).toHaveText(['Menu'])
        await expect(bar.locator('a, button, input, select')).toHaveCount(2)
        // "Books" at the left, "Menu" at the right: 20 px from the side in the wide layout, 16 px in the narrow layout.
        const control = await rect(menu(page))
        const width = await page.evaluate(() => document.documentElement.clientWidth)
        expect(Math.abs(width - control.right - (vp.size === WIDE ? 20 : 16))).toBeLessThanOrEqual(0.5)
        expect((await rect(bar.getByRole('link', { name: 'Books' }))).left).toBeLessThan(control.left)
        await menu(page).click()
        await expect(menuPanel(page)).toBeVisible()
        await expect(referenceRows(page)).toHaveText(['Timeline', 'Connections', 'Sources'])
        for (const row of await referenceRows(page).all()) {
          const here = (await row.textContent()) === current.name
          // Each row has the place for the check mark at the left. Only the row of the current page has the mark.
          const check = row.locator('svg.tr-check')
          await expect(check).toHaveCount(1)
          await expect(check).toHaveAttribute('aria-hidden', 'true')
          expect((await rect(check)).width).toBe(14)
          await expect(check.locator('path')).toHaveCount(here ? 1 : 0)
          // The selection does not show by color only: the check mark and the weight 600.
          if (here) {
            await expect(row).toHaveAttribute('aria-current', 'page')
            await expect(row).toHaveCSS('font-weight', '600')
          } else {
            await expect(row).not.toHaveAttribute('aria-current')
            await expect(row).toHaveCSS('font-weight', '500')
          }
        }
        // The names start at the same place in each row: the place of the check mark is the same in each row.
        const starts = await referenceRows(page).evaluateAll((rows) =>
          rows.map((r) => {
            const range = document.createRange()
            range.selectNodeContents(r.lastChild!)
            return range.getBoundingClientRect().left
          }),
        )
        for (const left of starts) expect(Math.abs(left - starts[0])).toBeLessThanOrEqual(0.5)
        // The page has no scroll to the side.
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
      }
    })

    test(`on the page "Timeline", each of the other two rows opens its page, and the row of the current page closes the menu panel, at ${vp.name}`, async ({ page }) => {
      for (const target of REFERENCE.slice(1)) {
        await openReference(page, vp.size, '#/timeline')
        await menu(page).click()
        await referenceRows(page).filter({ hasText: target.name }).click()
        await expect(page).toHaveURL(target.address)
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(target.name)
        // The new page opens with the menu panel closed.
        await expect(menuPanel(page)).toBeHidden()
        await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
      }
      await openReference(page, vp.size, '#/timeline')
      await page.evaluate(() => window.scrollTo(0, 300))
      const scroll = await page.evaluate(() => window.scrollY)
      const history = await page.evaluate(() => window.history.length)
      await menu(page).click()
      await referenceRows(page).filter({ hasText: 'Timeline' }).click()
      await expect(menuPanel(page)).toBeHidden()
      await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
      // The page does not change: the address, the history, and the place on the page stay.
      await expect(page).toHaveURL(/#\/timeline$/)
      expect(await page.evaluate(() => window.history.length)).toBe(history)
      expect(await page.evaluate(() => window.scrollY)).toBe(scroll)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Timeline')
      // The same with the keyboard: Enter on the row of the current page.
      await menu(page).click()
      // From Task 67, the focus goes to the first row, "Dark mode": Tab goes to the row "Timeline".
      await expect(darkRow(page)).toBeFocused()
      await page.keyboard.press('Tab')
      await expect(referenceRows(page).first()).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(menuPanel(page)).toBeHidden()
      await expect(menu(page)).toBeFocused()
      await expect(page).toHaveURL(/#\/timeline$/)
    })

    test(`on the page "Timeline", "Menu" and the rows are 24 by 24 px or more and work with the keyboard; Escape and a second click close the menu panel, at ${vp.name}`, async ({ page }) => {
      await openReference(page, vp.size, '#/timeline')
      await bigEnough([page.locator('header.ref-bar').getByRole('link', { name: 'Books' }), menu(page)])
      // The bar is first on the page: Tab goes to "Books", then to "Menu".
      await page.keyboard.press('Tab')
      await expect(page.locator('header.ref-bar').getByRole('link', { name: 'Books' })).toBeFocused()
      await page.keyboard.press('Tab')
      await expect(menu(page)).toBeFocused()
      expect(await menu(page).evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none')
      await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
      await page.keyboard.press('Enter')
      await expect(menuPanel(page)).toBeVisible()
      await expect(menu(page)).toHaveAttribute('aria-expanded', 'true')
      const rows = await referenceRows(page).all()
      await bigEnough([darkRow(page), ...rows])
      // From Task 67, the focus goes to the first row, "Dark mode", and Tab goes to each page row.
      await expect(darkRow(page)).toBeFocused()
      for (const row of rows) {
        await page.keyboard.press('Tab')
        await expect(row).toBeFocused()
      }
      expect(await rows[2].evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none')
      // Escape closes the menu panel, and the focus goes back to "Menu".
      await page.keyboard.press('Escape')
      await expect(menuPanel(page)).toBeHidden()
      await expect(menu(page)).toBeFocused()
      await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
      // A second click on "Menu" closes it.
      await menu(page).click()
      await expect(menuPanel(page)).toBeVisible()
      await menu(page).click()
      await expect(menuPanel(page)).toBeHidden()
      // Enter on a different row opens its page.
      await menu(page).click()
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')
      await expect(rows[1]).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(page).toHaveURL(/#\/connections$/)
    })
  }

  test('at 1440 by 900 px, on the page "Timeline", "Menu" opens the pop-up with no shade, and a click outside closes it', async ({ page }) => {
    await openReference(page, WIDE, '#/timeline')
    await menu(page).click()
    await expectPopup(page)
    // The rows have the hover background of a row of the translation list.
    await referenceRows(page).nth(1).hover()
    await expect(referenceRows(page).nth(1)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.05)')
    // A click outside the pop-up closes it: a click on the empty center of the bar.
    await page.mouse.click(700, BAR_PX / 2)
    await expect(menuPanel(page)).toBeHidden()
    await expect(page).toHaveURL(/#\/timeline$/)
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
  })

  test('at 390 by 844 px, on the page "Timeline", "Menu" opens the panel with the full width and the shade, and a tap on the shade closes it', async ({ page }) => {
    await openReference(page, NARROW, '#/timeline')
    await menu(page).click()
    const panel = await rect(menuPanel(page))
    expect(panel.top).toBe(BAR_PX)
    expect(panel.left).toBe(0)
    expect(panel.width).toBe(NARROW.width)
    await expect(page.locator('.bar-shade')).toBeVisible()
    for (const row of await referenceRows(page).all()) expect((await rect(row)).height).toBe(48)
    await page.mouse.click(200, 700)
    await expect(menuPanel(page)).toBeHidden()
    await expect(page.locator('.bar-shade')).toHaveCount(0)
    await expect(page).toHaveURL(/#\/timeline$/)
  })

  test('a change of the layout closes the menu panel of the page "Timeline", in the two directions', async ({ page }) => {
    await openReference(page, NARROW, '#/timeline')
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await page.setViewportSize(WIDE)
    await expect(page.locator('.app')).toHaveAttribute('data-layout', 'wide')
    await expect(menuPanel(page)).toBeHidden()
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
    await menu(page).click()
    await expect(menuPanel(page)).toBeVisible()
    await page.setViewportSize(NARROW)
    await expect(page.locator('.app')).toHaveAttribute('data-layout', 'narrow')
    await expect(menuPanel(page)).toBeHidden()
    await expect(page.locator('.bar-shade')).toHaveCount(0)
    await expect(menu(page)).toHaveAttribute('aria-expanded', 'false')
  })

  test('the map page has no "Menu": its bar has one link back to the book', async ({ page }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp.size)
      await page.goto('./#/book/joshua/map')
      const bar = page.locator('header.map-bar')
      await expect(bar.getByRole('link')).toHaveText(['‹ Joshua'])
      await expect(bar.locator('a, button')).toHaveCount(1)
      await expect(menu(page)).toHaveCount(0)
      await expect(menuPanel(page)).toHaveCount(0)
    }
  })
})

// "Menu" and the menu panel: the parts that the top bars of the wall, of the reading page, and of the pages of
// the Reference section share. docs/DESIGN.md sections 9.2, 9.6, 9.7, and 28.3, docs/TASKS.md Task 22 steps 3,
// 11, and 12, Task 65, and Task 66.
// - "Menu": the control at the right of the bar, in the wide layout and in the narrow layout. It opens the menu panel.
// - The menu panel: a pop-up below "Menu" in the wide layout, and a panel with the full width in the narrow layout.
//   Its last rows are the links to the pages of the Reference section, in a nav with the label "Reference".
//   src/usePopupLeft.ts places the pop-up.
// - DarkModeRow: the dark mode switch, a row of the menu panel of each page that has "Menu". docs/DESIGN.md
//   sections 18.3 and 29, docs/TASKS.md Task 67.
// - BarWithMenu: a top bar with "Menu" at the right, the shade of the narrow layout, and the menu panel. The wall
//   and the pages of the Reference section use it. Its menu panel has the row "Dark mode", a thin line, and the
//   links. The reading page has its own bar, with the same "Menu" and panel.

import { useCallback, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from 'react'
import { setDarkMode, useDarkMode } from './data/darkMode.ts'
import { connectionsHref, sourcesHref, timelineHref } from './router.ts'
import type { ScreenLayout } from './screenLayout.ts'
import { usePanelKeys } from './usePanelKeys.ts'
import { usePopupLeft } from './usePopupLeft.ts'

/** A page of the Reference section. The code name of "Connections" stays "quotations": docs/DESIGN.md section 26. */
export type ReferencePage = 'timeline' | 'quotations' | 'sources'

const REFERENCE_PAGES: { page: ReferencePage; name: string; href: string }[] = [
  { page: 'timeline', name: 'Timeline', href: timelineHref() },
  { page: 'quotations', name: 'Connections', href: connectionsHref() },
  { page: 'sources', name: 'Sources', href: sourcesHref() },
]

/** The place of 14 px for the check mark at the left of a row of a list. The selected row has the check mark. */
export function Check({ on }: { on: boolean }) {
  return (
    <svg className="tr-check" aria-hidden="true" viewBox="0 0 14 14" width="14" height="14">
      {on && <path d="M2 7.5l3.2 3.2L12 3.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

interface ReferenceLinksProps {
  /** On a page of the Reference section: that page. Each row then has the place for a check mark. */
  current?: ReferencePage
  /** A click on the row of the current page: it closes the menu panel, and the page does not change. */
  onCurrent?: () => void
}

/**
 * The three links to the pages of the Reference section. On the wall and on the reading page, no link is marked.
 * On a page of the Reference section, the row of that page has the check mark, the weight 600, and
 * `aria-current="page"`. docs/DESIGN.md section 28.6.
 */
function ReferenceLinks({ current, onCurrent }: ReferenceLinksProps) {
  const marked = current !== undefined
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onCurrent?.()
  }
  return (
    <nav className="menu-links" aria-label="Reference">
      {REFERENCE_PAGES.map((p) => {
        const here = p.page === current
        return (
          <a
            key={p.page}
            className={marked ? 'menu-row menu-check' : 'menu-row'}
            href={p.href}
            aria-current={here ? 'page' : undefined}
            onClick={here ? onClick : undefined}
          >
            {marked && <Check on={here} />}
            {p.name}
          </a>
        )
      })}
    </nav>
  )
}

/**
 * The dark mode switch: the row "Dark mode", with the state "On" or "Off" at the right. Its name is "Dark mode"; the
 * state is aria-pressed. A tap changes each color of the page at once, and the panel stays open. One selection applies
 * to each page. `checkPlace`: on a page of the Reference section, the row has the empty place of a check mark at the
 * left, so that the words start below the page names. docs/DESIGN.md sections 18.3 and 29.3.
 */
export function DarkModeRow({ checkPlace = false }: { checkPlace?: boolean }) {
  const darkOn = useDarkMode()
  return (
    <button type="button" className={checkPlace ? 'menu-row menu-check' : 'menu-row'} aria-pressed={darkOn} onClick={() => setDarkMode(!darkOn)}>
      {checkPlace && <Check on={false} />}
      Dark mode
      <span className="menu-state" aria-hidden="true">
        {darkOn ? 'On' : 'Off'}
      </span>
    </button>
  )
}

const MENU_PANEL_ID = 'menu-panel'

interface MenuButtonProps {
  open: boolean
  onToggle: () => void
  buttonRef: RefObject<HTMLButtonElement | null>
}

/** "Menu", at the right of the bar, in the two layouts. It shows the word "Menu" only. docs/DESIGN.md section 28.2 item 3. */
export function MenuButton({ open, onToggle, buttonRef }: MenuButtonProps) {
  return (
    <button type="button" ref={buttonRef} className="bar-menu" aria-expanded={open} aria-controls={MENU_PANEL_ID} onClick={onToggle}>
      Menu
    </button>
  )
}

interface MenuPanelProps extends ReferenceLinksProps {
  open: boolean
  layout: ScreenLayout
  panelRef: RefObject<HTMLDivElement | null>
  /** Wide layout: the left side of the pop-up, from usePopupLeft. */
  left: number | null
  /** The rows above the links: on the reading page, the five switch rows and a line; on the other pages, the row "Dark mode" and a line. */
  children?: ReactNode
}

/**
 * The menu panel. The rows are the same in the two layouts. Wide layout: a pop-up below "Menu", 340 px wide,
 * with no shade. Narrow layout: a panel below the bar, with the full width. docs/DESIGN.md section 28.3.
 */
export function MenuPanel({ open, layout, panelRef, left, current, onCurrent, children }: MenuPanelProps) {
  const style: CSSProperties = layout === 'wide' && left !== null ? { left } : {}
  return (
    <div className="menu-panel" id={MENU_PANEL_ID} ref={panelRef} data-layout={layout} hidden={!open} style={style}>
      {children}
      <ReferenceLinks current={current} onCurrent={onCurrent} />
    </div>
  )
}

interface BarWithMenuProps {
  /** The class of the header: `wall-bar` or `ref-bar`. */
  className: string
  layout: ScreenLayout
  /** On a page of the Reference section: that page. */
  current?: ReferencePage
  /** The items at the left of the bar, before "Menu". */
  children?: ReactNode
}

/**
 * A top bar with "Menu" at the right, in the two layouts, and its menu panel: a pop-up in the wide layout, and a
 * panel with the shade in the narrow layout. The menu panel has the row "Dark mode", a thin line, and the three links.
 * When the panel opens, the focus goes to its first row, as on the reading page. A second click on "Menu", a click
 * outside the pop-up, a tap on the shade, and the Escape key close the menu panel. After the Escape key, the focus
 * goes back to "Menu". A change of the layout closes the menu panel. docs/DESIGN.md sections 28.3, 28.4, 28.6, and 29.3.
 */
export function BarWithMenu({ className, layout, current, children }: BarWithMenuProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  // A change of the layout closes the menu panel. docs/DESIGN.md section 28.3 rule 7.
  const [menuLayout, setMenuLayout] = useState(layout)
  if (menuLayout !== layout) {
    setMenuLayout(layout)
    setOpen(false)
  }
  const close = useCallback(() => {
    setOpen(false)
    menuRef.current?.focus()
  }, [])
  const closeOutside = useCallback(() => setOpen(false), [])
  usePanelKeys(open, panelRef, 'button, a[href]', close)
  const left = usePopupLeft(open && layout === 'wide', menuRef, panelRef, closeOutside)
  return (
    <>
      <header className={className}>
        {children}
        <MenuButton open={open} onToggle={() => setOpen((m) => !m)} buttonRef={menuRef} />
      </header>
      {open && layout === 'narrow' && <div className="bar-shade" onClick={() => setOpen(false)} />}
      <MenuPanel open={open} layout={layout} panelRef={panelRef} left={left} current={current} onCurrent={close}>
        <DarkModeRow checkPlace={current !== undefined} />
        <div className="menu-rule" aria-hidden="true" />
      </MenuPanel>
    </>
  )
}

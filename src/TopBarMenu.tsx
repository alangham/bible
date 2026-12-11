// The parts that the top bar of the wall and the top bar of the reading page share. docs/DESIGN.md
// sections 9.2, 9.6, 9.7, and 28.3, docs/TASKS.md Task 22 steps 3, 11, and 12, and Task 65.
// - "Menu": the control at the right of the bar, in the wide layout and in the narrow layout. It opens the menu panel.
// - The menu panel: a pop-up below "Menu" in the wide layout, and a panel with the full width in the narrow layout.
//   Its last rows are the links to the pages of the Reference section, in a nav with the label "Reference".
//   src/usePopupLeft.ts places the pop-up.

import type { CSSProperties, ReactNode, RefObject } from 'react'
import { connectionsHref, sourcesHref, timelineHref } from './router.ts'
import type { ScreenLayout } from './screenLayout.ts'

const REFERENCE_PAGES = [
  { name: 'Timeline', href: timelineHref() },
  { name: 'Connections', href: connectionsHref() },
  { name: 'Sources', href: sourcesHref() },
]

/** The three links to the pages of the Reference section. No link is marked as the current page. */
function ReferenceLinks({ className, linkClassName }: { className: string; linkClassName?: string }) {
  return (
    <nav className={className} aria-label="Reference">
      {REFERENCE_PAGES.map((p) => (
        <a key={p.name} className={linkClassName} href={p.href}>
          {p.name}
        </a>
      ))}
    </nav>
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

interface MenuPanelProps {
  open: boolean
  layout: ScreenLayout
  panelRef: RefObject<HTMLDivElement | null>
  /** Wide layout: the left side of the pop-up, from usePopupLeft. */
  left: number | null
  /** The rows above the links: on the reading page, the five switch rows and a line. */
  children?: ReactNode
}

/**
 * The menu panel. The rows are the same in the two layouts. Wide layout: a pop-up below "Menu", 340 px wide,
 * with no shade. Narrow layout: a panel below the bar, with the full width. docs/DESIGN.md section 28.3.
 */
export function MenuPanel({ open, layout, panelRef, left, children }: MenuPanelProps) {
  const style: CSSProperties = layout === 'wide' && left !== null ? { left } : {}
  return (
    <div className="menu-panel" id={MENU_PANEL_ID} ref={panelRef} data-layout={layout} hidden={!open} style={style}>
      {children}
      <ReferenceLinks className="menu-links" linkClassName="menu-row" />
    </div>
  )
}

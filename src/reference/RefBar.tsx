// The top bar of the pages of the Reference section: "Timeline", "Connections", and "Sources".
// docs/DESIGN.md sections 7.8 and 28.6, docs/TASKS.md Task 15 step 3 and Task 66.
// "Books" at the left goes back to the wall. "Menu" at the right opens the menu panel with the three pages.
// The row of the current page has the check mark. The map page has its own bar, with the same CSS rules.

import type { ScreenLayout } from '../screenLayout.ts'
import { BarWithMenu, type ReferencePage } from '../TopBarMenu.tsx'

export function RefBar({ current, layout }: { current: ReferencePage; layout: ScreenLayout }) {
  return (
    <BarWithMenu className="ref-bar" layout={layout} current={current}>
      <a className="ref-books" href="#/">
        <span aria-hidden="true">‹ </span>Books
      </a>
    </BarWithMenu>
  )
}

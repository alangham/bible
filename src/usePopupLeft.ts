// The place of a pop-up of the wide layout: the menu panel, and the translation list of the reading page.
// docs/DESIGN.md sections 9.5 and 28.3 rule 4, docs/TASKS.md Task 65.

import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'

/** The width of a pop-up of the wide layout, in px. docs/DESIGN.md sections 9.5 and 28.3 rule 4. */
const POPUP_PX = 340
/** The smallest distance of a pop-up from each side of the window, in px. */
const POPUP_SIDE_PX = 12

/**
 * The left side of a pop-up of the wide layout, in px: its center is below the center of its control, and it
 * stays 12 px or more from each side of the window. A pointer down outside the pop-up and outside its control
 * calls `onOutside`. `active` is true while the pop-up is open in the wide layout. `place` is a value that
 * changes when the control moves, for example the chapter in the bar. The layout effect places the pop-up
 * before the browser paints.
 */
export function usePopupLeft(
  active: boolean,
  controlRef: RefObject<HTMLElement | null>,
  popupRef: RefObject<HTMLElement | null>,
  onOutside: () => void,
  place?: unknown,
): number | null {
  const [left, setLeft] = useState<number | null>(null)
  useLayoutEffect(() => {
    if (!active) return
    const placePopup = () => {
      const r = controlRef.current?.getBoundingClientRect()
      if (!r) return
      const width = document.documentElement.clientWidth
      setLeft(Math.max(POPUP_SIDE_PX, Math.min(r.left + r.width / 2 - POPUP_PX / 2, width - POPUP_SIDE_PX - POPUP_PX)))
    }
    placePopup()
    window.addEventListener('resize', placePopup)
    return () => window.removeEventListener('resize', placePopup)
  }, [active, controlRef, place])
  useEffect(() => {
    if (!active) return
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!popupRef.current?.contains(t) && !controlRef.current?.contains(t)) onOutside()
    }
    window.addEventListener('pointerdown', onDown)
    return () => window.removeEventListener('pointerdown', onDown)
  }, [active, controlRef, popupRef, onOutside])
  return left
}

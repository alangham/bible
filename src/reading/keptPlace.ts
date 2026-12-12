// The kept place: the verse at the top of the page stays at its place across a change of the translation, of the
// text size, or of the switch "Study notes". docs/DESIGN.md sections 8.5, 10.5, and 20.7, docs/TASKS.md Task 70.
//
// The module does not call document, window, or Date. It gets a page port: the reading page gives the browser
// adapter, and src/reading/keptPlace.test.ts gives a fake page.
//
// - Translation: the page puts the verse back at each change of a chapter. The kept place ends when each chapter that
//   was on the page shows the new translation, after KEEP_MS, or at a reader action.
// - Text size: the page puts the verse back one time, before the browser paints. The kept place ends at once.
// - The switch "Study notes": the page puts the verse back at each change of a chapter. The kept place ends after
//   KEEP_MS, or at a reader action.

import type { Translation } from '../data/translation.ts'

/** The height of the top bar, in px. The kept verse is the first verse number at this line or below it. */
export const BAR_PX = 52
/** How long a kept place stays, in ms. An old place is not used. */
export const KEEP_MS = 5000
/** The actions of the reader that end a kept place: the reader scrolls or reads on. */
export const READER_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const

/** One verse number on the page. */
export interface PageVerse {
  book: string
  chapter: number
  verse: number
  /** The distance from the top of the screen, in px. */
  readonly top: number
}

/** One chapter on the page. */
export interface PageChapter {
  book: string
  chapter: number
  /** The translation of the text of the chapter (`data-translation`), or none while the first text loads. */
  translation: string | undefined
}

/** What the kept place reads from the page and does to it. */
export interface PagePort {
  /** The verse numbers on the page, in page order. */
  verses(): PageVerse[]
  /** The chapters on the page, in page order. */
  chapters(): PageChapter[]
  /** Scrolls the page by a distance in px. */
  scrollBy(px: number): void
  /** Calls the listener at each reader action. Returns a function that removes the listener. */
  onReaderAction(listener: () => void): () => void
  /** The time now, in ms. */
  now(): number
}

/** What changes: the translation, with the new translation, the text size, or the switch "Study notes". */
export type Trigger = { kind: 'translation'; translation: Translation } | { kind: 'text-size' } | { kind: 'study-notes' }

/** The kept place of the reading page. */
export interface KeptPlace {
  /** Takes the place of the verse at the top of the page, before the change. It replaces the kept place that exists. */
  keep(trigger: Trigger): void
  /** A chapter changed its height. If a kept place exists, the page puts the verse back. */
  changed(): void
  /** The kept place ends, and the listener of the reader actions is removed. */
  stop(): void
}

/** The place of the verse at the top of the page, and its trigger. */
interface Place {
  trigger: Trigger
  book: string
  c: number
  v: number
  /** The distance of the verse number from the top of the screen, in px. */
  top: number
  /** When the place was taken, in ms. */
  at: number
  /** The chapters on the page when the place was taken, as "<book> <chapter>". */
  chapters: string[]
}

const chapterKey = (book: string, chapter: number) => `${book} ${chapter}`

export function keptPlace(page: PagePort): KeptPlace {
  let place: Place | null = null
  let removeListener: (() => void) | null = null

  const end = () => {
    place = null
    removeListener?.()
    removeListener = null
  }

  /**
   * Scrolls so that the kept verse is at its old distance from the top of the screen. If the text has no verse with
   * that number, the verse before it. False if the chapter of the verse is not on the page.
   */
  const putBack = (p: Place): boolean => {
    if (!page.chapters().some((c) => c.book === p.book && c.chapter === p.c)) return false
    let best: PageVerse | null = null
    for (const number of page.verses()) {
      if (number.book !== p.book || number.chapter !== p.c) continue
      if (number.verse <= p.v && number.verse > (best?.verse ?? 0)) best = number
    }
    if (best) page.scrollBy(best.top - p.top)
    return true
  }

  return {
    keep(trigger) {
      end()
      const number = page.verses().find((n) => n.top >= BAR_PX)
      if (!number) return
      place = {
        trigger,
        book: number.book,
        c: number.chapter,
        v: number.verse,
        top: number.top,
        at: page.now(),
        chapters: page.chapters().map((c) => chapterKey(c.book, c.chapter)),
      }
      removeListener = page.onReaderAction(end)
    },

    changed() {
      const p = place
      if (!p) return
      if (page.now() - p.at > KEEP_MS || !putBack(p)) {
        end()
        return
      }
      const { trigger } = p
      if (trigger.kind === 'text-size') end()
      else if (trigger.kind === 'translation') {
        const waiting = page.chapters().some((c) => p.chapters.includes(chapterKey(c.book, c.chapter)) && c.translation !== trigger.translation)
        if (!waiting) end()
      }
    },

    stop: end,
  }
}

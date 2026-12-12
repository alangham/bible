// The kept place of src/reading/keptPlace.ts, with a fake page. docs/TASKS.md Task 70 step 5, and docs/DESIGN.md
// sections 8.5, 10.5, and 20.7.

import { describe, expect, it } from 'vitest'
import { KEEP_MS, keptPlace, type PageChapter, type PagePort, type PageVerse } from './keptPlace.ts'

/**
 * A fake page. Each verse number has a place in the page, in px. The top of a verse number on the screen is its place
 * less the scroll. The fake page records each scroll.
 */
class FakePage implements PagePort {
  scroll = 0
  time = 1000
  scrolls: number[] = []
  listeners = new Set<() => void>()
  numbers: { book: string; chapter: number; verse: number; y: number }[] = []
  sections: PageChapter[] = []

  /** Adds a chapter with verse numbers 24 px apart, from the place y. */
  addChapter(book: string, chapter: number, translation: string, verses: number[], y: number) {
    this.sections.push({ book, chapter, translation })
    verses.forEach((verse, i) => this.numbers.push({ book, chapter, verse, y: y + i * 24 }))
  }

  /** The text of a chapter changes: new verse numbers, and a new translation. */
  setChapter(book: string, chapter: number, translation: string, verses: number[], y: number) {
    this.numbers = this.numbers.filter((n) => n.book !== book || n.chapter !== chapter)
    const section = this.sections.find((s) => s.book === book && s.chapter === chapter)!
    section.translation = translation
    verses.forEach((verse, i) => this.numbers.push({ book, chapter, verse, y: y + i * 24 }))
    this.numbers.sort((a, b) => a.y - b.y)
  }

  /** Every verse number moves down by a distance in px: the text above it is higher. */
  grow(px: number) {
    for (const n of this.numbers) n.y += px
  }

  /** A reader action, for example a wheel event. */
  readerAction() {
    for (const listener of [...this.listeners]) listener()
  }

  verses(): PageVerse[] {
    return this.numbers.map(({ book, chapter, verse, y }) => ({ book, chapter, verse, top: y - this.scroll }))
  }

  chapters(): PageChapter[] {
    return this.sections.map((s) => ({ ...s }))
  }

  scrollBy(px: number) {
    this.scroll += px
    this.scrolls.push(px)
  }

  onReaderAction(listener: () => void) {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  now() {
    return this.time
  }

  /** The top on the screen of one verse number. */
  topOf(book: string, chapter: number, verse: number): number {
    const n = this.numbers.find((x) => x.book === book && x.chapter === chapter && x.verse === verse)!
    return n.y - this.scroll
  }
}

const VERSES = Array.from({ length: 20 }, (_, i) => i + 1)

/** John 3 and John 4 in the Berean Standard Bible, with the page scrolled so that John 3:5 is at 60 px. */
function johnPage(): FakePage {
  const page = new FakePage()
  page.addChapter('john', 3, 'bsb', VERSES, 100)
  page.addChapter('john', 4, 'bsb', VERSES, 700)
  page.scroll = 100 + 4 * 24 - 60
  return page
}

describe('keep: the verse at the top of the page', () => {
  it('takes the first verse number whose top is 52 px or more', () => {
    const page = johnPage()
    // John 3:4 is at 36 px, below the top of the screen but behind the top bar. John 3:5 is at 60 px.
    expect(page.topOf('john', 3, 4)).toBe(36)
    expect(page.topOf('john', 3, 5)).toBe(60)
    const kept = keptPlace(page)
    kept.keep({ kind: 'study-notes' })
    page.grow(40)
    kept.changed()
    expect(page.topOf('john', 3, 5)).toBe(60)
  })

  it('takes a verse number at exactly 52 px', () => {
    const page = johnPage()
    page.scroll += 8
    expect(page.topOf('john', 3, 5)).toBe(52)
    const kept = keptPlace(page)
    kept.keep({ kind: 'study-notes' })
    page.grow(40)
    kept.changed()
    expect(page.topOf('john', 3, 5)).toBe(52)
  })
})

describe('changed: the page puts the verse back', () => {
  it('puts back the verse before it when the new text does not have the verse', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'translation', translation: 'kjv' })
    // The new text of John 3 has no verse 5, and the text above it is 30 px higher.
    page.setChapter('john', 3, 'kjv', [1, 2, 3, 4, 6, 7, 8], 130)
    kept.changed()
    expect(page.scrolls).toHaveLength(1)
    expect(page.topOf('john', 3, 4)).toBe(60)
  })

  it('ends the kept place when the chapter of the verse is not on the page', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'study-notes' })
    page.sections = page.sections.filter((s) => s.chapter !== 3)
    page.numbers = page.numbers.filter((n) => n.chapter !== 3)
    kept.changed()
    expect(page.scrolls).toHaveLength(0)
    expect(page.listeners.size).toBe(0)
    page.addChapter('john', 3, 'bsb', VERSES, 400)
    kept.changed()
    expect(page.scrolls).toHaveLength(0)
  })
})

describe('the trigger: translation', () => {
  it('stays while one chapter that was on the page shows the old translation, and ends when each one shows the new translation', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'translation', translation: 'kjv' })

    page.setChapter('john', 4, 'kjv', VERSES, 700)
    kept.changed()
    expect(page.listeners.size).toBe(1)

    page.setChapter('john', 3, 'kjv', VERSES, 120)
    kept.changed()
    expect(page.topOf('john', 3, 5)).toBe(60)
    expect(page.listeners.size).toBe(0)

    // The kept place ended: a later change does not scroll.
    const scrolls = page.scrolls.length
    page.grow(50)
    kept.changed()
    expect(page.scrolls).toHaveLength(scrolls)
  })

  it('does not wait for a chapter that was not on the page when the place was taken', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'translation', translation: 'web' })
    page.addChapter('john', 5, 'bsb', VERSES, 1300)
    page.setChapter('john', 3, 'web', VERSES, 100)
    page.setChapter('john', 4, 'web', VERSES, 700)
    kept.changed()
    expect(page.listeners.size).toBe(0)
  })
})

describe('the trigger: the switch "Study notes"', () => {
  it('does not end when each chapter changed, and ends after KEEP_MS', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'study-notes' })
    page.grow(30)
    kept.changed()
    page.grow(30)
    kept.changed()
    expect(page.topOf('john', 3, 5)).toBe(60)
    expect(page.listeners.size).toBe(1)

    page.time += KEEP_MS + 1
    kept.changed()
    expect(page.listeners.size).toBe(0)
  })

  it('still puts the verse back at exactly KEEP_MS', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'study-notes' })
    page.time += KEEP_MS
    page.grow(30)
    kept.changed()
    expect(page.topOf('john', 3, 5)).toBe(60)
  })
})

describe('the end of a kept place', () => {
  it('after KEEP_MS, changed() does not scroll, and the kept place ends', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'translation', translation: 'kjv' })
    page.time += KEEP_MS + 1
    page.setChapter('john', 3, 'kjv', VERSES, 140)
    kept.changed()
    expect(page.scrolls).toHaveLength(0)
    expect(page.listeners.size).toBe(0)
  })

  it('a reader action ends the kept place, and changed() then does not scroll', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'translation', translation: 'kjv' })
    page.readerAction()
    expect(page.listeners.size).toBe(0)
    page.setChapter('john', 3, 'kjv', VERSES, 140)
    kept.changed()
    expect(page.scrolls).toHaveLength(0)
  })
})

describe('the trigger: text size', () => {
  it('scrolls one time at the first changed(), and then the kept place ends', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'text-size' })
    page.grow(60)
    kept.changed()
    expect(page.scrolls).toEqual([60])
    expect(page.topOf('john', 3, 5)).toBe(60)
    expect(page.listeners.size).toBe(0)

    page.grow(60)
    kept.changed()
    expect(page.scrolls).toEqual([60])
  })
})

describe('keep and stop', () => {
  it('a second keep replaces the first', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'translation', translation: 'kjv' })
    // The reader scrolls 24 px with no reader action that the page sees, then changes the text size.
    page.scroll += 24
    kept.keep({ kind: 'text-size' })
    expect(page.listeners.size).toBe(1)
    page.grow(60)
    kept.changed()
    // The second place is John 3:6 at 60 px. The first place was John 3:5 at 60 px.
    expect(page.topOf('john', 3, 6)).toBe(60)
    // The text size ends at once: the first place does not come back.
    expect(page.listeners.size).toBe(0)
    page.setChapter('john', 3, 'kjv', VERSES, 200)
    kept.changed()
    expect(page.scrolls).toHaveLength(1)
  })

  it('stop() removes the listener of the reader actions', () => {
    const page = johnPage()
    const kept = keptPlace(page)
    kept.keep({ kind: 'study-notes' })
    expect(page.listeners.size).toBe(1)
    kept.stop()
    expect(page.listeners.size).toBe(0)
    page.grow(30)
    kept.changed()
    expect(page.scrolls).toHaveLength(0)
  })

  it('keeps no place when no verse number is at 52 px or below', () => {
    const page = johnPage()
    page.scroll = 5000
    const kept = keptPlace(page)
    kept.keep({ kind: 'study-notes' })
    expect(page.listeners.size).toBe(0)
  })
})

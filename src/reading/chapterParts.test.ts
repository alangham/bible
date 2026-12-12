// The chapter parts of src/reading/chapterParts.ts. docs/TASKS.md Task 69 step 3, and docs/DESIGN.md sections 13.4,
// 19.5, 19.6, 20.5, and 20.8. The tests read the real files in public/data/.

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { BookLinks } from '../data/links.ts'
import type { BookNotes } from '../data/notes.ts'
import type { AboutPsalm, StudyFile } from '../data/studyNotes.ts'
import type { BookText } from '../data/text.ts'
import type { Translation } from '../data/translation.ts'
import { chapterParts, type ChapterInput, type FileState, type TextState } from './chapterParts.ts'

const read = <T,>(path: string) => JSON.parse(readFileSync(new URL(`../../public/data/${path}`, import.meta.url), 'utf8')) as T
const FOLDER: Record<Translation, string> = { bsb: 'text', kjv: 'text-kjv', web: 'text-web' }

const loaded = <T,>(value: T): FileState<T> => ({ state: 'loaded', value })
const LOADING = { state: 'loading' } as const
const FAILED = { state: 'failed' } as const
const text = (book: string, translation: Translation): TextState => ({ state: 'loaded', translation, value: read<BookText>(`${FOLDER[translation]}/${book}.json`) })

/** The input of a chapter with each file loaded, in the selected translation, with the switch "Study notes" on. */
function input(book: string, chapter: number, translation: Translation, change: Partial<ChapterInput> = {}): ChapterInput {
  return {
    book,
    chapter,
    selected: translation,
    studyNotes: true,
    text: text(book, translation),
    links: loaded(read<BookLinks>(`links/${book}.json`)),
    notes: loaded(read<BookNotes>(`notes/${book}.json`)),
    psalms: book === 'psalms' ? loaded(read<{ psalms: AboutPsalm[] }>('study/about-psalms.json').psalms) : undefined,
    study: loaded(read<StudyFile>(`study/${book}.json`)),
    ...change,
  }
}

/** The ids of the links with a mark in a chapter, on a verse or on a heading. */
function markedLinks(parts: ReturnType<typeof chapterParts>): Set<string> {
  const ends = [...parts.marks!.verses.values(), ...parts.marks!.headings.values()].flat()
  return new Set(ends.map((end) => end.link.id))
}

/** The verses of each group of blocks with a notes control. */
function controlVerses(parts: ReturnType<typeof chapterParts>): string[] {
  return [...parts.controls!.values()].flat().map(({ group }) => `${group.v[0]}-${group.v[1]}`)
}

describe('the marks and the notes controls of Romans 16: docs/DESIGN.md sections 13.4 and 20.8', () => {
  it('the World English Bible has no mark for the links h1733 and o3395, and no notes control for 16:25 to 16:27', () => {
    const parts = chapterParts(input('romans', 16, 'web'))
    expect(parts.translation).toBe('web')
    const marked = markedLinks(parts)
    expect(marked.has('h1733')).toBe(false)
    expect(marked.has('o3395')).toBe(false)
    expect(controlVerses(parts)).not.toContain('25-27')
    expect(controlVerses(parts)).toHaveLength(11)
  })

  it('the Berean Standard Bible has the marks of the two links, and the notes control for 16:25 to 16:27 after block 29', () => {
    const parts = chapterParts(input('romans', 16, 'bsb'))
    const marked = markedLinks(parts)
    expect(marked.has('h1733')).toBe(true)
    expect(marked.has('o3395')).toBe(true)
    expect(parts.controls!.get(29)?.map(({ group }) => group.v)).toEqual([[25, 27]])
    expect(parts.controls!.get(29)![0].notes.map((note) => note.id)).toEqual(['25648', '25647', '25649'])
    expect(controlVerses(parts)).toHaveLength(12)
  })

  it('has no notes controls with the switch "Study notes" off, while the study file loads, or if it failed', () => {
    expect(chapterParts(input('romans', 16, 'bsb', { studyNotes: false, study: undefined })).controls).toBeNull()
    expect(chapterParts(input('romans', 16, 'bsb', { study: LOADING })).controls).toBeNull()
    expect(chapterParts(input('romans', 16, 'bsb', { study: FAILED })).controls).toBeNull()
  })
})

describe('the chapter notes: docs/DESIGN.md sections 19.5 and 20.5', () => {
  it('Psalm 3 has no Biblica note: the chapter notes are its Aquifer note', () => {
    const notes = chapterParts(input('psalms', 3, 'bsb')).notes
    expect(notes).toMatchObject({ kind: 'aquifer', note: { id: '24356', psalm: 3 } })
  })

  it('Psalm 1: the chapter notes are Biblica notes', () => {
    const notes = chapterParts(input('psalms', 1, 'bsb')).notes
    expect(notes?.kind).toBe('biblica')
  })

  it('a Biblica notes file that failed: the chapter notes are "failed"', () => {
    expect(chapterParts(input('romans', 8, 'bsb', { notes: FAILED })).notes).toBeNull()
    expect(chapterParts(input('psalms', 1, 'bsb', { notes: FAILED })).notes).toBeNull()
  })

  it('Psalms: a failed file of the 132 psalms with no Biblica note in the chapter is "failed"; Psalm 1 keeps its Biblica notes', () => {
    expect(chapterParts(input('psalms', 3, 'bsb', { psalms: FAILED })).notes).toBeNull()
    expect(chapterParts(input('psalms', 1, 'bsb', { psalms: FAILED })).notes?.kind).toBe('biblica')
  })
})

describe('the shown translation', () => {
  it('a selected translation with the old text loaded gives the old translation, and its marks', () => {
    const parts = chapterParts(input('romans', 16, 'web', { text: text('romans', 'bsb') }))
    expect(parts.translation).toBe('bsb')
    expect(markedLinks(parts).has('h1733')).toBe(true)
    expect(controlVerses(parts)).toContain('25-27')
  })

  it('with no text and no failure, it is the selected translation', () => {
    expect(chapterParts(input('romans', 16, 'kjv', { text: LOADING })).translation).toBe('kjv')
  })
})

describe('loaded: docs/DESIGN.md section 19.6', () => {
  it('is false while one file loads', () => {
    expect(chapterParts(input('romans', 16, 'bsb', { text: LOADING })).loaded).toBe(false)
    expect(chapterParts(input('romans', 16, 'bsb', { links: LOADING })).loaded).toBe(false)
    expect(chapterParts(input('romans', 16, 'bsb', { notes: LOADING })).loaded).toBe(false)
    expect(chapterParts(input('romans', 16, 'bsb', { study: LOADING })).loaded).toBe(false)
    expect(chapterParts(input('psalms', 3, 'bsb', { psalms: LOADING })).loaded).toBe(false)
  })

  it('is true when each file loaded or failed', () => {
    expect(chapterParts(input('romans', 16, 'bsb')).loaded).toBe(true)
    expect(chapterParts(input('romans', 16, 'bsb', { links: FAILED, notes: FAILED, study: FAILED })).loaded).toBe(true)
    expect(chapterParts(input('psalms', 3, 'bsb', { psalms: FAILED })).loaded).toBe(true)
  })

  it('is true when the text failed, also while the other files load', () => {
    const failed: TextState = { state: 'failed', translation: 'kjv', message: 'romans.json: HTTP 404' }
    expect(chapterParts(input('romans', 16, 'kjv', { text: failed, links: LOADING, notes: LOADING, study: LOADING })).loaded).toBe(true)
  })

  it('counts the study file only with the switch "Study notes" on', () => {
    expect(chapterParts(input('romans', 16, 'bsb', { studyNotes: false, study: undefined })).loaded).toBe(true)
    expect(chapterParts(input('romans', 16, 'bsb', { studyNotes: false, study: LOADING })).loaded).toBe(true)
    expect(chapterParts(input('romans', 16, 'bsb', { studyNotes: true, study: undefined })).loaded).toBe(false)
  })
})

describe('the read-with list', () => {
  it('is the list of the links file, and empty if the links did not load', () => {
    const links = read<BookLinks>('links/romans.json')
    expect(chapterParts(input('romans', 8, 'bsb')).readWith).toEqual(links.readWith[8])
    expect(chapterParts(input('romans', 8, 'bsb', { links: FAILED })).readWith).toEqual([])
    expect(chapterParts(input('romans', 8, 'bsb', { links: FAILED })).marks).toBeUndefined()
    expect(chapterParts(input('romans', 8, 'bsb', { links: LOADING })).marks).toBeUndefined()
  })
})

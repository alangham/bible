// The chapter parts: what one chapter on the reading page shows from its five files. docs/TASKS.md Task 69, and the
// rules of docs/DESIGN.md sections 13.4, 19.5, 19.6, 20.5, and 20.8. A pure function: no fetch, no React, no DOM.
// src/reading/ChapterSection.tsx loads the files and draws the result.

import { marksOf, type BookLinks, type ChapterRef } from '../data/links.ts'
import { notesOfChapter, type BookNotes } from '../data/notes.ts'
import type { AboutPsalm, AquiferNote, StudyFile, StudyGroupData } from '../data/studyNotes.ts'
import type { BookText, ChapterText } from '../data/text.ts'
import type { Translation } from '../data/translation.ts'
import type { ChapterNotes } from './AboutChapter.tsx'

/** The state of one file: it loads, it did not load, or it loaded with its value. */
export type FileState<T> = { state: 'loading' } | { state: 'failed' } | { state: 'loaded'; value: T }

/**
 * The state of the text of the book. A text that loaded and a text that failed carry their translation. When the
 * reader selects a different translation, the old text stays in this state until the new text loads or fails.
 */
export type TextState = { state: 'loading' } | { state: 'failed'; translation: Translation; message: string } | { state: 'loaded'; translation: Translation; value: BookText }

export interface ChapterInput {
  book: string
  chapter: number
  /** The translation that the reader selected. */
  selected: Translation
  /** The state of the switch "Study notes". */
  studyNotes: boolean
  text: TextState
  links: FileState<BookLinks>
  /** The Biblica notes of the book. */
  notes: FileState<BookNotes>
  /** The 132 psalms of section 20.5. An input for the book Psalms only. */
  psalms?: FileState<AboutPsalm[]>
  /** The study file of the book. An input only with the switch "Study notes" on. */
  study?: FileState<StudyFile>
}

/** The marks of one chapter, as marksOf gives them. */
export type Marks = ReturnType<typeof marksOf>

/** One group of blocks with its Aquifer notes, in the order of the source file. */
export interface StudyGroup {
  group: StudyGroupData
  notes: AquiferNote[]
}

/** The notes controls of a chapter: the index of the last block of a group of blocks -> the groups of blocks that end there. */
export type NotesControls = ReadonlyMap<number, StudyGroup[]>

export interface ChapterParts {
  /** The translation of the text on the page. */
  translation: Translation
  /** The chapter of the text, or undefined. */
  chapter: ChapterText | undefined
  /** The marks of the shown translation. Undefined while the links load, or if they failed. */
  marks: Marks | undefined
  /** The read-with list of the chapter. Empty if the links did not load. */
  readWith: ChapterRef[]
  /** The notes of "About this chapter": undefined for none, and null if a file that the chapter needs did not load. */
  notes: ChapterNotes | undefined
  /** Null with the switch "Study notes" off, or while the study file loads, or if it failed. */
  controls: NotesControls | null
  /** Section 19.6: the height of the chapter is final. */
  loaded: boolean
}

// The same inputs give the same objects, so an effect of a component that depends on a part runs only when the part
// changes. The caches hold no state that a result depends on.
const marksCache = new WeakMap<BookLinks, Map<string, Marks>>()
const controlsCache = new WeakMap<StudyFile, Map<string, NotesControls>>()
const notesCache = new WeakMap<BookNotes, Map<number, ChapterNotes | undefined>>()

function cached<O extends object, K, V>(cache: WeakMap<O, Map<K, V>>, owner: O, key: K, make: () => V): V {
  let byKey = cache.get(owner)
  if (!byKey) cache.set(owner, (byKey = new Map()))
  if (!byKey.has(key)) byKey.set(key, make())
  return byKey.get(key)!
}

const done = (file: FileState<unknown> | undefined) => file !== undefined && file.state !== 'loading'

export function chapterParts(input: ChapterInput): ChapterParts {
  const { book, chapter: n, text, links } = input
  const isPsalms = book === 'psalms'
  const studyOn = input.studyNotes

  // The marks go with the text on the page: until the text of a new translation loads, the marks of the old one.
  const translation = text.state === 'loading' ? input.selected : text.translation
  const chapter = text.state === 'loaded' ? text.value.chapters[n - 1] : undefined

  const linkData = links.state === 'loaded' ? links.value : null
  const marks = linkData ? cached(marksCache, linkData, `${book}/${n}/${translation}`, () => marksOf(linkData, book, n, translation)) : undefined
  const readWith = linkData?.readWith[n] ?? []

  const study = studyOn && input.study?.state === 'loaded' ? input.study.value : null
  const controls = study ? cached(controlsCache, study, `${n}/${translation}`, () => controlsOf(study, n, translation)) : null

  const studyDone = !studyOn || done(input.study)
  const notesDone = done(input.notes) && (!isPsalms || done(input.psalms))
  const loaded = text.state === 'failed' || (chapter !== undefined && done(links) && notesDone && studyDone)

  return { translation, chapter, marks, readWith, notes: chapterNotes(input, isPsalms), controls, loaded }
}

/**
 * The notes of this chapter. The Biblica notes of section 19.5, or else, for a psalm, the Aquifer note of section
 * 20.5. A panel never has the two kinds. Null if a file that the chapter needs did not load.
 */
function chapterNotes({ chapter: n, notes, psalms }: ChapterInput, isPsalms: boolean): ChapterNotes | undefined {
  if (notes.state === 'failed') return null
  if (notes.state === 'loaded') {
    const biblica = cached(notesCache, notes.value, n, () => {
      const list = notesOfChapter(notes.value.notes, n)
      return list.length > 0 ? { kind: 'biblica' as const, notes: list } : undefined
    })
    if (biblica) return biblica
  }
  if (!isPsalms) return undefined
  if (psalms?.state === 'failed') return null
  const note = psalms?.state === 'loaded' ? psalms.value.find((p) => p.psalm === n) : undefined
  return note ? { kind: 'aquifer', note } : undefined
}

/**
 * The notes controls of a chapter, by the index of the last block of their group of blocks on the page of the
 * translation that shows. Section 20.8. A group of blocks that the page of a translation does not have, has no
 * control there: Romans 16:25 to 16:27 of the World English Bible.
 */
function controlsOf(study: StudyFile, n: number, translation: Translation): NotesControls {
  const byId = new Map(study.notes.map((note) => [note.id, note]))
  const byEnd = new Map<number, StudyGroup[]>()
  for (const group of study.groups) {
    if (group.c !== n) continue
    const end = group.end[translation]
    if (end === null) continue
    byEnd.set(end, [...(byEnd.get(end) ?? []), { group, notes: group.notes.map((id) => byId.get(id)!) }])
  }
  return byEnd
}

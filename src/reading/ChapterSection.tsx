// One chapter on the reading page: its heading, its links, and its text. docs/DESIGN.md sections 7.5
// and 7.7, docs/TASKS.md Task 13 steps 5, 6, 7, and 9, and Task 14.
// - The first chapter on the page, and the first chapter of each new book, have the full heading:
//   the band of the group, the book name in capitals, and the chapter number, with "About this book".
// - A later chapter of the same book has a smaller heading with no band.
// - The read-with list is one line below the heading.
// - From 1180 px wide, the links at verses are labels in the right margin, on the line of the verse.
// - From Task 47, a chapter with a Biblica note has the control "About this chapter": on the line of
//   "About this book" in the full heading, and alone on its line in a later chapter. docs/DESIGN.md section 19.6.
// - From Task 48, the 132 psalms with no Biblica note have the control also, with one Aquifer note. Section 20.5.
// - From Task 49, with the switch "Study notes" on, each group of blocks with a note has a notes control after its
//   last block. The page gets the study file of the book only with the switch on. Sections 20.7 and 20.8.
// - From Task 69, the pure function chapterParts of src/reading/chapterParts.ts gives what the chapter shows from its
//   five files. This component loads the files and draws the result.
// - From Task 70, the callback onChapterChanged tells the kept place of src/reading/keptPlace.ts that the chapter
//   changed its height.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from 'react'
import { arriveBookName } from '../bookMove.ts'
import { ChapterBody } from '../book/ChapterBody.tsx'
import { endKey, linkColor } from '../book/linkEnds.ts'
import { ReadWith } from '../book/ReadWith.tsx'
import { groupOf, groupVar, type Book } from '../data/books.ts'
import type { Intro } from '../data/intros.ts'
import { loadBookLinks, type BookLinks, type ChapterRef, type LinkEnd } from '../data/links.ts'
import { loadBookNotes, type BookNotes } from '../data/notes.ts'
import { loadAboutPsalms, loadStudyFile, type AboutPsalm, type StudyFile } from '../data/studyNotes.ts'
import { useStudyNotes } from '../data/studySwitch.ts'
import type { LineReference } from '../data/xrefs.ts'
import { passageName } from '../data/passage.ts'
import { loadBookText } from '../data/text.ts'
import { useTranslation } from '../data/translation.ts'
import { bandLabel } from '../wall/layout.ts'
import { AboutBook } from './AboutBook.tsx'
import { useAboutChapter } from './AboutChapter.tsx'
import { chapterParts, type FileState, type TextState } from './chapterParts.ts'
import { headingWidthEm } from './heading.ts'
import { StudyBlock } from './StudyNotes.tsx'

const LOADING = { state: 'loading' } as const
const FAILED = { state: 'failed' } as const

/** The height of a margin label and the space between two labels, in px. Values of the prototype. */
const LABEL_PX = 25
const LABEL_GAP_PX = 2

interface ChapterSectionProps {
  books: Book[]
  book: Book
  n: number
  full: boolean
  intro: Intro | null | undefined
  /** The first chapter on the page: the book name arrives here from the wall. */
  first: boolean
  echoOn: boolean
  marginLabels: boolean
  onLoaded: (key: string) => void
  /**
   * The chapter changed its height: the text or the error shows (the first text, or the text of a new translation),
   * or the notes controls changed (the switch "Study notes", or the study file loaded).
   */
  onChapterChanged: () => void
  onLink: (end: LinkEnd, control: HTMLElement, reference?: LineReference) => void
  onReadWith: (from: ChapterRef, to: ChapterRef) => void
}

export function ChapterSection({ books, book, n, full, intro, first, echoOn, marginLabels, onLoaded, onChapterChanged, onLink, onReadWith }: ChapterSectionProps) {
  const translation = useTranslation()
  // The state of each of the five files. The text that loaded stays in its state when the reader selects a different
  // translation, until the new text loads or fails: the height of the page does not jump.
  const [text, setText] = useState<TextState>(LOADING)
  const [links, setLinks] = useState<FileState<BookLinks>>(LOADING)
  /** The Biblica notes of the book. */
  const [bookNotes, setBookNotes] = useState<FileState<BookNotes>>(LOADING)
  /** The 132 psalms of section 20.5, for the book Psalms only. */
  const [aboutPsalms, setAboutPsalms] = useState<FileState<AboutPsalm[]>>(LOADING)
  const isPsalms = book.id === 'psalms'
  /** The switch "Study notes", and the study file of the book. */
  const studyOn = useStudyNotes()
  const [study, setStudy] = useState<FileState<StudyFile>>(LOADING)
  const nameRef = useRef<HTMLSpanElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const key = `${book.id}-${n}`

  useEffect(() => {
    let live = true
    loadBookText(book.id, translation).then(
      (t) => live && setText({ state: 'loaded', translation, value: t }),
      (e: unknown) => live && setText({ state: 'failed', translation, message: String(e) }),
    )
    return () => {
      live = false
    }
  }, [book.id, translation])

  useLayoutEffect(() => {
    if (text.state !== 'loading') onChapterChanged()
  }, [text, onChapterChanged])

  useEffect(() => {
    let live = true
    // Without the links, the text shows with no link controls.
    loadBookLinks(book.id).then(
      (l) => live && setLinks({ state: 'loaded', value: l }),
      () => live && setLinks(FAILED),
    )
    return () => {
      live = false
    }
  }, [book.id])

  useEffect(() => {
    let live = true
    // The notes file of the book. Without it, the control shows, and its panel says that the notes did not load.
    loadBookNotes(book.id).then(
      (notes) => live && setBookNotes({ state: 'loaded', value: notes }),
      () => live && setBookNotes(FAILED),
    )
    // The book Psalms gets the Aquifer notes of section 20.5 with its Biblica notes file.
    if (book.id === 'psalms')
      loadAboutPsalms().then(
        (psalms) => live && setAboutPsalms({ state: 'loaded', value: psalms }),
        () => live && setAboutPsalms(FAILED),
      )
    return () => {
      live = false
    }
  }, [book.id])

  // The study file of the book, only with the switch on: section 20.7. The file loads one time for each book. With
  // the switch on, the chapter is loaded only after its study file loads or does not load.
  useEffect(() => {
    if (!studyOn) return
    let live = true
    loadStudyFile(book.id).then(
      (file) => live && setStudy({ state: 'loaded', value: file }),
      () => live && setStudy((s) => (s.state === 'loaded' ? s : FAILED)),
    )
    return () => {
      live = false
    }
  }, [book.id, studyOn])

  const { chapter, marks, readWith, notes: chapterNotes, controls: studyAfter, loaded } = chapterParts({
    book: book.id,
    chapter: n,
    selected: translation,
    studyNotes: studyOn,
    text,
    links,
    notes: bookNotes,
    psalms: isPsalms ? aboutPsalms : undefined,
    study: studyOn ? study : undefined,
  })

  // The chapter is loaded when its text, its links, and its notes are on the page: the read-with line, the
  // marks, and the control "About this chapter" change the height of the chapter. docs/DESIGN.md section 19.6.
  useEffect(() => {
    if (loaded) onLoaded(key)
  }, [loaded, key, onLoaded])

  const hasNotes = chapterNotes !== undefined
  const aboutChapter = useAboutChapter({ bookName: book.name, chapter: n, notes: chapterNotes === undefined ? { kind: 'biblica', notes: [] } : chapterNotes })

  // The book name that moves from the wall lands in this heading.
  useLayoutEffect(() => {
    if (first) arriveBookName(book.id, nameRef.current)
  }, [first, book.id])

  // The notes controls of the chapter, after the last block of each group of blocks with a note. Section 20.8.
  const afterBlock = useCallback(
    (i: number) =>
      studyAfter?.get(i)?.map(({ group, notes }) => <StudyBlock key={`${group.v[0]}-${group.v[1]}`} bookId={book.id} bookName={book.name} chapter={n} group={group} notes={notes} />),
    [studyAfter, book.id, book.name, n],
  )
  // The controls changed the height of the chapter: the page keeps the verse at the top in its place. Section 20.7.
  useLayoutEffect(() => {
    if (chapter) onChapterChanged()
  }, [studyAfter, chapter, onChapterChanged])
  const style = { '--c': groupVar(groupOf(book)), '--heading-em': headingWidthEm(book.name, n) } as CSSProperties
  const headingId = `chapter-${key}`

  // The ends at verses, in verse order, for the labels in the margin.
  const labelEnds = useMemo(() => {
    if (!marginLabels || !marks) return []
    return [...marks.verses.entries()]
      .sort((x, y) => x[0] - y[0])
      .flatMap(([, ends]) => ends)
      .filter((e) => echoOn || e.link.type === 'quotation')
  }, [marginLabels, marks, echoOn])
  const labelTops = useLabelTops(sectionRef, labelEnds, chapter !== undefined)

  // The labels of one verse. They follow the verse number in the text, so the focus order is the
  // order of the text. CSS puts them in the right margin.
  const renderLabels = useCallback(
    (ends: LinkEnd[]) =>
      ends.map((end) => (
        <button
          key={endKey(end)}
          type="button"
          className="rd-label"
          data-kind={end.link.type}
          data-link={endKey(end)}
          style={{ '--d': linkColor(books, end), top: labelTops?.get(endKey(end)) ?? 0 } as CSSProperties}
          aria-haspopup="dialog"
          onClick={(e) => onLink(end, e.currentTarget)}
        >
          {/* The name is "Verse 20 has a quotation link to Exodus 24:8". It contains the visible text.
              A hidden span loses a space at its end, so the spaces there are no-break spaces. */}
          <span className="rd-label-verse">
            <span className="sr-only">Verse{' '}</span>
            {end.here.v}
          </span>
          <span className="sr-only">has {end.link.type === 'quotation' ? 'a quotation link' : 'an echo link'} to{' '}</span>
          <i aria-hidden="true" />
          <span className="rd-label-ref">{passageName(books, end.there)}</span>
        </button>
      )),
    [books, labelTops, onLink],
  )

  return (
    <section
      ref={sectionRef}
      className="rd-chapter"
      data-book={book.id}
      data-chapter={n}
      data-full={full}
      data-loaded={loaded}
      data-translation={text.state === 'loading' ? undefined : text.translation}
      data-labels-ready={labelEnds.length > 0 ? labelTops !== null : undefined}
      style={style}
      aria-labelledby={headingId}
    >
      {full && <p className="rd-band">{bandLabel(book.group)}</p>}
      <h2 className="rd-heading" id={headingId}>
        <span className="rd-name" ref={nameRef}>
          {book.name}
        </span>{' '}
        <span className="rd-number">{n}</span>
      </h2>
      {(full || readWith.length > 0 || hasNotes) && (
        <div className="rd-meta" data-full={full}>
          {full && <AboutBook bookId={book.id} intro={intro} chapter={hasNotes ? aboutChapter : undefined} />}
          {!full && hasNotes && (
            // A later chapter of the book: the control alone on its line, below the heading. docs/DESIGN.md section 19.6.
            <div className="rd-about">
              <div className="rd-about-line">{aboutChapter.control}</div>
              {aboutChapter.panel}
            </div>
          )}
          <ReadWith books={books} list={readWith} onTravel={(to) => onReadWith({ book: book.id, c: n }, to)} />
        </div>
      )}
      {text.state === 'failed' && <p role="alert">The text did not load. {text.message}</p>}
      {chapter && <ChapterBody chapter={chapter} books={books} marks={marks} echoOn={echoOn} verseLabels={marginLabels ? renderLabels : undefined} onLink={onLink} afterBlock={studyAfter ? afterBlock : undefined} />}
    </section>
  )
}

/**
 * The top of each margin label, in px from the top of the section: on the line of its verse number.
 * Where two labels meet, the lower label moves down. Measured again when the section changes size.
 */
function useLabelTops(sectionRef: RefObject<HTMLElement | null>, ends: LinkEnd[], ready: boolean): Map<string, number> | null {
  const [tops, setTops] = useState<Map<string, number> | null>(null)
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || !ready || !ends.length) return
    const measure = () => {
      const base = section.getBoundingClientRect().top
      const next = new Map<string, number>()
      let lastBottom = -Infinity
      for (const end of ends) {
        const number = section.querySelector(`.chapter-body .vn[data-verse="${end.here.v}"]`)
        if (!number) continue
        let top = number.getBoundingClientRect().top - base - 2
        if (top < lastBottom + LABEL_GAP_PX) top = lastBottom + LABEL_GAP_PX
        next.set(endKey(end), Math.round(top))
        lastBottom = top + LABEL_PX
      }
      setTops((old) => (old && old.size === next.size && [...next].every(([k, v]) => old.get(k) === v) ? old : next))
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(section)
    return () => observer.disconnect()
  }, [sectionRef, ends, ready])
  return tops
}

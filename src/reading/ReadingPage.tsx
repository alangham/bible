// The reading page: the chapter text in one column, with the top bar. It replaces the book pages of
// the first build. docs/DESIGN.md sections 7.5, 7.6, and 7.7, docs/TASKS.md Tasks 13 and 14.
//
// - The page opens at a chapter, or at a verse. #/book/<id> opens the last-read chapter, or chapter 1.
// - The next chapter is added below when the reader comes near the end: a continuous scroll through
//   the books, to the end of Revelation.
// - The top bar and the address follow the chapter in view. The address is replaced: a scroll adds
//   no entry to the browser history.
// - The links: a control opens the pop-up. "Go there" is travel: a direct change to the linked
//   verse, which has a light background for a short time. The trail shows below the top bar.
// - The translation control in the top bar opens the translation list. A change of the translation
//   keeps the verse at the top of the page at its place. docs/DESIGN.md sections 8.5 and 9.5, Task 21
//   step 6, Task 22 step 10. From Task 70, the kept place of src/reading/keptPlace.ts has the rule.
// - The top bar has three panels: the chapter grid, the translation list, and the menu panel. "Menu" is
//   at the right of the bar in the two layouts. docs/DESIGN.md sections 9.4 to 9.7 and 28.5, Task 22
//   steps 7 to 12, Task 65.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { BookNotFound } from '../book/BookNotFound.tsx'
import { LinkPopup } from '../book/LinkPopup.tsx'
import { StudyPopup } from '../book/StudyPopup.tsx'
import { plainClick } from '../book/links.ts'
import { canMoveBookName, moveBookName } from '../bookMove.ts'
import { groupOf, groupVar, type Book } from '../data/books.ts'
import type { Intro } from '../data/intros.ts'
import { setRedLetters, useRedLetters } from '../data/redLetters.ts'
import { setStudyNotes, useStudyNotes } from '../data/studySwitch.ts'
import { setTextSize, TEXT_SIZES, useTextSize, type TextSize } from '../data/textSize.ts'
import { setTranslation, TRANSLATIONS, useTranslation, type Translation } from '../data/translation.ts'
import { usePageTitle } from '../pageTitle.ts'
import { Check, DarkModeRow, MenuButton, MenuPanel } from '../TopBarMenu.tsx'
import { usePanelKeys } from '../usePanelKeys.ts'
import { usePopupLeft } from '../usePopupLeft.ts'
import type { ChapterRef, LinkEnd } from '../data/links.ts'
import type { LineReference } from '../data/xrefs.ts'
import { bookHref, chapterHref, sourcesHref } from '../router.ts'
import { useMarginLabels, type ScreenLayout } from '../screenLayout.ts'
import { addTravel, useTrail, type Stop } from '../travel/trail.ts'
import { TrailBar } from '../travel/TrailBar.tsx'
import { setEchoLinks, useEchoLinks } from '../travel/travel.ts'
import { useReducedMotion } from '../useReducedMotion.ts'
import { ChapterSection } from './ChapterSection.tsx'
import { BAR_PX, keptPlace, READER_EVENTS, type PagePort } from './keptPlace.ts'
import { lastRead, setLastRead } from './lastRead.ts'
import { nextChapter, previousChapter, type ChapterPlace } from './order.ts'
import { StudyLinkContext, type StudyLinkTarget, type StudyLinks } from './studyLinks.ts'

/** A chapter is in view when its top is above this line, in px. */
const IN_VIEW_PX = 130
/** The next chapter is added when the end of the text is this near the bottom of the screen, in px. */
const AHEAD_PX = 1600
/** How long the paragraph of the verse that the page opened at has its background, in ms. The value of the prototype. */
const HIT_MS = 3400

interface Start extends ChapterPlace {
  verse?: number
  /** A new number for each new start, so that the scroll starts again. */
  seq: number
}

interface ReadingPageProps {
  books: Book[]
  intros: Intro[] | null | undefined
  id: string
  chapter?: number
  verse?: number
  layout: ScreenLayout
}

/**
 * The browser adapter of the page port of the kept place: the verse numbers and the chapters of the reading page.
 * The top of a verse number is measured only when the kept place reads it.
 */
const browserPage: PagePort = {
  verses: () =>
    [...document.querySelectorAll<HTMLElement>('.rd-column section.rd-chapter .chapter-body .vn[data-verse]')].flatMap((number) => {
      const section = number.closest<HTMLElement>('section.rd-chapter')
      if (!section?.dataset.book) return []
      return [
        {
          book: section.dataset.book,
          chapter: Number(section.dataset.chapter),
          verse: Number(number.dataset.verse),
          get top() {
            return number.getBoundingClientRect().top
          },
        },
      ]
    }),
  chapters: () =>
    [...document.querySelectorAll<HTMLElement>('.rd-column section.rd-chapter')].map((section) => ({
      book: section.dataset.book ?? '',
      chapter: Number(section.dataset.chapter),
      translation: section.dataset.translation,
    })),
  scrollBy: (px) => window.scrollBy(0, px),
  onReaderAction: (listener) => {
    for (const e of READER_EVENTS) window.addEventListener(e, listener, { capture: true, passive: true })
    return () => {
      for (const e of READER_EVENTS) window.removeEventListener(e, listener, { capture: true })
    }
  },
  now: () => Date.now(),
}

/** Replaces the address with no new entry in the browser history. */
function replaceAddress(hash: string) {
  if (window.location.hash === hash) return
  try {
    window.history.replaceState(window.history.state, '', hash)
  } catch {
    // The address stays. The page still shows the chapter.
  }
}

export function ReadingPage({ books, intros, id, chapter, verse, layout }: ReadingPageProps) {
  const book = books.find((b) => b.id === id)
  const valid = !!book && (chapter === undefined || chapter <= book.chapters)
  /** The address that this page wrote last. A route with this address is not a new start. */
  const written = useRef<string | null>(null)
  const [start, setStart] = useState<Start | null>(null)
  const [current, setCurrent] = useState<ChapterPlace | null>(null)
  // The title of the browser tab: the book name and the chapter number of the top bar, as "John 3 · Bible Wall".
  // It follows the chapter of the top bar during a scroll and after travel. docs/DESIGN.md section 12.2.
  const titlePlace = valid ? (current ?? start) : null
  usePageTitle(titlePlace ? `${titlePlace.book.name} ${titlePlace.n}` : undefined)
  // The pop-up of a link, or of a link in the study notes: docs/DESIGN.md section 22. One pop-up at a time.
  const [popup, setPopup] = useState<{ end: LinkEnd; anchor: HTMLElement; reference?: LineReference } | null>(null)
  const [studyPopup, setStudyPopup] = useState<{ target: StudyLinkTarget; anchor: HTMLElement; seq: number } | null>(null)
  const trail = useTrail()
  // The verse at the top of the page stays at its place across a change of the translation, of the text size, or of
  // the switch "Study notes". docs/DESIGN.md sections 8.5, 10.5, and 20.7, docs/TASKS.md Task 70.
  const [kept] = useState(() => keptPlace(browserPage))
  useEffect(() => () => kept.stop(), [kept])
  // A chapter changed its height: the text or the error shows, or the notes controls changed.
  const onChapterChanged = useCallback(() => kept.changed(), [kept])

  useLayoutEffect(() => {
    if (!book || !valid) return
    const here = chapter ? chapterHref(id, chapter, verse) : bookHref(id)
    if (here === written.current) return
    const n = chapter ?? lastRead(id, book.chapters) ?? 1
    const target = chapterHref(id, n, verse)
    if (!chapter) replaceAddress(target)
    written.current = target
    setStart((s) => ({ book, n, verse, seq: (s?.seq ?? 0) + 1 }))
    setCurrent({ book, n })
    setPopup(null)
    setStudyPopup(null)
  }, [book, valid, id, chapter, verse])

  // The chapter in view changed: the top bar, the address, and the last-read chapter follow it.
  const onCurrent = useCallback((place: ChapterPlace, first: boolean) => {
    setCurrent(place)
    setLastRead(place.book.id, place.n)
    if (!first) {
      const hash = chapterHref(place.book.id, place.n)
      written.current = hash
      replaceAddress(hash)
    }
  }, [])

  // Opens a chapter, at a verse if there is one. If the address is already that place, start again there.
  const open = useCallback(
    (to: Stop) => {
      const target = books.find((b) => b.id === to.book)
      if (!target) return
      const hash = chapterHref(to.book, to.c, to.v)
      setPopup(null)
      setStudyPopup(null)
      if (window.location.hash === hash) {
        written.current = hash
        setStart((s) => ({ book: target, n: to.c, verse: to.v, seq: (s?.seq ?? 0) + 1 }))
        setCurrent({ book: target, n: to.c })
      } else {
        window.location.hash = hash
      }
    },
    [books],
  )

  // Travel: the trail gets the two stops, and the linked passage opens with no move between the pages.
  const travel = useCallback(
    (from: Stop, to: Stop) => {
      addTravel(from, to)
      open(to)
    },
    [open],
  )
  const onGo = useCallback((end: LinkEnd) => travel({ book: end.here.book, c: end.here.c, v: end.here.v }, { book: end.there.book, c: end.there.c, v: end.there.v }), [travel])
  const onReadWith = useCallback((from: ChapterRef, to: ChapterRef) => travel({ book: from.book, c: from.c }, { book: to.book, c: to.c }), [travel])
  const onLink = useCallback((end: LinkEnd, anchor: HTMLElement, reference?: LineReference) => {
    setStudyPopup(null)
    setPopup((p) => (p?.anchor === anchor ? null : { end, anchor, reference }))
  }, [])
  const closePopup = useCallback(() => setPopup(null), [])
  // A link in the study notes. A second tap on the same link closes its pop-up, as for the other links.
  const studyLinks = useMemo<StudyLinks>(
    () => ({
      books,
      open: (target, anchor) => {
        setPopup(null)
        setStudyPopup((p) => (p?.anchor === anchor ? null : { target, anchor, seq: (p?.seq ?? 0) + 1 }))
      },
    }),
    [books],
  )
  const closeStudyPopup = useCallback(() => setStudyPopup(null), [])

  // A change of the text size: the verse at the top of the page stays at the same place. TopBar keeps the
  // place before the change, and the page puts it back after the new size is in the page, before the
  // browser paints. docs/DESIGN.md section 10.5, docs/TASKS.md Task 24 step 8.
  const textSize = useTextSize()
  // Red letters: one attribute on .reading, and one style rule. A change of the switch does not build the
  // page again. docs/DESIGN.md section 11.5, docs/TASKS.md Task 27 step 3.
  const redOn = useRedLetters()
  useLayoutEffect(() => {
    kept.changed()
  }, [textSize, kept])

  if (!book) return <BookNotFound />
  if (!valid) {
    return (
      <main className="message">
        <h1>Chapter not found</h1>
        <p>
          <a href={bookHref(book.id)}>Open {book.name}</a>
        </p>
      </main>
    )
  }

  const shown = current ?? (start ? { book: start.book, n: start.n } : null)
  return (
    <div className="reading" data-trail={trail.stops.length > 0} data-text-size={textSize} data-red-letters={redOn ? 'on' : 'off'} style={{ '--c': groupVar(groupOf(shown?.book ?? book)) } as CSSProperties}>
      {shown && (
        <TopBar
          books={books}
          place={shown}
          layout={layout}
          onOpenChapter={(p) => open({ book: p.book.id, c: p.n })}
          onTranslation={(t) => kept.keep({ kind: 'translation', translation: t })}
          onTextSize={() => kept.keep({ kind: 'text-size' })}
          onStudyNotes={() => kept.keep({ kind: 'study-notes' })}
        />
      )}
      <TrailBar books={books} onGo={open} />
      <StudyLinkContext.Provider value={studyLinks}>
        {start && (
          <ReadingScroll key={start.seq} books={books} intros={intros} start={start} onCurrent={onCurrent} onChapterChanged={onChapterChanged} onLink={onLink} onReadWith={onReadWith} />
        )}
      </StudyLinkContext.Provider>
      {popup && <LinkPopup key={popup.anchor.dataset.link} books={books} end={popup.end} reference={popup.reference} anchor={popup.anchor} layout={layout} onGo={onGo} onClose={closePopup} />}
      {studyPopup && <StudyPopup key={studyPopup.seq} books={books} target={studyPopup.target} anchor={studyPopup.anchor} layout={layout} onGo={travel} onClose={closeStudyPopup} />}
    </div>
  )
}

interface TopBarProps {
  books: Book[]
  place: ChapterPlace
  layout: ScreenLayout
  onOpenChapter: (p: ChapterPlace) => void
  /** The reader selected a different translation. The page still shows the old text. */
  onTranslation: (t: Translation) => void
  /** The reader selected a different text size. The page still shows the old size. */
  onTextSize: () => void
  /** The reader uses the switch "Study notes". The page still shows the old state. */
  onStudyNotes: () => void
}

/**
 * The panels of the top bar: the chapter grid, the translation list, and the menu panel. Only one is open
 * at a time. docs/DESIGN.md sections 9.7 and 28.3.
 */
type Panel = 'grid' | 'list' | 'menu'

/** The element in each panel that gets the focus when the panel opens. */
const PANEL_FOCUS: Record<Panel, string> = {
  grid: '[aria-current="page"]',
  list: '[aria-pressed="true"]',
  menu: 'button, a[href]',
}

function Caret() {
  return (
    <svg className="rd-caret" aria-hidden="true" viewBox="0 0 8 5" width="8" height="5">
      <path d="M0 0h8L4 5z" fill="currentColor" />
    </svg>
  )
}

function TopBar({ place, layout, onOpenChapter, onTranslation, onTextSize, onStudyNotes }: TopBarProps) {
  const [panel, setPanel] = useState<Panel | null>(null)
  const reducedMotion = useReducedMotion()
  const echoOn = useEchoLinks()
  const redOn = useRedLetters()
  const studyOn = useStudyNotes()
  const translation = useTranslation()
  const textSize = useTextSize()
  const whereRef = useRef<HTMLButtonElement>(null)
  const translationRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLButtonElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)
  const { book, n } = place
  const selected = TRANSLATIONS.find((t) => t.id === translation) ?? TRANSLATIONS[0]

  // A change of the layout closes the open panel. docs/DESIGN.md sections 9.7 and 28.3 rule 7.
  const [panelLayout, setPanelLayout] = useState(layout)
  if (panelLayout !== layout) {
    setPanelLayout(layout)
    setPanel(null)
  }
  const open = panel
  const toggle = (p: Panel) => setPanel((o) => (o === p ? null : p))

  // When a panel opens, the focus goes into it. Escape closes it, and the focus goes back to its control.
  const controlRef = open === 'list' ? translationRef : open === 'menu' ? menuRef : whereRef
  const panelRef = open === 'list' ? listRef : open === 'menu' ? menuPanelRef : gridRef
  const closeToControl = useCallback(() => {
    setPanel(null)
    controlRef.current?.focus()
  }, [controlRef])
  usePanelKeys(open !== null, panelRef, open ? PANEL_FOCUS[open] : '', closeToControl)

  // Wide layout: the translation list and the menu panel are pop-ups below their controls, with the center
  // below the center of the control, and 12 px or more from each side of the window. A click outside closes them.
  // docs/DESIGN.md sections 9.5 and 28.3 rule 4.
  const widePopup = layout === 'wide' && (open === 'list' || open === 'menu') ? open : null
  const closeOutside = useCallback(() => setPanel(null), [])
  const popupLeft = usePopupLeft(
    widePopup !== null,
    widePopup === 'menu' ? menuRef : translationRef,
    widePopup === 'menu' ? menuPanelRef : listRef,
    closeOutside,
    `${widePopup}:${book.id}:${n}`,
  )

  // A row of the translation list: the list closes, the focus goes back to the translation control,
  // and the page shows the words of that translation. The place of the top verse is taken first.
  const selectTranslation = (t: Translation) => {
    setPanel(null)
    translationRef.current?.focus()
    if (t === translation) return
    onTranslation(t)
    setTranslation(t)
  }

  // The switch "Study notes": the place of the top verse is taken first. The menu panel stays open.
  const changeStudyNotes = () => {
    onStudyNotes()
    setStudyNotes(!studyOn)
  }
  // A size in the menu panel: the text has the new size, and the menu panel stays open. The place of the top verse is taken first.
  const changeTextSize = (size: TextSize) => {
    if (size === textSize) return
    onTextSize()
    setTextSize(size)
  }

  // "Books": the name of the book in view moves back to the wall.
  const onBooks = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!plainClick(e) || !canMoveBookName(reducedMotion)) return
    const name = [...document.querySelectorAll<HTMLElement>(`.rd-chapter[data-book="${book.id}"] .rd-name`)].find((el) => {
      const r = el.getBoundingClientRect()
      return r.bottom > BAR_PX && r.top < window.innerHeight
    })
    if (!name) return
    e.preventDefault()
    moveBookName(name, book.id, () => {
      window.location.hash = '#/'
    })
  }

  const gridId = 'chapter-grid'
  const listId = 'translation-list'
  // The pop-ups of the wide layout have no shade. The other panels have the shade of the chapter grid.
  const shade = open !== null && !widePopup
  // usePopupLeft places the pop-up of the wide layout, the translation list or the menu panel, before the browser
  // paints. The pop-up is not hidden before that, so that the focus can go to its row.
  const listStyle: CSSProperties = layout === 'wide' && popupLeft !== null ? { left: popupLeft } : {}
  return (
    <>
      <header className="rd-bar">
        <div className="rd-left">
          <a className="rd-books" href="#/" onClick={onBooks}>
            <span aria-hidden="true">‹ </span>Books
          </a>
        </div>
        <div className="rd-center">
          {/* The control shows "John Chapter 3" in the wide layout and "John 3" in the narrow layout. Its name for a
              screen reader is the words that it shows, by WCAG 2.5.3. A space character is between the parts, so the
              name does not depend on the browser. docs/DESIGN.md sections 9.4 and 9.7. */}
          <button type="button" ref={whereRef} className="rd-where" aria-expanded={open === 'grid'} aria-controls={gridId} onClick={() => toggle('grid')}>
            <b>{book.name}</b>{' '}
            <span className="rd-where-n">
              {layout === 'wide' ? 'Chapter ' : null}
              {n}
            </span>
            <Caret />
          </button>
          <span className="rd-bar-rule" aria-hidden="true" />
          <button
            type="button"
            ref={translationRef}
            className="rd-tr"
            aria-label={`Translation: ${selected.name}, ${selected.short}`}
            aria-expanded={open === 'list'}
            aria-controls={listId}
            onClick={() => toggle('list')}
          >
            {selected.short}
            <Caret />
          </button>
        </div>
        <div className="rd-right">
          <MenuButton open={open === 'menu'} onToggle={() => toggle('menu')} buttonRef={menuRef} />
        </div>
      </header>
      {shade && <div className="rd-shade" onClick={() => setPanel(null)} />}
      <div className="rd-grid-panel" id={gridId} ref={gridRef} hidden={open !== 'grid'}>
        <nav aria-label={`Chapters of ${book.name}`}>
          <ol className="rd-grid">
            {Array.from({ length: book.chapters }, (_, i) => i + 1).map((c) => (
              <li key={c}>
                <a
                  href={chapterHref(book.id, c)}
                  aria-label={`${book.name} chapter ${c}`}
                  aria-current={c === n ? 'page' : undefined}
                  onClick={(e) => {
                    if (!plainClick(e)) return
                    e.preventDefault()
                    setPanel(null)
                    onOpenChapter({ book, n: c })
                  }}
                >
                  {c}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      {/* The translation list. For a screen reader, the form that Task 21 gave: a group with one button for each translation.
          Each row has the line of its translation below the name, and the list ends with the link "About the translations".
          docs/DESIGN.md section 14.3, docs/TASKS.md Task 33 step 4. */}
      <div className="tr-list" id={listId} ref={listRef} data-layout={layout} hidden={open !== 'list'} style={listStyle}>
        <div role="group" aria-label="Translation">
          {TRANSLATIONS.map((t) => (
            <button key={t.id} type="button" className="tr-row tr-line-row" aria-pressed={t.id === translation} onClick={() => selectTranslation(t.id)}>
              <Check on={t.id === translation} />
              {/* The name of the button is the name of the translation and its line. The space keeps the two apart. */}
              <span className="tr-name">
                {t.name}{' '}
                <span className="tr-line">{t.line}</span>
              </span>
              {/* The short name is not a second name of the button. */}
              <span className="tr-short" aria-hidden="true">
                {t.short}
              </span>
            </button>
          ))}
        </div>
        <div className="menu-rule tr-about-rule" aria-hidden="true" />
        <a className="tr-about" href={sourcesHref()} onClick={() => setPanel(null)}>
          About the translations
          <span className="tr-about-sign" aria-hidden="true">
            ›
          </span>
        </a>
      </div>
      {/* The menu panel: the same rows in the same order in the two layouts. docs/DESIGN.md section 28.5. */}
      <MenuPanel open={open === 'menu'} layout={layout} panelRef={menuPanelRef} left={popupLeft}>
        {/* The echo links switch. Its name is "Echo links"; the state is aria-pressed. A tap changes the state, and
            the panel stays open. */}
        <button type="button" className="menu-row" aria-pressed={echoOn} onClick={() => setEchoLinks(!echoOn)}>
          Echo links
          <span className="menu-state" aria-hidden="true">
            {echoOn ? 'On' : 'Off'}
          </span>
        </button>
        {/* The row "Text size": the words are not a control. A tap on a size changes it, and the panel stays open. */}
        <div className="menu-size">
          <span>Text size</span>
          <div className="menu-size-sizes" role="group" aria-label="Text size">
            {TEXT_SIZES.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === textSize} onClick={() => changeTextSize(s.id)}>
                <span>{s.name}</span>
              </button>
            ))}
          </div>
        </div>
        {/* The red letters switch, with the form of the row "Echo links". A tap changes the state, and the panel
            stays open. docs/DESIGN.md section 11.5. */}
        <button type="button" className="menu-row" aria-pressed={redOn} onClick={() => setRedLetters(!redOn)}>
          Red letters
          <span className="menu-state" aria-hidden="true">
            {redOn ? 'On' : 'Off'}
          </span>
        </button>
        {/* The dark mode switch, the row below "Red letters", with no line between. A tap changes each color at once,
            and the panel stays open. docs/DESIGN.md section 18.3. The wall and the pages of the Reference section
            have the same row: docs/DESIGN.md section 29. */}
        <DarkModeRow />
        {/* The switch "Study notes", the row below "Dark mode". A tap changes the state, and the panel stays open.
            docs/DESIGN.md section 20.7. */}
        <button type="button" className="menu-row" aria-pressed={studyOn} onClick={changeStudyNotes}>
          Study notes
          <span className="menu-state" aria-hidden="true">
            {studyOn ? 'On' : 'Off'}
          </span>
        </button>
        <div className="menu-rule" aria-hidden="true" />
      </MenuPanel>
    </>
  )
}

interface ReadingScrollProps {
  books: Book[]
  intros: Intro[] | null | undefined
  start: Start
  onCurrent: (place: ChapterPlace, first: boolean) => void
  /** A chapter changed its height: the text or the error shows, or the notes controls changed. */
  onChapterChanged: () => void
  onLink: (end: LinkEnd, control: HTMLElement, reference?: LineReference) => void
  onReadWith: (from: ChapterRef, to: ChapterRef) => void
}

function ReadingScroll({ books, intros, start, onCurrent, onChapterChanged, onLink, onReadWith }: ReadingScrollProps) {
  const [chapters, setChapters] = useState<ChapterPlace[]>(() => [{ book: start.book, n: start.n }])
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set())
  const echoOn = useEchoLinks()
  const marginLabels = useMarginLabels()
  const columnRef = useRef<HTMLElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const currentKey = useRef<string | null>(null)

  const onLoaded = useCallback((key: string) => {
    setLoaded((s) => (s.has(key) ? s : new Set(s).add(key)))
  }, [])

  const last = chapters[chapters.length - 1]
  const lastLoaded = loaded.has(`${last.book.id}-${last.n}`)
  const after = nextChapter(books, last)

  // Adds the next chapter when the end of the text comes near the screen.
  const pump = useCallback(() => {
    const end = endRef.current
    if (!end || !lastLoaded || !after) return
    if (end.getBoundingClientRect().top >= window.innerHeight + AHEAD_PX) return
    // The observer and the scroll can both ask in one frame: the chapter is added one time only.
    setChapters((cs) => (cs[cs.length - 1] === last ? [...cs, after] : cs))
  }, [lastLoaded, after, last])

  useEffect(() => {
    pump()
    const end = endRef.current
    if (!end || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) pump()
    }, { rootMargin: `0px 0px ${AHEAD_PX}px 0px` })
    observer.observe(end)
    return () => observer.disconnect()
  }, [pump])

  // The chapter in view: the last chapter whose top is above the line below the top bar.
  const track = useCallback(() => {
    const sections = columnRef.current?.querySelectorAll<HTMLElement>('section.rd-chapter')
    if (!sections?.length) return
    let hit = sections[0]
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= IN_VIEW_PX) hit = s
      else break
    }
    const key = `${hit.dataset.book}-${hit.dataset.chapter}`
    if (key === currentKey.current) return
    const first = currentKey.current === null
    currentKey.current = key
    const place = chapters.find((c) => `${c.book.id}-${c.n}` === key)
    if (place) onCurrent(place, first)
  }, [chapters, onCurrent])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        track()
        pump()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    track()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [track, pump])

  // A new start shows the top of its chapter, or the paragraph of its verse below the bars, with a
  // light background for a short time. docs/DESIGN.md section 7.7.
  const startKey = `${start.book.id}-${start.n}`
  const startLoaded = loaded.has(startKey)
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  useEffect(() => {
    if (!start.verse || !startLoaded) return
    const section = columnRef.current?.querySelector(`section.rd-chapter[data-book="${start.book.id}"][data-chapter="${start.n}"]`)
    const number = section?.querySelector<HTMLElement>(`.chapter-body .vn[data-verse="${start.verse}"]`)
    if (!number) return
    const paragraph = number.closest<HTMLElement>('p, .omitted')
    let live = true
    const show = () => {
      if (!live) return
      const bars = Math.max(BAR_PX, document.querySelector('.rd-trail')?.getBoundingClientRect().bottom ?? 0)
      const numberTop = number.getBoundingClientRect().top + window.scrollY
      // The top of the paragraph, if the verse is in its first half screen. Otherwise the verse itself.
      let y = numberTop - bars - 90
      if (paragraph) {
        const paragraphTop = paragraph.getBoundingClientRect().top + window.scrollY
        if (numberTop - paragraphTop < window.innerHeight * 0.5) y = paragraphTop - bars - 28
      }
      window.scrollTo(0, Math.max(0, y))
    }
    show()
    // The fonts change the height of the text when they load: the place is measured again.
    document.fonts?.ready.then(show, () => undefined)
    paragraph?.classList.add('rd-hit')
    const t = window.setTimeout(() => paragraph?.classList.remove('rd-hit'), HIT_MS)
    return () => {
      live = false
      window.clearTimeout(t)
      paragraph?.classList.remove('rd-hit')
    }
  }, [start, startLoaded])

  const before = previousChapter(books, start)
  const ended = !after && lastLoaded
  return (
    <main className="rd-column" ref={columnRef}>
      <h1 className="sr-only">Bible text</h1>
      {before && (
        <a className="rd-previous" href={chapterHref(before.book.id, before.n)}>
          <span aria-hidden="true">‹ </span>
          <span className="sr-only">Chapter before: </span>
          {before.book.name} {before.n}
        </a>
      )}
      {chapters.map((c, i) => (
        <ChapterSection
          key={`${c.book.id}-${c.n}`}
          books={books}
          book={c.book}
          n={c.n}
          full={i === 0 || chapters[i - 1].book.id !== c.book.id}
          intro={intros === undefined || intros === null ? intros : (intros.find((x) => x.id === c.book.id) ?? null)}
          first={i === 0}
          echoOn={echoOn}
          marginLabels={marginLabels}
          onLoaded={onLoaded}
          onChapterChanged={onChapterChanged}
          onLink={onLink}
          onReadWith={onReadWith}
        />
      ))}
      {ended && <p className="rd-end">End of {last.book.name}</p>}
      <div ref={endRef} className="rd-sentinel" aria-hidden="true" />
    </main>
  )
}

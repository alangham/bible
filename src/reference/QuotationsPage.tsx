// The quotation diagram at #/connections, the page "Connections". docs/DESIGN.md section 7.8, docs/TASKS.md Task 15 steps 4 to 8.
// - The 66 book names around a circle, in their groups. A curved line joins two books that have one
//   quotation link or more, from public/data/quotation-pairs.json.
// - Each book name is a control. A selected book has its lines bright, and the other lines dim.
//   Select it again to clear.
// - The list of the selected book is the text form of its lines.
// - In the narrow layout, a list control above the diagram selects a book.
// - The switch "Cross-references" adds the cross-reference lines: gray dashed lines between books with OpenBible.info
//   links, under the quotation lines. docs/DESIGN.md section 24, docs/TASKS.md Task 59.
// - The line steps select how many cross-reference lines show: six steps, each with a bar and a count of lines.
//   The switch and the line steps store nothing. docs/DESIGN.md section 24.7, docs/TASKS.md Task 60.
// - The switch "Parallel passages" adds the parallel lines: solid lines between books of one testament with passages
//   of the UBS Parallel Passages Database, over the gray lines and under the quotation lines. Its own line steps, with
//   five steps, select how many show. It does not depend on the switch "Cross-references", and it stores nothing.
//   docs/DESIGN.md section 25, docs/TASKS.md Task 62.

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from 'react'
import { groupOf, groupVar, type Book } from '../data/books.ts'
import { loadCrossrefPairs, loadParallelPairs, loadQuotationPairs, type CrossrefPair, type QuotationPair } from '../data/dates.ts'
import { bookHref } from '../router.ts'
import type { ScreenLayout } from '../screenLayout.ts'
import { bandLabel } from '../wall/layout.ts'
import {
  crossrefWidth,
  diagram,
  FIRST_LINE_STEP_LIMIT,
  FIRST_PARALLEL_STEP_LIMIT,
  hitHeight,
  LINE_STEP_LIMITS,
  lineSteps,
  linesAtLimit,
  NARROW_SIZE,
  pairList,
  PARALLEL_STEP_LIMITS,
  parallelWidth,
  quotationLists,
  WIDE_SIZE,
} from './quotationLayout.ts'
import { RefBar } from './RefBar.tsx'

/** The ink of a dim line: the prototype value #1D1D1F. The value is in src/index.css, with the names of Task 44. */
const DIM_INK = 'var(--quote-line-dim)'

/** The color of a book name with no line to the selected book, #6E6E73. It keeps full opacity. docs/DESIGN.md section 7.8. */
const GRAY_NAME = 'var(--quote-name-dim)'

/** The color of a cross-reference line. docs/DESIGN.md section 24.3 rule 6. */
const CROSSREF_INK = 'var(--quote-name-dim)'

/** The color of a parallel line. docs/DESIGN.md section 25.4. */
const PARALLEL_INK = 'var(--parallel-line)'

export function QuotationsPage({ books, layout }: { books: Book[]; layout: ScreenLayout }) {
  const [pairs, setPairs] = useState<QuotationPair[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [crossrefs, setCrossrefs] = useState<CrossrefPair[] | null>(null)
  const [crossrefError, setCrossrefError] = useState<string | null>(null)
  // The switch is off at each visit, and the line steps start at the limit 10. Neither is stored.
  // docs/DESIGN.md sections 24.4 and 24.7.
  const [crossrefOn, setCrossrefOn] = useState(false)
  const [limit, setLimit] = useState(FIRST_LINE_STEP_LIMIT)
  // The switch "Parallel passages" and its line steps: off at each visit, and the first step at the limit 3. Neither
  // is stored, and neither depends on the switch "Cross-references". docs/DESIGN.md section 25.3 rules 7 and 8.
  const [parallels, setParallels] = useState<CrossrefPair[] | null>(null)
  const [parallelError, setParallelError] = useState<string | null>(null)
  const [parallelOn, setParallelOn] = useState(false)
  const [parallelLimit, setParallelLimit] = useState(FIRST_PARALLEL_STEP_LIMIT)
  const panelHeading = useRef<HTMLHeadingElement>(null)
  const focusPanel = useRef(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    loadQuotationPairs().then(setPairs, (e: unknown) => setError(String(e)))
    loadCrossrefPairs().then(setCrossrefs, (e: unknown) => setCrossrefError(String(e)))
    loadParallelPairs().then(setParallels, (e: unknown) => setParallelError(String(e)))
  }, [])

  // After a book in the list selects a different book, the focus goes to the heading of the list.
  useEffect(() => {
    if (focusPanel.current && selected) panelHeading.current?.focus({ preventScroll: false })
    focusPanel.current = false
  }, [selected])

  const toggle = (id: string) => setSelected((s) => (s === id ? null : id))
  const book = selected ? books.find((b) => b.id === selected) : undefined
  // The cross-reference lines at the limit of the selected step. None with the switch off.
  const lines = useMemo(() => (crossrefOn && crossrefs ? linesAtLimit(crossrefs, limit) : []), [crossrefOn, crossrefs, limit])
  // The parallel lines at the limit of their selected step. None with their switch off.
  const parallelLines = useMemo(
    () => (parallelOn && parallels ? linesAtLimit(parallels, parallelLimit) : []),
    [parallelOn, parallels, parallelLimit],
  )

  return (
    <div className="ref-page" data-page="quotations">
      <RefBar current="quotations" layout={layout} />
      <main className="ref-main">
        <h1>Connections</h1>
        <p className="ref-lead">
          Which books of the New Testament quote which books of the Old Testament. A line joins two books that have one quotation link or more. The color of a line goes from the book
          that quotes to the book that it quotes. Select a book to see its lines. Switch on Cross-references to see which books refer to each other in
          any direction. A cross-reference is not a quotation. Switch on Parallel passages to see where two books of the same testament tell the same
          account or give the same words. A parallel passage is not a quotation.
        </p>
        {/* The switch "Cross-references", in the form of the other switches: the name, and the state "On" or "Off".
            Its name is "Cross-references"; the state is aria-pressed. */}
        <button type="button" className="q-switch" aria-pressed={crossrefOn} onClick={() => setCrossrefOn(!crossrefOn)}>
          <span>Cross-references</span>
          <span className="q-switch-state" aria-hidden="true">
            {crossrefOn ? 'On' : 'Off'}
          </span>
        </button>
        {/* The line steps: only with the switch on. The selected step is in the state of the page. docs/DESIGN.md section 24.7. */}
        {crossrefOn && crossrefs && (
          <LineSteps
            label="How many cross-reference lines"
            unit={['link', 'links']}
            kind="cross-reference line"
            books={books}
            pairs={crossrefs}
            limits={LINE_STEP_LIMITS}
            limit={limit}
            onLimit={setLimit}
          />
        )}
        {/* The switch "Parallel passages", below the switch "Cross-references" and its line steps. docs/DESIGN.md section 25.4. */}
        <button type="button" className="q-switch" aria-pressed={parallelOn} onClick={() => setParallelOn(!parallelOn)}>
          <span>Parallel passages</span>
          <span className="q-switch-state" aria-hidden="true">
            {parallelOn ? 'On' : 'Off'}
          </span>
        </button>
        {parallelOn && parallels && (
          <LineSteps
            label="How many parallel lines"
            unit={['passage', 'passages']}
            kind="parallel line"
            books={books}
            pairs={parallels}
            limits={PARALLEL_STEP_LIMITS}
            limit={parallelLimit}
            onLimit={setParallelLimit}
          />
        )}
        {error && <p role="alert">The quotation links did not load. {error}</p>}
        {crossrefOn && crossrefError && <p role="alert">The cross-reference links did not load. {crossrefError}</p>}
        {parallelOn && parallelError && <p role="alert">The parallel passages did not load. {parallelError}</p>}
        {layout === 'narrow' && (
          <select className="q-select" aria-label="Select a book" value={selected ?? ''} onChange={(e) => setSelected(e.target.value || null)}>
            <option value="">Select a book</option>
            {books.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        )}
        <div className="q-layout" data-ready={pairs !== null}>
          {pairs && <Diagram books={books} pairs={pairs} crossrefs={lines} parallels={parallelLines} layout={layout} selected={selected} onSelect={toggle} />}
          {pairs && book && (
            <BookList
              books={books}
              pairs={pairs}
              crossrefs={crossrefOn ? lines : null}
              parallels={parallelOn ? parallelLines : null}
              book={book}
              headingRef={panelHeading}
              onSelect={(id) => {
                focusPanel.current = true
                setSelected(id)
              }}
            />
          )}
        </div>
        <p className="ref-foot">
          From the Bible Quotation Database. A thicker line has more quotation links.
          {crossrefOn && ' Gray dashed lines are cross-references of OpenBible.info, with 20 votes or more. A line needs the number of links that the selected step shows.'}
          {parallelOn &&
            ' Solid blue lines are parallel passages of the UBS Parallel Passages Database, CC BY-SA 4.0. A line needs the number of passages that the selected step shows.'}
        </p>
      </main>
    </div>
  )
}

/** A count with a comma after the thousands, for example 1,014. docs/DESIGN.md section 24.7. */
const count = (n: number) => n.toLocaleString('en-US')
const plural = (n: number, one: string, many: string) => `${count(n)} ${n === 1 ? one : many}`

interface LineStepsProps {
  /** The visible label above the steps, and the name of the radio group. */
  label: string
  /** The unit of the limit, one and many: "link" for the cross-reference lines, "passage" for the parallel lines. */
  unit: [string, string]
  /** The name of one line of the kind, for the sentence below the row: "cross-reference line" or "parallel line". */
  kind: string
  books: Book[]
  pairs: CrossrefPair[]
  /** The limits of the steps, few lines first. */
  limits: readonly number[]
  limit: number
  onLimit: (limit: number) => void
}

/**
 * The line steps of one kind of line: native radio inputs in one radio group, few lines first. The cross-reference
 * lines have six steps, and the parallel lines have five: docs/DESIGN.md sections 24.7 and 25.4. Each step has a bar, the count of
 * lines, and the limit. The height of a bar is 4 px plus 56 px times the square root of its count over the largest
 * count. A native radio group is one stop of the Tab key, and its arrow keys move the selection and the focus and
 * wrap at the ends. docs/DESIGN.md section 24.7.
 */
function LineSteps({ label, unit, kind, books, pairs, limits, limit, onLimit }: LineStepsProps) {
  const steps = useMemo(() => lineSteps(books, pairs, limits), [books, pairs, limits])
  const labelId = useId()
  const name = useId()
  const largest = Math.max(1, ...steps.map((s) => s.lines))
  const selected = steps.find((s) => s.limit === limit)
  return (
    <div className="q-steps">
      <span className="q-steps-label" id={labelId}>
        {label}
      </span>
      <div className="q-steps-row" role="radiogroup" aria-labelledby={labelId}>
        {steps.map((s) => (
          <label key={s.limit} className="q-steps-step">
            <input
              type="radio"
              name={name}
              value={s.limit}
              checked={s.limit === limit}
              aria-label={`${plural(s.lines, 'line', 'lines')}, ${plural(s.limit, unit[0], unit[1])} or more`}
              onChange={() => onLimit(s.limit)}
            />
            <span className="q-steps-bar" style={{ '--bar': Math.sqrt(s.lines / largest) } as CSSProperties} aria-hidden="true" />
            <span className="q-steps-count" aria-hidden="true">
              {count(s.lines)}
            </span>
            <span className="q-steps-limit" aria-hidden="true">
              {s.limit}+
            </span>
          </label>
        ))}
      </div>
      <p className="q-steps-meaning" aria-live="polite">
        {selected && (
          <>
            {plural(selected.lines, 'line', 'lines')}: pairs of books with {plural(selected.limit, unit[0], unit[1])} or more.
            {selected.noLine > 0 && (
              <span className="q-steps-none">
                {' '}
                {plural(selected.noLine, 'book has', 'books have')} no {kind} at this setting.
              </span>
            )}
          </>
        )}
      </p>
    </div>
  )
}

interface DiagramProps {
  books: Book[]
  pairs: QuotationPair[]
  /** The cross-reference lines at the limit. Empty with the switch off. */
  crossrefs: CrossrefPair[]
  /** The parallel lines at their limit. Empty with their switch off. */
  parallels: CrossrefPair[]
  layout: ScreenLayout
  selected: string | null
  onSelect: (id: string) => void
}

function Diagram({ books, pairs, crossrefs, parallels, layout, selected, onSelect }: DiagramProps) {
  const size = layout === 'narrow' ? NARROW_SIZE : WIDE_SIZE
  const d = useMemo(() => diagram(books, pairs, size), [books, pairs, size])
  // The cross-reference lines use the same curve as the quotation lines. A cross-reference line has no direction.
  const x = useMemo(() => diagram(books, crossrefs, size).lines, [books, crossrefs, size])
  // The parallel lines use the same curve too. A parallel line has no direction. docs/DESIGN.md section 25.3 rule 6.
  const par = useMemo(() => diagram(books, parallels, size).lines, [books, parallels, size])
  const ids = useId().replace(/:/g, '')
  const linked = useMemo(() => {
    const set = new Set<string>()
    if (selected)
      for (const p of pairs) {
        if (p.from === selected) set.add(p.to)
        if (p.to === selected) set.add(p.from)
      }
    // A name with a cross-reference line to the selected book also keeps its color. docs/DESIGN.md section 24.4.
    // A name with a line of any kind to the selected book keeps its color. docs/DESIGN.md section 25.4.
    if (selected)
      for (const p of [...crossrefs, ...parallels]) {
        if (p.from === selected) set.add(p.to)
        if (p.to === selected) set.add(p.from)
      }
    return set
  }, [pairs, crossrefs, parallels, selected])
  // The hit area of a name: the room of one book along the circle, 24 px at most, and 24 px at least
  // on the wide diagram. src/reference/quotationLayout.ts, function hitHeight.
  const hit = hitHeight(size, d.unit)
  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(id)
    }
  }

  return (
    <svg
      className="q-diagram"
      viewBox={`0 0 ${d.size} ${d.size}`}
      width={layout === 'narrow' ? '100%' : d.size}
      role="group"
      aria-label="Diagram of the quotation links between books"
    >
      <defs>
        {d.lines.map((l, i) =>
          !selected || l.pair.from === selected || l.pair.to === selected ? (
            <linearGradient key={i} id={`${ids}-q${i}`} gradientUnits="userSpaceOnUse" x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}>
              <stop offset="0" stopColor={l.from.color} />
              <stop offset="1" stopColor={l.to.color} />
            </linearGradient>
          ) : null,
        )}
      </defs>
      <g aria-hidden="true">
        {d.arcs.map((a, i) => (
          <path key={i} d={a.d} fill="none" stroke={a.color} strokeWidth={size.arcWidth} />
        ))}
        {/* The cross-reference lines, under the quotation lines. docs/DESIGN.md sections 24.3 and 24.4. */}
        {x.map((l, i) => {
          const on = !selected || l.pair.from === selected || l.pair.to === selected
          return (
            <path
              key={`x${i}`}
              className="q-echo"
              data-from={l.pair.from}
              data-to={l.pair.to}
              data-n={l.pair.n}
              data-on={on}
              d={l.d}
              fill="none"
              stroke={CROSSREF_INK}
              strokeWidth={crossrefWidth(size, l.pair.n)}
              strokeOpacity={selected ? (on ? 0.7 : 0.03) : 0.22}
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
          )
        })}
        {/* The parallel lines, over the gray lines and under the quotation lines. docs/DESIGN.md section 25.4. */}
        {par.map((l, i) => {
          const on = !selected || l.pair.from === selected || l.pair.to === selected
          return (
            <path
              key={`p${i}`}
              className="q-parallel"
              data-from={l.pair.from}
              data-to={l.pair.to}
              data-n={l.pair.n}
              data-on={on}
              d={l.d}
              fill="none"
              stroke={PARALLEL_INK}
              strokeWidth={parallelWidth(size, l.pair.n)}
              strokeOpacity={selected ? (on ? 0.9 : 0.04) : 0.5}
              strokeLinecap="round"
            />
          )
        })}
        {d.lines.map((l, i) => {
          const on = !selected || l.pair.from === selected || l.pair.to === selected
          return (
            <path
              key={i}
              className="q-line"
              data-from={l.pair.from}
              data-to={l.pair.to}
              data-n={l.pair.n}
              data-on={on}
              d={l.d}
              fill="none"
              stroke={on ? `url(#${ids}-q${i})` : DIM_INK}
              strokeWidth={l.width}
              strokeOpacity={selected ? (on ? 0.9 : 0.04) : 0.4}
              strokeLinecap="round"
            />
          )
        })}
      </g>
      {d.books.map((b) => {
        const isSelected = selected === b.book.id
        // A name with no line to the selected book is gray, at full opacity, so that its text keeps a
        // contrast of 4.5 to 1. Arthur decided this on 2026-11-14.
        const gray = selected !== null && !isSelected && !linked.has(b.book.id)
        return (
          <g
            key={b.book.id}
            className="q-book"
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            aria-label={b.book.name}
            data-book={b.book.id}
            data-gray={gray}
            // In the narrow layout, a name is smaller than 24 px. The list control above the diagram does
            // the same thing at 44 px: the exception "Equivalent" of WCAG 2.5.8.
            data-target-equivalent={layout === 'narrow' ? 'q-select' : undefined}
            transform={`rotate(${b.rotate} ${b.x} ${b.y})`}
            style={{ '--q': b.color } as CSSProperties}
            onClick={() => onSelect(b.book.id)}
            onKeyDown={(e) => onKey(e, b.book.id)}
          >
            <rect className="q-hit" x={b.flip ? b.x - size.label + 6 : b.x - 6} y={b.y - hit / 2} width={size.label} height={hit} rx={4} />
            <text
              x={b.x}
              y={b.y}
              fill={gray ? GRAY_NAME : b.color}
              fontSize={size.fontSize}
              fontWeight={isSelected ? 800 : 600}
              dominantBaseline="central"
              textAnchor={b.flip ? 'end' : 'start'}
            >
              {b.book.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

interface BookListProps {
  books: Book[]
  pairs: QuotationPair[]
  /** The cross-reference lines at the limit, or null with the switch off. */
  crossrefs: CrossrefPair[] | null
  /** The parallel lines at their limit, or null with their switch off. */
  parallels: CrossrefPair[] | null
  book: Book
  headingRef: RefObject<HTMLHeadingElement | null>
  onSelect: (id: string) => void
}

/** The text form of the lines of the selected book. */
function BookList({ books, pairs, crossrefs, parallels, book, headingRef, onSelect }: BookListProps) {
  const lists = quotationLists(books, pairs, book.id)
  const color = groupVar(groupOf(book))
  const list = (items: { book: Book; n: number }[], label: string, unit: [string, string] = ['quotation link', 'quotation links']) =>
    items.length ? (
      <ul aria-label={label}>
        {items.map((it) => (
          <li key={it.book.id}>
            <button type="button" style={{ color: groupVar(groupOf(it.book)) }} onClick={() => onSelect(it.book.id)}>
              {it.book.name}
            </button>
            <span>
              {it.n}
              <span className="sr-only"> {it.n === 1 ? unit[0] : unit[1]}</span>
            </span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="q-none">None.</p>
    )
  return (
    <section className="q-list" aria-labelledby="q-list-name" style={{ '--q': color } as CSSProperties}>
      <p className="q-band">{bandLabel(book.group)}</p>
      <h2 id="q-list-name" ref={headingRef} tabIndex={-1}>
        {book.name}
      </h2>
      <h3>Books that it quotes</h3>
      {list(lists.quotes, `Books that ${book.name} quotes`)}
      <h3>Books that quote it</h3>
      {list(lists.quotedBy, `Books that quote ${book.name}`)}
      {crossrefs && (
        <>
          <h3>Cross-references</h3>
          {list(pairList(books, crossrefs, book.id), `Books with cross-reference lines to ${book.name}`, ['cross-reference link', 'cross-reference links'])}
        </>
      )}
      {/* The group "Parallel passages", after "Cross-references". docs/DESIGN.md section 25.3 rule 9. */}
      {parallels && (
        <>
          <h3>Parallel passages</h3>
          {list(pairList(books, parallels, book.id), `Books with parallel lines to ${book.name}`, ['passage', 'passages'])}
        </>
      )}
      <a className="q-open" href={bookHref(book.id)}>
        Open {book.name}
        <span aria-hidden="true"> ›</span>
      </a>
    </section>
  )
}

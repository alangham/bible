// The cross-reference lines of the Quotations page: the script, the file, and the pure functions.
// docs/DESIGN.md section 24, docs/TASKS.md Task 59 steps 3 and 4, and the line steps of Task 60 step 2.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Book } from '../data/books.ts'
import type { CrossrefPair, QuotationPair } from '../data/dates.ts'
import {
  booksWithNoCrossrefLine,
  crossrefLines,
  crossrefLineSteps,
  crossrefList,
  crossrefWidth,
  FIRST_LINE_STEP_LIMIT,
  LINE_STEP_LIMITS,
  NARROW_SIZE,
  WIDE_SIZE,
} from './quotationLayout.ts'

const root = join(import.meta.dirname, '..', '..')
const FILE = join(root, 'public/data/crossref-pairs.json')
const books = JSON.parse(readFileSync(join(root, 'public/data/books.json'), 'utf8')) as Book[]
const quotations = JSON.parse(readFileSync(join(root, 'public/data/quotation-pairs.json'), 'utf8')) as QuotationPair[]
const order = new Map(books.map((b, i) => [b.id, i]))

/** The numbers of docs/DESIGN.md section 24.5. */
const SHA256 = 'e09347956c1684878d27e8d02dfbf594c2569f79cf053ac910b4ea076013a9cc'
const AT_LEAST: Record<number, number> = { 1: 1014, 3: 574, 5: 414, 10: 247, 20: 146, 50: 37 }

const read = () => {
  const bytes = readFileSync(FILE)
  return { bytes, pairs: JSON.parse(bytes.toString('utf8')) as CrossrefPair[] }
}

describe('scripts/build-crossref-pairs.mjs', () => {
  it('makes the file of section 24.5 again, with the same bytes, and reports the numbers of section 24.5', () => {
    const before = readFileSync(FILE)
    const out = execFileSync(process.execPath, [join(root, 'scripts/build-crossref-pairs.mjs')], { encoding: 'utf8' })
    const report = JSON.parse(out)
    expect(report).toEqual({
      links: 301528,
      linksWith20Votes: 15901,
      bookPairsWithAnyLink: 1139,
      bookPairsLeftOutForQuotation: 125,
      pairs: 1014,
      byClass: { 'OT-OT': 361, 'OT-NT': 367, 'NT-NT': 286 },
      maxN: 352,
      atLeast: { 1: 1014, 3: 574, 5: 414, 10: 247, 20: 146, 50: 37 },
      booksWithNoLineAt10: 15,
      bytes: 42286,
      sha256: SHA256,
    })
    expect(readFileSync(FILE).equals(before)).toBe(true)
  }, 120_000)
})

describe('public/data/crossref-pairs.json', () => {
  it('has the size and the SHA-256 of section 24.5', () => {
    const { bytes } = read()
    expect(bytes.length).toBe(42286)
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(SHA256)
  })

  it('is a list of { from, to, n }, with two different books, "from" first in Bible order, in the order of the books', () => {
    const { pairs } = read()
    expect(pairs).toHaveLength(1014)
    const seen = new Set<string>()
    let last = [-1, -1]
    for (const p of pairs) {
      expect(Object.keys(p)).toEqual(['from', 'to', 'n'])
      expect(order.has(p.from), p.from).toBe(true)
      expect(order.has(p.to), p.to).toBe(true)
      const [x, y] = [order.get(p.from)!, order.get(p.to)!]
      expect(x, `${p.from} ${p.to}`).toBeLessThan(y)
      expect(x > last[0] || (x === last[0] && y > last[1]), `${p.from} ${p.to}`).toBe(true)
      last = [x, y]
      seen.add(`${p.from}|${p.to}`)
    }
    expect(seen.size).toBe(pairs.length)
  })

  it('gives each pair 1 link or more', () => {
    for (const p of read().pairs) {
      expect(Number.isInteger(p.n), `${p.from} ${p.to}`).toBe(true)
      expect(p.n, `${p.from} ${p.to}`).toBeGreaterThanOrEqual(1)
    }
  })

  it('has no pair of books that has a quotation line, in either order', () => {
    const quoted = new Set(quotations.flatMap((q) => [`${q.from}|${q.to}`, `${q.to}|${q.from}`]))
    for (const p of read().pairs) expect(quoted.has(`${p.from}|${p.to}`), `${p.from} ${p.to}`).toBe(false)
  })

  it('has the numbers of section 24.5 for the limits 1, 3, 5, 10, 20, and 50, and 352 as the largest count', () => {
    const { pairs } = read()
    for (const [limit, count] of Object.entries(AT_LEAST)) expect(crossrefLines(pairs, Number(limit)), `limit ${limit}`).toHaveLength(count)
    expect(Math.max(...pairs.map((p) => p.n))).toBe(352)
    const testament = (id: string) => (order.get(id)! < 39 ? 'OT' : 'NT')
    const byClass: Record<string, number> = {}
    for (const p of pairs) byClass[`${testament(p.from)}-${testament(p.to)}`] = (byClass[`${testament(p.from)}-${testament(p.to)}`] ?? 0) + 1
    expect(byClass).toEqual({ 'OT-OT': 361, 'OT-NT': 367, 'NT-NT': 286 })
  })
})

describe('the cross-reference lines at a limit', () => {
  const pairs: CrossrefPair[] = [
    { from: 'genesis', to: 'exodus', n: 12 },
    { from: 'genesis', to: 'jude', n: 3 },
    { from: 'exodus', to: 'hebrews', n: 10 },
    { from: 'ruth', to: 'philemon', n: 1 },
  ]

  it('gives the pairs with the limit or more links, in the order of the file', () => {
    expect(crossrefLines(pairs, 1)).toEqual(pairs)
    expect(crossrefLines(pairs, 10)).toEqual([pairs[0], pairs[2]])
    expect(crossrefLines(pairs, 11)).toEqual([pairs[0]])
    expect(crossrefLines(pairs, 50)).toEqual([])
  })

  it('gives the books with no cross-reference line, in Bible order', () => {
    expect(booksWithNoCrossrefLine(books, pairs, 1)).toHaveLength(66 - 6)
    const at10 = booksWithNoCrossrefLine(books, pairs, 10).map((b) => b.id)
    expect(at10).toHaveLength(63)
    expect(at10).not.toContain('genesis')
    expect(at10).not.toContain('hebrews')
    expect(at10).toContain('jude')
    expect(at10).toEqual(books.map((b) => b.id).filter((id) => at10.includes(id)))
    expect(booksWithNoCrossrefLine(books, pairs, 13)).toHaveLength(66)
  })

  it('gives 15 books with no line at 10 for the file, and none at 1', () => {
    const { pairs: file } = read()
    expect(booksWithNoCrossrefLine(books, file, 10)).toHaveLength(15)
    expect(booksWithNoCrossrefLine(books, file, 1)).toHaveLength(0)
  })

  it('gives the list of a book: most links first, then Bible order, from either end of a line', () => {
    const more: CrossrefPair[] = [...pairs, { from: 'genesis', to: 'leviticus', n: 3 }]
    expect(crossrefList(books, more, 'genesis').map((x) => [x.book.id, x.n])).toEqual([
      ['exodus', 12],
      ['leviticus', 3],
      ['jude', 3],
    ])
    expect(crossrefList(books, more, 'exodus').map((x) => [x.book.id, x.n])).toEqual([
      ['genesis', 12],
      ['hebrews', 10],
    ])
    expect(crossrefList(books, more, 'psalms')).toEqual([])
  })

  it('makes a line 0.55 times the quotation line width of the same count step, and 0.6 at the least', () => {
    expect([1, 3, 10].map((n) => crossrefWidth(WIDE_SIZE, n))).toEqual([0.605, 1.155, 1.98])
    expect([1, 3, 10].map((n) => crossrefWidth(NARROW_SIZE, n))).toEqual([0.6, 0.77, 1.32])
  })
})

describe('the line steps', () => {
  it('has the six limits of section 24.7, few lines first, and the first step at 10', () => {
    expect(LINE_STEP_LIMITS).toEqual([50, 20, 10, 5, 3, 1])
    expect(FIRST_LINE_STEP_LIMIT).toBe(10)
    expect(LINE_STEP_LIMITS).toContain(FIRST_LINE_STEP_LIMIT)
  })

  it('gives 37, 146, 247, 414, 574, and 1,014 lines for the file, with 15 books with no line at 10 and none at 1', () => {
    const steps = crossrefLineSteps(books, read().pairs)
    expect(steps.map((s) => s.limit)).toEqual([50, 20, 10, 5, 3, 1])
    expect(steps.map((s) => s.lines)).toEqual([37, 146, 247, 414, 574, 1014])
    expect(steps.find((s) => s.limit === 10)!.noLine).toBe(15)
    expect(steps.find((s) => s.limit === 1)!.noLine).toBe(0)
  })

  it('counts the lines and the books with no line of a small set', () => {
    const pairs: CrossrefPair[] = [
      { from: 'genesis', to: 'exodus', n: 50 },
      { from: 'genesis', to: 'jude', n: 3 },
      { from: 'ruth', to: 'philemon', n: 1 },
    ]
    expect(crossrefLineSteps(books, pairs)).toEqual([
      { limit: 50, lines: 1, noLine: 64 },
      { limit: 20, lines: 1, noLine: 64 },
      { limit: 10, lines: 1, noLine: 64 },
      { limit: 5, lines: 1, noLine: 64 },
      { limit: 3, lines: 2, noLine: 63 },
      { limit: 1, lines: 3, noLine: 61 },
    ])
  })
})

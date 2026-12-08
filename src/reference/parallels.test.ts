// The parallel lines of the Quotations page: the source, the script, the file, and the pure functions.
// docs/DESIGN.md section 25, docs/TASKS.md Task 62 steps 1, 3, 5, and 7.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Book } from '../data/books.ts'
import type { CrossrefPair, QuotationPair } from '../data/dates.ts'
import {
  booksWithNoLine,
  FIRST_PARALLEL_STEP_LIMIT,
  lineSteps,
  linesAtLimit,
  NARROW_SIZE,
  pairList,
  PARALLEL_STEP_LIMITS,
  parallelWidth,
  WIDE_SIZE,
} from './quotationLayout.ts'

const root = join(import.meta.dirname, '..', '..')
const FILE = join(root, 'public/data/parallel-pairs.json')
const SOURCE = join(root, 'sources/ubs-parallel-passages')
const books = JSON.parse(readFileSync(join(root, 'public/data/books.json'), 'utf8')) as Book[]
const quotations = JSON.parse(readFileSync(join(root, 'public/data/quotation-pairs.json'), 'utf8')) as QuotationPair[]
const order = new Map(books.map((b, i) => [b.id, i]))
const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex')

/** The numbers of docs/DESIGN.md section 25.6, and the size and the SHA-256 of the file of Task 62. */
const BYTES = 10362
const SHA256 = '77b9bc39b4c7d29ba964bc6010cee7ddc832b1e44895771b103d16860d9498c4'
const AT_LEAST: Record<number, number> = { 1: 241, 2: 136, 3: 85, 5: 37, 10: 25 }
const NO_LINE: Record<number, number> = { 1: 15, 2: 21, 3: 23, 5: 31, 10: 41 }

const read = () => {
  const bytes = readFileSync(FILE)
  return { bytes, pairs: JSON.parse(bytes.toString('utf8')) as CrossrefPair[] }
}

describe('sources/ubs-parallel-passages', () => {
  it('has the three UBS files of commit b5ec693 with no change: the SHA-256 of docs/DATA-SOURCES.md section 16', () => {
    const xml = readFileSync(join(SOURCE, 'ParallelPassages.xml'))
    expect(xml.length).toBe(336250)
    expect(sha256(xml)).toBe('d43e7554556c1a1c5e2464e6b5ad8a4ab9118ada11060bf6b200abf3d0d0a394')
    expect(sha256(readFileSync(join(SOURCE, 'README.md')))).toBe('c7a50b1c25b34ddf1abdc5f587b556f4faf17f6569b9973862d8bc661d9c6210')
    expect(sha256(readFileSync(join(SOURCE, 'LICENSE.md')))).toBe('7abe19ec9bb73b36141b999b861d24ad855e808bafe0f81e84cce28556f6c297')
  })
})

describe('scripts/build-parallel-pairs.mjs', () => {
  it('makes the file again, with the same bytes, and reports the numbers of section 25.6', () => {
    const before = readFileSync(FILE)
    const out = execFileSync(process.execPath, [join(root, 'scripts/build-parallel-pairs.mjs')], { encoding: 'utf8' })
    expect(JSON.parse(out)).toEqual({
      sourceSha256: 'd43e7554556c1a1c5e2464e6b5ad8a4ab9118ada11060bf6b200abf3d0d0a394',
      passages: 2193,
      verses: 5266,
      passagePairsBetweenTestamentsLeftOut: 365,
      pairsLeftOutForQuotation: 0,
      pairs: 241,
      byClass: { 'OT-OT': 41, 'NT-NT': 200 },
      maxN: 470,
      maxPair: 'matthew|luke',
      atLeast: AT_LEAST,
      booksWithNoLine: NO_LINE,
      bytes: BYTES,
      sha256: SHA256,
    })
    expect(readFileSync(FILE).equals(before)).toBe(true)
  }, 60_000)
})

describe('public/data/parallel-pairs.json', () => {
  it('has the size and the SHA-256 of the build of Task 62', () => {
    const { bytes } = read()
    expect(bytes.length).toBe(BYTES)
    expect(sha256(bytes)).toBe(SHA256)
  })

  it('is a list of { from, to, n }, "from" first in Bible order, in the order of "from" and then "to", with no pair two times', () => {
    const { pairs } = read()
    expect(pairs).toHaveLength(241)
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
      expect(Number.isInteger(p.n) && p.n >= 1, `${p.from} ${p.to}`).toBe(true)
      seen.add(`${p.from}|${p.to}`)
    }
    expect(seen.size).toBe(pairs.length)
  })

  it('has 41 OT to OT pairs and 200 NT to NT pairs, no pair of two testaments, and no pair of one book', () => {
    const { pairs } = read()
    const testament = (id: string) => (order.get(id)! < 39 ? 'OT' : 'NT')
    const byClass: Record<string, number> = {}
    for (const p of pairs) {
      expect(p.from, p.to).not.toBe(p.to)
      expect(testament(p.from), `${p.from} ${p.to}`).toBe(testament(p.to))
      const k = `${testament(p.from)}-${testament(p.to)}`
      byClass[k] = (byClass[k] ?? 0) + 1
    }
    expect(byClass).toEqual({ 'OT-OT': 41, 'NT-NT': 200 })
  })

  it('has no pair of books that has a quotation line, in either order', () => {
    const quoted = new Set(quotations.flatMap((q) => [`${q.from}|${q.to}`, `${q.to}|${q.from}`]))
    for (const p of read().pairs) expect(quoted.has(`${p.from}|${p.to}`), `${p.from} ${p.to}`).toBe(false)
  })

  it('gives 1 Kings with 2 Chronicles 215 passages, and Matthew with Luke 470, the largest count', () => {
    const { pairs } = read()
    const n = (from: string, to: string) => pairs.find((p) => p.from === from && p.to === to)?.n
    expect(n('1-kings', '2-chronicles')).toBe(215)
    expect(n('matthew', 'luke')).toBe(470)
    expect(Math.max(...pairs.map((p) => p.n))).toBe(470)
  })
})

describe('the parallel lines at a limit', () => {
  it('has the five limits of section 25.3 rule 8, few lines first, and the first step at 3', () => {
    expect(PARALLEL_STEP_LIMITS).toEqual([10, 5, 3, 2, 1])
    expect(FIRST_PARALLEL_STEP_LIMIT).toBe(3)
    expect(PARALLEL_STEP_LIMITS).toContain(FIRST_PARALLEL_STEP_LIMIT)
  })

  it('gives 25, 37, 85, 136, and 241 lines, with 41, 31, 23, 21, and 15 books with no parallel line', () => {
    const { pairs } = read()
    const steps = lineSteps(books, pairs, PARALLEL_STEP_LIMITS)
    expect(steps).toEqual([
      { limit: 10, lines: 25, noLine: 41 },
      { limit: 5, lines: 37, noLine: 31 },
      { limit: 3, lines: 85, noLine: 23 },
      { limit: 2, lines: 136, noLine: 21 },
      { limit: 1, lines: 241, noLine: 15 },
    ])
    for (const [limit, count] of Object.entries(AT_LEAST)) expect(linesAtLimit(pairs, Number(limit)), `limit ${limit}`).toHaveLength(count)
    for (const [limit, count] of Object.entries(NO_LINE)) expect(booksWithNoLine(books, pairs, Number(limit)), `limit ${limit}`).toHaveLength(count)
  })

  it('gives the list of a book at a limit: most passages first, then Bible order', () => {
    const lines = linesAtLimit(read().pairs, FIRST_PARALLEL_STEP_LIMIT)
    const luke = pairList(books, lines, 'luke').map((x) => [x.book.id, x.n])
    expect(luke.slice(0, 3)).toEqual([
      ['matthew', 470],
      ['mark', 350],
      ['john', 66],
    ])
    for (const [, n] of luke) expect(n).toBeGreaterThanOrEqual(3)
    expect(pairList(books, lines, 'ruth')).toEqual([])
  })

  it('makes a parallel line as wide as the quotation line of the same count step', () => {
    expect([1, 3, 10].map((n) => parallelWidth(WIDE_SIZE, n))).toEqual(WIDE_SIZE.lineWidths)
    expect([2, 9, 470].map((n) => parallelWidth(NARROW_SIZE, n))).toEqual(NARROW_SIZE.lineWidths)
  })
})

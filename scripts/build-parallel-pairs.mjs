// Builds public/data/parallel-pairs.json: for each pair of books of one testament, the number of passages of the
// UBS Parallel Passages Database that have a verse of each book. docs/DESIGN.md section 25, docs/TASKS.md Task 62.
//
// - The source is sources/ubs-parallel-passages/ParallelPassages.xml, unchanged, CC BY-SA 4.0. The output file is
//   under CC BY-SA 4.0 too: docs/DESIGN.md section 25.1, and public/licenses/ubs-parallel-passages.txt.
// - The file is simple XML: <Passages>, then <Passage> elements, each with <Verse HEB="…"> or <Verse GRK="…"> elements
//   that hold one reference, for example "MRK 10:7-8". A regular expression reads it, and the script stops at any
//   element of a different form. The script reads only the book code of each reference. It uses no match number.
// - A pair is two different books of one testament: OT to OT or NT to NT. A passage counts once for each pair of its
//   books. A passage with verses of one book gives no pair. docs/DESIGN.md section 25.3 rules 2 and 3.
// - A pair with a quotation line is left out, by rule 4 of section 25.3. The data has no such pair.
// - "from" is the book that is first in Bible order. The data has no direction.
//
// Usage: node scripts/build-parallel-pairs.mjs

import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { USFM } from './links-common.mjs'

const ROOT = join(import.meta.dirname, '..')
const SOURCE = join(ROOT, 'sources/ubs-parallel-passages/ParallelPassages.xml')
const books = JSON.parse(readFileSync(join(ROOT, 'public/data/books.json'), 'utf8'))
if (books.length !== USFM.length) throw new Error(`books.json has ${books.length} books, USFM has ${USFM.length}`)
const OT = 39

const xml = readFileSync(SOURCE, 'utf8').replace(/^﻿/, '')
const body = /^<\?xml[^>]*\?>\s*<Passages>([\s\S]*)<\/Passages>\s*$/.exec(xml)
if (!body) throw new Error('ParallelPassages.xml: no <Passages> root element')
const rest = body[1].replace(/<Passage>[\s\S]*?<\/Passage>/g, '')
if (rest.trim()) throw new Error(`ParallelPassages.xml: text outside a <Passage>: ${rest.trim().slice(0, 80)}`)

const passages = []
const unmapped = new Set()
let verses = 0
for (const m of body[1].matchAll(/<Passage>([\s\S]*?)<\/Passage>/g)) {
  const inner = m[1]
  const list = [...inner.matchAll(/<Verse (?:HEB|GRK)="[0-9]*">(\w{3}) \d+:\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*<\/Verse>/g)]
  if (inner.replace(/<Verse (?:HEB|GRK)="[0-9]*">[^<]*<\/Verse>/g, '').trim()) throw new Error(`a <Passage> with a different element: ${inner.slice(0, 80)}`)
  if (list.length !== (inner.match(/<Verse /g) ?? []).length) throw new Error(`a <Verse> with a reference of a different form: ${inner.slice(0, 80)}`)
  verses += list.length
  const ids = new Set()
  for (const v of list) {
    const b = USFM.indexOf(v[1])
    if (b < 0) unmapped.add(v[1])
    else ids.add(b)
  }
  passages.push([...ids].sort((x, y) => x - y))
}
if (unmapped.size) throw new Error(`book codes with no book: ${[...unmapped].join(', ')}`)

const index = new Map(books.map((b, i) => [b.id, i]))
const quoted = new Set(
  JSON.parse(readFileSync(join(ROOT, 'public/data/quotation-pairs.json'), 'utf8')).map((p) => {
    const [x, y] = [index.get(p.from), index.get(p.to)].sort((m, n) => m - n)
    return `${x}|${y}`
  }),
)

const count = new Map()
let leftOutBetweenTestaments = 0
for (const ids of passages)
  for (let i = 0; i < ids.length; i++)
    for (let j = i + 1; j < ids.length; j++) {
      const [x, y] = [ids[i], ids[j]]
      if (x < OT !== y < OT) {
        leftOutBetweenTestaments++
        continue
      }
      count.set(`${x}|${y}`, (count.get(`${x}|${y}`) ?? 0) + 1)
    }
const pairs = [...count.entries()]
  .filter(([k]) => !quoted.has(k))
  .map(([k, n]) => {
    const [x, y] = k.split('|').map(Number)
    return { x, y, n }
  })
  .sort((p, q) => p.x - q.x || p.y - q.y)
  .map(({ x, y, n }) => ({ from: books[x].id, to: books[y].id, n }))
const text = JSON.stringify(pairs)
writeFileSync(join(ROOT, 'public/data/parallel-pairs.json'), text)

const ot = (id) => index.get(id) < OT
const byClass = {}
for (const p of pairs) {
  const c = `${ot(p.from) ? 'OT' : 'NT'}-${ot(p.to) ? 'OT' : 'NT'}`
  byClass[c] = (byClass[c] ?? 0) + 1
}
const top = pairs.reduce((a, p) => (p.n > a.n ? p : a), pairs[0])
const limits = [1, 2, 3, 5, 10]
const report = {
  sourceSha256: createHash('sha256').update(readFileSync(SOURCE)).digest('hex'),
  passages: passages.length,
  verses,
  passagePairsBetweenTestamentsLeftOut: leftOutBetweenTestaments,
  pairsLeftOutForQuotation: [...count.keys()].filter((k) => quoted.has(k)).length,
  pairs: pairs.length,
  byClass,
  maxN: top.n,
  maxPair: `${top.from}|${top.to}`,
  atLeast: Object.fromEntries(limits.map((t) => [t, pairs.filter((p) => p.n >= t).length])),
  booksWithNoLine: Object.fromEntries(
    limits.map((t) => [t, books.filter((b) => !pairs.some((p) => p.n >= t && (p.from === b.id || p.to === b.id))).length]),
  ),
  bytes: Buffer.byteLength(text),
  sha256: createHash('sha256').update(text).digest('hex'),
}
console.log(JSON.stringify(report, null, 1))

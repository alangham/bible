// Builds public/data/crossref-pairs.json: for each pair of books, the number of OpenBible.info links of 20 votes or more.
// docs/DESIGN.md: the cross-reference lines of the page "Connections".
//
// - The links are the links of readOpenBible (scripts/links-common.mjs): a row and its reverse are one link, with the
//   higher votes. The votes limit is LIMIT.minVotes of scripts/build-links.mjs, 20.
// - A pair of books with a quotation link is left out. The quotation lines of the page are the pairs of quotation-pairs.json.
// - "from" is the book that is first in Bible order. The data has no direction.
//
// Usage: node scripts/build-crossref-pairs.mjs [--report]

import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { readOpenBible } from './links-common.mjs'

const ROOT = join(import.meta.dirname, '..')
const MIN_VOTES = 20
const books = JSON.parse(readFileSync(join(ROOT, 'public/data/books.json'), 'utf8'))
const verses = new Set()
{
  let b = -1
  let last = ''
  for (const line of readFileSync(join(ROOT, 'sources/bsb/bsb.txt'), 'utf8').replace(/^﻿/, '').split(/\r?\n/)) {
    const m = /^(.+) (\d+):(\d+)\t/.exec(line)
    if (!m) continue
    if (m[1] !== last) {
      last = m[1]
      b++
    }
    verses.add(`${b}:${m[2]}:${m[3]}`)
  }
}
const { links } = readOpenBible(ROOT, verses)
const count = new Map()
for (const l of links.values()) {
  if (l.votes < MIN_VOTES || l.a.b === l.b.b) continue
  const [x, y] = l.a.b < l.b.b ? [l.a.b, l.b.b] : [l.b.b, l.a.b]
  count.set(`${x}|${y}`, (count.get(`${x}|${y}`) ?? 0) + 1)
}
const index = new Map(books.map((b, i) => [b.id, i]))
const quoted = new Set(
  JSON.parse(readFileSync(join(ROOT, 'public/data/quotation-pairs.json'), 'utf8')).map((p) => {
    const [x, y] = [index.get(p.from), index.get(p.to)].sort((m, n) => m - n)
    return `${x}|${y}`
  }),
)
const pairs = [...count.entries()]
  .filter(([k]) => !quoted.has(k))
  .map(([k, n]) => {
    const [x, y] = k.split('|').map(Number)
    return { from: books[x].id, to: books[y].id, n }
  })
  .sort((p, q) => index.get(p.from) - index.get(q.from) || index.get(p.to) - index.get(q.to))
const text = JSON.stringify(pairs)
writeFileSync(join(ROOT, 'public/data/crossref-pairs.json'), text)

const ot = (id) => index.get(id) < 39
const cls = (p) => `${ot(p.from) ? 'OT' : 'NT'}-${ot(p.to) ? 'OT' : 'NT'}`
const byClass = {}
for (const p of pairs) byClass[cls(p)] = (byClass[cls(p)] ?? 0) + 1
const report = {
  links: links.size,
  linksWith20Votes: [...links.values()].filter((l) => l.votes >= MIN_VOTES).length,
  bookPairsWithAnyLink: count.size,
  bookPairsLeftOutForQuotation: [...count.keys()].filter((k) => quoted.has(k)).length,
  pairs: pairs.length,
  byClass,
  maxN: Math.max(...pairs.map((p) => p.n)),
  atLeast: Object.fromEntries([1, 3, 5, 10, 20, 50].map((t) => [t, pairs.filter((p) => p.n >= t).length])),
  booksWithNoLineAt10: books.filter((b) => !pairs.some((p) => p.n >= 10 && (p.from === b.id || p.to === b.id))).length,
  bytes: Buffer.byteLength(text),
  sha256: createHash('sha256').update(text).digest('hex'),
}
console.log(JSON.stringify(report, null, 1))

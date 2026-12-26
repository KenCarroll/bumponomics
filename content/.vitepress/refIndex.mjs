import fs from 'fs'
import path from 'path'

const BOOK_DIRS = [
  '01-our-common-ground',
  '02-todays-economic-system',
  '03-bumponomics',
  '04-possible-directions-and-transition',
  '05-seeing-it-in-motion'
]

function stripMdInline(str) {
  return String(str || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function mdInlineToSafeHtml(str) {
  const escaped = String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  return escaped
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .trim()
}

function walkMarkdownFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walkMarkdownFiles(full, out)
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(full)
    }
  }
  return out
}

function parseKeyTakeaways(contentRoot) {
  const map = {}
  const file = path.join(contentRoot, 'key-takeaways.md')
  if (!fs.existsSync(file)) return map
  const raw = fs.readFileSync(file, 'utf8')
  const lineRe = /^-\s+\*\*\[(\d+(?:\.\d+)+)\s+[^\]]+\]\(([^)]+)\):\*\*\s+(.+)$/gm
  let m
  while ((m = lineRe.exec(raw)) !== null) {
    map[m[1]] = {
      link: m[2].replace(/\.md$/, ''),
      summary: stripMdInline(m[3]),
      summaryHtml: mdInlineToSafeHtml(m[3])
    }
  }
  return map
}

function parseChapters(contentRoot) {
  const takeaways = parseKeyTakeaways(contentRoot)
  const chapters = {}
  const byLink = {}

  for (const sub of BOOK_DIRS) {
    const files = walkMarkdownFiles(path.join(contentRoot, sub))
    for (const full of files) {
      const rel = path.relative(contentRoot, full).replace(/\\/g, '/').replace(/\.md$/, '')
      const link = `/${rel}`
      const raw = fs.readFileSync(full, 'utf8')
      const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
      const fm = fmMatch ? fmMatch[1] : ''

      const titleMatch = fm.match(/^title:\s*(?:"([^"\r\n]+)"|'([^'\r\n]+)'|([^\r\n]+))$/m)
      const h1Match = raw.match(/^#\s+(?:<[^>]+>\s*)*(.+)$/m)
      const title = titleMatch
        ? (titleMatch[1] || titleMatch[2] || titleMatch[3]).trim()
        : (h1Match ? stripMdInline(h1Match[1]) : path.basename(rel))

      const numMatch = title.match(/^(\d+(?:\.\d+)+)\s+(.+)$/)
      if (!numMatch) continue

      const num = numMatch[1]
      const shortTitle = numMatch[2].trim()

      const objMatch = fm.match(/^objective:\s*(?:"([^"\r\n]+)"|'([^'\r\n]+)'|([^\r\n]+))$/m)
      const objective = objMatch ? (objMatch[1] || objMatch[2] || objMatch[3]).trim() : ''

      const tk = takeaways[num]
      const summary = tk?.summary || objective
      const summaryHtml = tk?.summaryHtml || mdInlineToSafeHtml(objective)

      const entry = {
        num,
        title,
        shortTitle,
        link,
        summary,
        summaryHtml
      }
      chapters[num] = entry
      byLink[link] = num
    }
  }

  return { chapters, byLink }
}

function normalizeTermKey(str) {
  return String(str || '')
    .replace(/[®™]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

// Explicit aliases so bolded variants in prose resolve cleanly to canonical glossary entries
const GLOSSARY_ALIASES = {
  '4ds': ['4ds', 'the 4ds', '4d'],
  '4d consequence test': ['4d consequence test'],
  'bumponomics': ['bumponomics'],
  'bumps': ['bumps'],
  'bumpscapes': ['bumpscapes', 'bumpscape'],
  'bumpskills': ['bumpskills'],
  'bumpstrata': ['bumpstrata'],
  'compass': ['compass', 'compasses'],
  'debase': ['debase'],
  'failure demand': ['failure demand'],
  'give (+give / -give)': ['give', '+give', '-give', 'give (+give / -give)'],
  'humps': ['humps', 'hump'],
  'large living networks (llns)': ['large living networks', 'large living networks (llns)', 'llns', 'lln'],
  'lumps': ['lumps', 'lump'],
  'ma(4)d': ['ma(4)d'],
  'map principle': ['map principle', 'the map principle', 'map'],
  'marketplace of problems': ['marketplace of problems'],
  'oosawid': ['oosawid'],
  'participatory problem interaction': ['participatory problem interaction'],
  'problem moats': ['problem moats', 'problem moat'],
  'proof-of-problem / proof-of-situation': ['proof-of-problem', 'proof-of-situation'],
  'sparring': ['sparring'],
  'states-of-beings': ['states-of-beings', 'states-of-beings+', 'state-of-being'],
  'statistical intelligence (si)': ['statistical intelligence', 'statistical intelligence (si)'],
  'swarm': ['swarm', 'swarms'],
  'trade-offs': ['trade-offs'],
  "who's r-arsed": ["who's r-arsed"]
}

function parseGlossary(contentRoot) {
  const glossary = {}
  const aliasToKey = {}
  const file = path.join(contentRoot, 'glossary.md')
  if (!fs.existsSync(file)) return { glossary, aliasToKey }

  const raw = fs.readFileSync(file, 'utf8')
  const rowRe = /^\|\s*\*\*([^*|]+)\*\*\s*\|\s*([^|]+)\|\s*([^|]+)\|/gm
  let m
  while ((m = rowRe.exec(raw)) !== null) {
    const term = m[1].trim()
    const meaningRaw = m[2].trim()
    const linkCol = m[3].trim()

    const linkMatch = linkCol.match(/\[([^\]]+)\]\(([^)]+)\)/)
    const sourceLabel = linkMatch ? stripMdInline(linkMatch[1]) : stripMdInline(linkCol)
    const link = linkMatch ? linkMatch[2].replace(/\.md(?=#|$)/, '') : '/glossary'

    const key = normalizeTermKey(term)
    glossary[key] = {
      key,
      term,
      meaning: stripMdInline(meaningRaw),
      meaningHtml: mdInlineToSafeHtml(meaningRaw),
      link,
      sourceLabel
    }

    const aliases = GLOSSARY_ALIASES[key] || [key]
    for (const a of aliases) {
      aliasToKey[a] = key
    }
  }

  return { glossary, aliasToKey }
}

export function buildReferenceIndex(contentRoot) {
  const { chapters, byLink } = parseChapters(contentRoot)
  const { glossary, aliasToKey } = parseGlossary(contentRoot)
  return { chapters, byLink, glossary, aliasToKey }
}

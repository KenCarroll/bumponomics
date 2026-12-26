import path from 'path'
import { buildReferenceIndex } from './refIndex.mjs'

function normalizeTermKey(str) {
  return String(str || '')
    .replace(/[®™]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

// Keep the book's own title clean rather than underlining it on every paragraph
const SKIP_AUTO_TERMS = new Set(['bumponomics'])

function resolveChapterKeyFromHref(href, currentRelPath, byLink) {
  if (!href || /^https?:|^mailto:|^#/.test(href)) return null
  const cleanHref = href.split('#')[0].split('?')[0].replace(/\.md$/, '').replace(/\.html$/, '')
  if (!cleanHref) return null

  let resolved = cleanHref
  if (!cleanHref.startsWith('/')) {
    const dir = currentRelPath ? path.posix.dirname('/' + currentRelPath.replace(/\\/g, '/')) : '/'
    resolved = path.posix.normalize(path.posix.join(dir, cleanHref))
  }
  return byLink[resolved] || null
}

function makeLinkTokens(Token, href, label, refType, refKey, innerTokens = null) {
  const open = new Token('link_open', 'a', 1)
  open.attrSet('href', href)
  open.attrSet('class', `bumps-ref-link bumps-ref-${refType}`)
  open.attrSet('data-ref-type', refType)
  open.attrSet('data-ref-key', refKey)

  const close = new Token('link_close', 'a', -1)

  if (innerTokens) {
    return [open, ...innerTokens, close]
  }
  const text = new Token('text', '', 0)
  text.content = label
  return [open, text, close]
}

// Match "Chapter 4.3.5", "Ch. 4.3.5", or parenthesised "(4.3.5)" / "(4.1)"
const CHAPTER_REF_RE = /(\b(?:Chapter|Ch\.)\s+)(\d+(?:\.\d+)+)(?![0-9.%-])|(\()(\d+(?:\.\d+)+)(\))|(\bChapters\s+)(\d+(?:\.\d+)+)(\s+(?:to|and|–|-)\s+)(\d+(?:\.\d+)+)(?![0-9.%-])/g

function linkChapterRefsInText(Token, text, chapters) {
  CHAPTER_REF_RE.lastIndex = 0
  let lastIdx = 0
  const out = []
  let changed = false
  let m

  while ((m = CHAPTER_REF_RE.exec(text)) !== null) {
    const matchStart = m.index
    const matchEnd = CHAPTER_REF_RE.lastIndex

    // Case 1: "Chapter 4.3.5" / "Ch. 4.3.5"
    if (m[1] && m[2]) {
      const num = m[2]
      const ch = chapters[num]
      if (!ch) continue
      if (matchStart > lastIdx) {
        const t = new Token('text', '', 0)
        t.content = text.slice(lastIdx, matchStart)
        out.push(t)
      }
      out.push(...makeLinkTokens(Token, ch.link, `${m[1]}${num}`, 'chapter', num))
      lastIdx = matchEnd
      changed = true
      continue
    }

    // Case 2: "(4.3.5)"
    if (m[3] && m[4] && m[5]) {
      const num = m[4]
      const ch = chapters[num]
      if (!ch) continue
      if (matchStart > lastIdx) {
        const t = new Token('text', '', 0)
        t.content = text.slice(lastIdx, matchStart)
        out.push(t)
      }
      const lp = new Token('text', '', 0)
      lp.content = '('
      const rp = new Token('text', '', 0)
      rp.content = ')'
      out.push(lp, ...makeLinkTokens(Token, ch.link, num, 'chapter', num), rp)
      lastIdx = matchEnd
      changed = true
      continue
    }

    // Case 3: "Chapters 3.5 to 3.7"
    if (m[6] && m[7] && m[8] && m[9]) {
      const ch1 = chapters[m[7]]
      const ch2 = chapters[m[9]]
      if (!ch1 && !ch2) continue
      if (matchStart > lastIdx) {
        const t = new Token('text', '', 0)
        t.content = text.slice(lastIdx, matchStart)
        out.push(t)
      }
      const prefix = new Token('text', '', 0)
      prefix.content = m[6]
      out.push(prefix)
      if (ch1) {
        out.push(...makeLinkTokens(Token, ch1.link, m[7], 'chapter', m[7]))
      } else {
        const t1 = new Token('text', '', 0)
        t1.content = m[7]
        out.push(t1)
      }
      const mid = new Token('text', '', 0)
      mid.content = m[8]
      out.push(mid)
      if (ch2) {
        out.push(...makeLinkTokens(Token, ch2.link, m[9], 'chapter', m[9]))
      } else {
        const t2 = new Token('text', '', 0)
        t2.content = m[9]
        out.push(t2)
      }
      lastIdx = matchEnd
      changed = true
    }
  }

  if (!changed) return null
  if (lastIdx < text.length) {
    const tail = new Token('text', '', 0)
    tail.content = text.slice(lastIdx)
    out.push(tail)
  }
  return out
}

export function bumpsRefAutoLinker(md, contentRoot) {
  const index = buildReferenceIndex(contentRoot)

  md.core.ruler.after('inline', 'bumps_ref_auto_linker', (state) => {
    const Token = state.Token
    const relPath = state.env?.relativePath || ''
    const isGlossaryPage = /(^|\/)glossary\.md$/i.test(relPath)

    let inHeading = false

    for (let i = 0; i < state.tokens.length; i++) {
      const tok = state.tokens[i]
      if (tok.type === 'heading_open') {
        inHeading = true
        continue
      }
      if (tok.type === 'heading_close') {
        inHeading = false
        continue
      }
      if (inHeading || tok.type !== 'inline' || !tok.children?.length) continue

      const children = tok.children
      const next = []
      let linkDepth = 0

      for (let j = 0; j < children.length; j++) {
        const child = children[j]

        if (child.type === 'link_open') {
          linkDepth++
          // Enrich existing chapter links with hover preview data attributes
          const href = child.attrGet('href')
          const chKey = resolveChapterKeyFromHref(href, relPath, index.byLink)
          if (chKey && !child.attrGet('data-ref-type')) {
            const prevCls = child.attrGet('class') || ''
            child.attrSet('class', prevCls ? `${prevCls} bumps-ref-hoverable` : 'bumps-ref-hoverable')
            child.attrSet('data-ref-type', 'chapter')
            child.attrSet('data-ref-key', chKey)
          }
          next.push(child)
          continue
        }

        if (child.type === 'link_close') {
          linkDepth = Math.max(0, linkDepth - 1)
          next.push(child)
          continue
        }

        if (linkDepth > 0) {
          next.push(child)
          continue
        }

        // Enhance bolded glossary terms: strong_open + single text + strong_close
        if (
          !isGlossaryPage &&
          child.type === 'strong_open' &&
          j + 2 < children.length &&
          children[j + 1].type === 'text' &&
          children[j + 2].type === 'strong_close'
        ) {
          const rawTerm = children[j + 1].content
          const norm = normalizeTermKey(rawTerm)
          const canonicalKey = index.aliasToKey[norm]
          if (canonicalKey && !SKIP_AUTO_TERMS.has(canonicalKey)) {
            const entry = index.glossary[canonicalKey]
            if (entry) {
              next.push(
                ...makeLinkTokens(
                  Token,
                  entry.link,
                  rawTerm,
                  'term',
                  canonicalKey,
                  [child, children[j + 1], children[j + 2]]
                )
              )
              j += 2
              continue
            }
          }
        }

        // Auto-link unlinked chapter references in plain text tokens
        if (child.type === 'text' && child.content) {
          const linked = linkChapterRefsInText(Token, child.content, index.chapters)
          if (linked) {
            next.push(...linked)
            continue
          }
        }

        next.push(child)
      }

      tok.children = next
    }
  })
}

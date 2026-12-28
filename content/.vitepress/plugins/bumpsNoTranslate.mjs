/**
 * Build-time markdown-it plugin that protects Bumpconductor B.V. trademarks
 * and canonical uppercase BUMPONOMICS® method acronyms from browser auto-translation
 * (Chrome/Google Translate, Safari Translate, Edge, DeepL) using the HTML5
 * `translate="no"` attribute + `notranslate` class.
 *
 * - Keeps Markdown source files 100% clean (zero inline HTML clutter).
 * - Leaves lowercase ordinary speech (e.g. "bumps", "give", "trade-offs")
 *   untouched so browser translators translate everyday prose naturally.
 * - Preserves matched terms inside standard `text` tokens so heading anchor
 *   slugs (`markdown-it-anchor`) remain 100% unchanged.
 */

const PROTECTED_TERMS_RE =
  /(?<![A-Za-z0-9])(?:BUMPONOMICS®?|BUMPSCAPES™?|BUMPSKILLS™?|Bumpstrata™?|Bumpconductor B\.V\.|WHO['’]S R-ARSED|TRADE-OFFS|SPARRING|OOSAWID|DEBASE|BUMPS®|BUMPS|GIVE|4Ds)(?![A-Za-z0-9])/g

export function bumpsNoTranslate(md) {
  md.core.ruler.push('bumps_notranslate', (state) => {
    for (const token of state.tokens) {
      if (token.type !== 'inline' || !token.children || token.children.length === 0) {
        continue
      }

      const nextChildren = []
      let insideNoTranslate = 0

      for (const child of token.children) {
        if (child.type === 'html_inline') {
          if (/translate=["']no["']/i.test(child.content)) {
            insideNoTranslate += 1
          } else if (insideNoTranslate > 0 && /<\/span>/i.test(child.content)) {
            insideNoTranslate -= 1
          }
          nextChildren.push(child)
          continue
        }

        if (child.type !== 'text' || insideNoTranslate > 0 || !child.content) {
          nextChildren.push(child)
          continue
        }

        PROTECTED_TERMS_RE.lastIndex = 0
        if (!PROTECTED_TERMS_RE.test(child.content)) {
          nextChildren.push(child)
          continue
        }

        PROTECTED_TERMS_RE.lastIndex = 0
        let lastIndex = 0
        let match

        while ((match = PROTECTED_TERMS_RE.exec(child.content)) !== null) {
          if (match.index > lastIndex) {
            const before = new state.Token('text', '', 0)
            before.content = child.content.slice(lastIndex, match.index)
            nextChildren.push(before)
          }

          const open = new state.Token('html_inline', '', 0)
          open.content = '<span translate="no" class="notranslate">'
          nextChildren.push(open)

          const term = new state.Token('text', '', 0)
          term.content = match[0]
          nextChildren.push(term)

          const close = new state.Token('html_inline', '', 0)
          close.content = '</span>'
          nextChildren.push(close)

          lastIndex = match.index + match[0].length
        }

        if (lastIndex < child.content.length) {
          const after = new state.Token('text', '', 0)
          after.content = child.content.slice(lastIndex)
          nextChildren.push(after)
        }
      }

      token.children = nextChildren
    }
  })
}

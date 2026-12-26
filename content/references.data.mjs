import path from 'path'
import { fileURLToPath } from 'url'
import { buildReferenceIndex } from './.vitepress/refIndex.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default {
  watch: [
    './key-takeaways.md',
    './glossary.md',
    './01-our-common-ground/**/*.md',
    './02-todays-economic-system/**/*.md',
    './03-bumponomics/**/*.md',
    './04-possible-directions-and-transition/**/*.md',
    './05-seeing-it-in-motion/**/*.md'
  ],
  load() {
    const { chapters, glossary } = buildReferenceIndex(__dirname)
    return { chapters, glossary }
  }
}

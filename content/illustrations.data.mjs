import fs from 'node:fs'
import path from 'node:path'

// Exact reading order of the 6-Part Edition so plates appear in book sequence
const PART_GROUPS = [
  {
    id: 'part-1',
    label: 'Part I',
    name: 'Part I — Common Ground',
    files: [
      '01-our-common-ground/00-part-1-summary',
      '01-our-common-ground/01-personal-and-household-problems',
      '01-our-common-ground/02-organisational-and-business-problems',
      '01-our-common-ground/03-societal-and-planetary-problems'
    ]
  },
  {
    id: 'part-2',
    label: 'Part II',
    name: 'Part II — Economic Systems',
    files: [
      '02-todays-economic-system/00-part-2-summary',
      '02-todays-economic-system/01-the-dominant-economic-system',
      '02-todays-economic-system/02-parts-of-the-economic-system',
      '02-todays-economic-system/03-system-boundaries-and-operating-environment',
      '02-todays-economic-system/04-actors-perspectives-and-incentives',
      '02-todays-economic-system/223-organisations',
      '02-todays-economic-system/05-products-services-and-solution-buffers',
      '02-todays-economic-system/06-systems-of-systems',
      '02-todays-economic-system/226-networks',
      '02-todays-economic-system/07-growth-engine-and-evolutionary-limits',
      '02-todays-economic-system/08-emergent-effects',
      '02-todays-economic-system/23-lessons-from-economics-and-history',
      '02-todays-economic-system/09-what-economics-has-already-tried',
      '02-todays-economic-system/10-major-economic-revolutions',
      '02-todays-economic-system/11-economic-transformation-lessons-from-history'
    ]
  },
  {
    id: 'part-3',
    label: 'Part III',
    name: 'Part III — Choosing a Strategy',
    files: [
      '02-todays-economic-system/30-part-3-summary',
      '02-todays-economic-system/31-what-strategy-actually-is',
      '02-todays-economic-system/31b-taking-stock',
      '02-todays-economic-system/321-who-situational',
      '02-todays-economic-system/229-studying-the-human',
      '02-todays-economic-system/230-human-conflict',
      '02-todays-economic-system/322-why-situational',
      '02-todays-economic-system/323-where-situational',
      '02-todays-economic-system/324-when-situational',
      '02-todays-economic-system/325-what-situational',
      '02-todays-economic-system/326-how-situational',
      '02-todays-economic-system/225-systems-thinking',
      '02-todays-economic-system/227-networks-thinking',
      '02-todays-economic-system/228-cybernetics',
      '02-todays-economic-system/330-strategic-synthesis',
      '02-todays-economic-system/331-who-synthesis',
      '02-todays-economic-system/332-why-synthesis',
      '02-todays-economic-system/32-many-directions-common-means',
      '02-todays-economic-system/31c-navigating-uncertainty-and-real-costs',
      '02-todays-economic-system/24-problem-solving-problem-solving',
      '02-todays-economic-system/12-an-idealised-economic-system'
    ]
  },
  {
    id: 'part-4',
    label: 'Part IV',
    name: 'Part IV — BUMPONOMICS®',
    files: [
      '03-bumponomics/00-part-3-summary',
      '03-bumponomics/06-compasses',
      '03-bumponomics/01-conditions-for-progress',
      '03-bumponomics/01b-progress-over-growth',
      '03-bumponomics/32-places',
      '03-bumponomics/02-spaces-situations-and-parts',
      '03-bumponomics/03-holons-and-nested-scales',
      '03-bumponomics/04-the-technosphere',
      '03-bumponomics/33-participants',
      '03-bumponomics/331-states-of-beings',
      '03-bumponomics/332-energy-and-bandwidth',
      '03-bumponomics/05-perspectives-and-debase',
      '03-bumponomics/09-polycentric-governance',
      '03-bumponomics/336-game-theory',
      '03-bumponomics/34-problems',
      '03-bumponomics/10-what-a-problem-actually-is',
      '03-bumponomics/12-the-4ds',
      '03-bumponomics/13-proof-of-problem',
      '03-bumponomics/344-forming-problems',
      '03-bumponomics/345-problem-complexity',
      '03-bumponomics/346-problem-dynamics',
      '03-bumponomics/35-putting-them-in-motion',
      '03-bumponomics/16-the-sparring-engine',
      '03-bumponomics/17-trade-offs',
      '03-bumponomics/36-visualising-problems',
      '03-bumponomics/11-visualising-problems',
      '03-bumponomics/14-bumpscapes',
      '03-bumponomics/15-bumpstrata',
      '03-bumponomics/337-large-living-networks',
      '03-bumponomics/38-bridging-ai-and-large-living-networks',
      '03-bumponomics/37-decision-making'
    ]
  },
  {
    id: 'part-5',
    label: 'Part V',
    name: 'Part V — Theory Into Practice',
    files: [
      '04-possible-directions-and-transition/00-part-4-summary',
      '04-possible-directions-and-transition/01-possible-directions',
      '04-possible-directions-and-transition/412-scenario-planning',
      '04-possible-directions-and-transition/413-generalised-policy-principles',
      '04-possible-directions-and-transition/414-integrating-with-existing-economic-systems',
      '04-possible-directions-and-transition/415-strategic-trade-offs',
      '04-possible-directions-and-transition/42-the-authors-compass',
      '04-possible-directions-and-transition/02-give-over-gdp-and-progress-traps',
      '04-possible-directions-and-transition/03-human-sovereignty-in-an-ai-economy',
      '04-possible-directions-and-transition/04-the-balance-sheet-and-future-horizons',
      '04-possible-directions-and-transition/05-societal-implications-pestel'
    ]
  },
  {
    id: 'part-6',
    label: 'Part VI',
    name: 'Part VI — Applications',
    files: [
      '05-seeing-it-in-motion/00-part-5-summary',
      '05-seeing-it-in-motion/01-a-worked-example-end-to-end',
      '05-seeing-it-in-motion/02-adoption-across-scales',
      '05-seeing-it-in-motion/use-cases/01-personal-life',
      '05-seeing-it-in-motion/use-cases/02-family',
      '05-seeing-it-in-motion/use-cases/03-career-progression',
      '05-seeing-it-in-motion/use-cases/04-teams',
      '05-seeing-it-in-motion/use-cases/05-small-business',
      '05-seeing-it-in-motion/use-cases/06-corporations',
      '05-seeing-it-in-motion/use-cases/07-industries-and-sectors',
      '05-seeing-it-in-motion/07-planning-and-project-management',
      '05-seeing-it-in-motion/use-cases/08-local-government',
      '05-seeing-it-in-motion/use-cases/09-national-governments',
      '05-seeing-it-in-motion/use-cases/10-international-relations',
      '05-seeing-it-in-motion/05-transforming-a-health-system',
      '05-seeing-it-in-motion/04-a-shared-language-across-domains',
      '05-seeing-it-in-motion/06-tool-agnostic-multimethodology'
    ]
  }
]

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

export default {
  watch: ['./**/*.md'],
  load() {
    const contentRoot = path.resolve(process.cwd(), 'content')
    const items = []
    let plateNumber = 0

    for (const part of PART_GROUPS) {
      for (const rel of part.files) {
        const fullPath = path.join(contentRoot, `${rel}.md`)
        if (!fs.existsSync(fullPath)) continue
        const raw = fs.readFileSync(fullPath, 'utf8')
        const titleMatch = raw.match(/^title:\s*(?:"([^"\r\n]+)"|'([^'\r\n]+)'|([^\r\n]+))$/m)
        const chapterTitle = titleMatch
          ? (titleMatch[1] || titleMatch[2] || titleMatch[3]).trim()
          : rel

        const figRe = /<figure\b[^>]*>[\s\S]*?<img\b[^>]*\bsrc="(\/images\/[^"]+)"[^>]*>[\s\S]*?<figcaption>([\s\S]*?)<\/figcaption>[\s\S]*?<\/figure>/g
        let m
        while ((m = figRe.exec(raw)) !== null) {
          plateNumber++
          const src = m[1]
          const altMatch = m[0].match(/\balt="([^"]*)"/)
          const alt = altMatch ? decodeEntities(altMatch[1]) : chapterTitle
          const captionHtml = m[2].trim()
          const captionText = decodeEntities(captionHtml.replace(/<[^>]+>/g, '')).trim()
          const leadMatch = captionHtml.match(/^<strong>([^<]+)<\/strong>/)
          const plateTitle = leadMatch
            ? decodeEntities(leadMatch[1]).replace(/[:.\s]+$/, '')
            : chapterTitle

          items.push({
            number: plateNumber,
            partId: part.id,
            partLabel: part.label,
            partName: part.name,
            chapterTitle,
            chapterLink: `/${rel}`,
            src,
            filename: path.basename(src),
            alt,
            plateTitle,
            captionText
          })
        }
      }
    }

    return {
      total: items.length,
      parts: PART_GROUPS.map((p) => ({
        id: p.id,
        label: p.label,
        name: p.name,
        count: items.filter((i) => i.partId === p.id).length
      })).filter((p) => p.count > 0),
      items
    }
  }
}

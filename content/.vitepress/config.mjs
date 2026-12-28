import { defineConfig } from 'vitepress'
import { withPwa } from '@vite-pwa/vitepress'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import { bumpsRefAutoLinker } from './refAutoLinker.mjs'
import { bumpsNoTranslate } from './plugins/bumpsNoTranslate.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Helper to read a markdown file's frontmatter title (or H1) cleanly
function docItem(contentRoot, relPath) {
  const fullPath = path.join(contentRoot, `${relPath}.md`)
  const raw = fs.readFileSync(fullPath, 'utf8')
  const titleMatch = raw.match(/^title:\s*(?:"([^"\r\n]+)"|'([^'\r\n]+)'|([^\r\n]+))$/m)
  const h1Match = raw.match(/^#\s+(.*)$/m)
  const title = titleMatch
    ? (titleMatch[1] || titleMatch[2] || titleMatch[3]).trim()
    : (h1Match ? h1Match[1].trim() : path.basename(relPath))
  return { text: title, link: `/${relPath}` }
}

// Explicit hierarchical book tree — keeps URLs stable while rendering collapsible branches
function buildBookSidebar(contentRoot) {
  const d = (relPath) => docItem(contentRoot, relPath)
  return [
    {
      text: 'Part I — Common Ground',
      link: '/01-our-common-ground/00-part-1-summary',
      collapsed: false,
      items: [
        d('01-our-common-ground/01-personal-and-household-problems'),
        d('01-our-common-ground/02-organisational-and-business-problems'),
        d('01-our-common-ground/03-societal-and-planetary-problems')
      ]
    },
    {
      text: 'Part II — Economic Systems',
      link: '/02-todays-economic-system/00-part-2-summary',
      collapsed: false,
      items: [
        d('02-todays-economic-system/01-the-dominant-economic-system'),
        {
          text: '2.2 Parts of the Economic System',
          link: '/02-todays-economic-system/02-parts-of-the-economic-system',
          collapsed: false,
          items: [
            d('02-todays-economic-system/03-system-boundaries-and-operating-environment'),
            d('02-todays-economic-system/04-actors-perspectives-and-incentives'),
            d('02-todays-economic-system/223-organisations'),
            d('02-todays-economic-system/05-products-services-and-solution-buffers'),
            d('02-todays-economic-system/06-systems-of-systems'),
            d('02-todays-economic-system/226-networks'),
            d('02-todays-economic-system/07-growth-engine-and-evolutionary-limits'),
            d('02-todays-economic-system/08-emergent-effects')
          ]
        },
        {
          text: '2.3 Lessons from Economics and History',
          link: '/02-todays-economic-system/23-lessons-from-economics-and-history',
          collapsed: false,
          items: [
            d('02-todays-economic-system/09-what-economics-has-already-tried'),
            d('02-todays-economic-system/10-major-economic-revolutions'),
            d('02-todays-economic-system/11-economic-transformation-lessons-from-history')
          ]
        }
      ]
    },
    {
      text: 'Part III — Choosing a Strategy',
      link: '/02-todays-economic-system/30-part-3-summary',
      collapsed: false,
      items: [
        d('02-todays-economic-system/31-what-strategy-actually-is'),
        {
          text: '3.2 Situational Analysis',
          link: '/02-todays-economic-system/31b-taking-stock',
          collapsed: false,
          items: [
            d('02-todays-economic-system/322-why-situational'),
            {
              text: '3.2.2 Who — Living Participants',
              link: '/02-todays-economic-system/321-who-situational',
              collapsed: false,
              items: [
                d('02-todays-economic-system/229-studying-the-human'),
                d('02-todays-economic-system/230-human-conflict')
              ]
            },
            d('02-todays-economic-system/323-where-situational'),
            d('02-todays-economic-system/324-when-situational'),
            d('02-todays-economic-system/325-what-situational'),
            d('02-todays-economic-system/326-how-situational')
          ]
        },
        {
          text: '3.3 Strategic Synthesis',
          link: '/02-todays-economic-system/330-strategic-synthesis',
          collapsed: false,
          items: [
            d('02-todays-economic-system/332-why-synthesis'),
            d('02-todays-economic-system/331-who-synthesis'),
            d('02-todays-economic-system/32-many-directions-common-means'),
            d('02-todays-economic-system/31c-navigating-uncertainty-and-real-costs'),
            d('02-todays-economic-system/12-an-idealised-economic-system'),
            {
              text: '3.3.6 How — Problem-Solving Problem Solving',
              link: '/02-todays-economic-system/24-problem-solving-problem-solving',
              collapsed: false,
              items: [
                d('02-todays-economic-system/225-systems-thinking'),
                d('02-todays-economic-system/227-networks-thinking'),
                d('02-todays-economic-system/228-cybernetics')
              ]
            }
          ]
        }
      ]
    },
    {
      text: 'Part IV — BUMPONOMICS®',
      link: '/03-bumponomics/00-part-3-summary',
      collapsed: false,
      items: [
        {
          text: '4.1 Setting Course',
          collapsed: false,
          items: [
            d('03-bumponomics/06-compasses'),
            d('03-bumponomics/01-conditions-for-progress'),
            d('03-bumponomics/01b-progress-over-growth')
          ]
        },
        {
          text: '4.2 Places',
          link: '/03-bumponomics/32-places',
          collapsed: false,
          items: [
            d('03-bumponomics/02-spaces-situations-and-parts'),
            d('03-bumponomics/03-holons-and-nested-scales'),
            d('03-bumponomics/04-the-technosphere')
          ]
        },
        {
          text: '4.3 Participants',
          link: '/03-bumponomics/33-participants',
          collapsed: false,
          items: [
            d('03-bumponomics/331-states-of-beings'),
            d('03-bumponomics/332-energy-and-bandwidth'),
            d('03-bumponomics/05-perspectives-and-debase'),
            d('03-bumponomics/09-polycentric-governance'),
            d('03-bumponomics/336-game-theory')
          ]
        },
        {
          text: '4.4 Problems',
          link: '/03-bumponomics/34-problems',
          collapsed: false,
          items: [
            d('03-bumponomics/10-what-a-problem-actually-is'),
            d('03-bumponomics/12-the-4ds'),
            d('03-bumponomics/13-proof-of-problem'),
            d('03-bumponomics/344-forming-problems'),
            d('03-bumponomics/345-problem-complexity'),
            d('03-bumponomics/346-problem-dynamics')
          ]
        },
        {
          text: '4.5 Putting Them in Motion',
          link: '/03-bumponomics/35-putting-them-in-motion',
          collapsed: false,
          items: [
            d('03-bumponomics/16-the-sparring-engine'),
            d('03-bumponomics/17-trade-offs')
          ]
        },
        {
          text: '4.6 Visualising Problems',
          link: '/03-bumponomics/36-visualising-problems',
          collapsed: false,
          items: [
            d('03-bumponomics/11-visualising-problems'),
            d('03-bumponomics/14-bumpscapes'),
            d('03-bumponomics/15-bumpstrata'),
            d('03-bumponomics/15b-bumpswarms')
          ]
        },
        {
          text: '4.7 Living and Artificial Intelligence',
          collapsed: false,
          items: [
            d('03-bumponomics/337-large-living-networks'),
            d('03-bumponomics/38-bridging-ai-and-large-living-networks')
          ]
        },
        d('03-bumponomics/37-decision-making'),
        {
          text: '4.9 Integration and Compatibility',
          collapsed: false,
          items: [
            d('05-seeing-it-in-motion/02-adoption-across-scales'),
            d('05-seeing-it-in-motion/04-a-shared-language-across-domains'),
            d('05-seeing-it-in-motion/06-tool-agnostic-multimethodology'),
            d('04-possible-directions-and-transition/413-generalised-policy-principles'),
            d('04-possible-directions-and-transition/414-integrating-with-existing-economic-systems')
          ]
        }
      ]
    },
    {
      text: 'Part V — Practical Applications',
      link: '/05-seeing-it-in-motion/00-part-5-summary',
      collapsed: false,
      items: [
        d('05-seeing-it-in-motion/use-cases/01-personal-life'),
        d('05-seeing-it-in-motion/use-cases/02-family'),
        d('05-seeing-it-in-motion/use-cases/03-career-progression'),
        d('05-seeing-it-in-motion/use-cases/04-teams'),
        d('05-seeing-it-in-motion/use-cases/05-small-business'),
        d('05-seeing-it-in-motion/use-cases/06-corporations'),
        d('05-seeing-it-in-motion/use-cases/07-industries-and-sectors'),
        d('05-seeing-it-in-motion/use-cases/08-local-government'),
        d('05-seeing-it-in-motion/use-cases/09-national-governments'),
        d('05-seeing-it-in-motion/use-cases/10-international-relations'),
        d('05-seeing-it-in-motion/use-cases/11-directing-ai-agents')
      ]
    },
    {
      text: 'Conclusion — Game Over?',
      link: '/conclusion',
      collapsed: false,
      items: [
        d('04-possible-directions-and-transition/42-the-authors-compass'),
        d('04-possible-directions-and-transition/02-give-over-gdp-and-progress-traps'),
        d('04-possible-directions-and-transition/03-human-sovereignty-in-an-ai-economy'),
        d('04-possible-directions-and-transition/04-the-balance-sheet-and-future-horizons'),
        d('04-possible-directions-and-transition/05-societal-implications-pestel')
      ]
    },
    {
      text: 'Next Steps',
      link: '/next-steps/index',
      collapsed: false,
      items: [
        d('next-steps/03-in-real-life'),
        d('next-steps/02-bumpskills'),
        d('next-steps/01-bumps-app')
      ]
    },
    {
      text: 'Appendix',
      collapsed: false,
      items: [
        d('next-steps/04-falsification'),
        d('next-steps/05-future-research'),
        d('next-steps/06-flagship-projects'),
        {
          text: 'Appendix D — Worked Examples',
          collapsed: false,
          items: [
            d('05-seeing-it-in-motion/01-a-worked-example-end-to-end'),
            d('05-seeing-it-in-motion/07-planning-and-project-management'),
            d('05-seeing-it-in-motion/05-transforming-a-health-system')
          ]
        }
      ]
    }
  ]
}

const BUILD_UPDATED = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric'
}).format(new Date())

export default withPwa(defineConfig({
  lang: 'en-GB',
  cleanUrls: true,
  title: "BUMPONOMICS®",
  description: "A practical guide to evolving your own progress engine — for yourself, your business, or your nation. When you hit bumps, think BUMPONOMICS.",
  lastUpdated: true,
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..900;1,8..60,400..600&display=swap' }],
    ['script', { defer: '', src: 'https://cloud.umami.is/script.js', 'data-website-id': 'e245762c-b0e6-49c0-990b-382a03b5974f', 'data-domains': 'www.bumponomics.com,bumponomics.com' }],
    ['link', { rel: 'icon', href: '/bumps-logo.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'alternate icon', href: '/pwa-192x192.png', type: 'image/png' }],
    ['link', { rel: 'apple-touch-icon', href: '/pwa-192x192.png' }],
    ['meta', { name: 'theme-color', content: '#3451b2' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: 'https://www.bumponomics.com/' }],
    ['meta', { property: 'og:site_name', content: 'BUMPONOMICS®' }],
    ['meta', { property: 'og:title', content: 'BUMPONOMICS® — An Economy That Works for Life' }],
    ['meta', { property: 'og:description', content: 'A practical guide to evolving your own progress engine — for yourself, your business, or your nation. When you hit bumps, think BUMPONOMICS.' }],
    ['meta', { property: 'og:image', content: 'https://www.bumponomics.com/images/homepage-bumpscape.jpg' }],
    ['meta', { property: 'og:image:alt', content: 'BUMPONOMICS® — The Horizon of Possibility: a Living BUMPSCAPE™ connecting everyday personal and business problems to planetary tipping points' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://www.bumponomics.com/images/homepage-bumpscape.jpg' }],
    ['meta', { name: 'twitter:title', content: 'BUMPONOMICS® — An Economy That Works for Life' }],
    ['meta', { name: 'twitter:description', content: 'A practical guide to evolving your own progress engine — for yourself, your business, or your nation. When you hit bumps, think BUMPONOMICS.' }]
  ],
  markdown: {
    math: true,
    config: (md) => {
      const defaultFence = md.renderer.rules.fence
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        if (token.info.trim() === 'mermaid') {
          const encoded = encodeURIComponent(token.content.trim())
          return `<MermaidDiagram code="${encoded}" />`
        }
        return defaultFence ? defaultFence(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
      }
      bumpsRefAutoLinker(md, path.resolve(__dirname, '../'))
      bumpsNoTranslate(md)
    }
  },
  themeConfig: {
    bookMeta: {
      edition: 'Living Edition',
      updated: BUILD_UPDATED
    },
    sidebarMenuLabel: 'Chapters',
    logo: '/bumps-logo.svg',
    outline: 'deep',
    search: {
      provider: 'local'
    },
    lastUpdated: {
      text: 'Last Updated',
      formatOptions: {
        dateStyle: 'long',
        timeStyle: 'short'
      }
    },
    docFooter: {
      prev: 'Previous Concept',
      next: 'Next Concept'
    },
    footer: {
      message: '<span class="bumps-footer-links"><a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer" title="Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International License" class="bumps-cc-badge" translate="no">CC BY-NC-ND 4.0</a><a href="/about">About</a><a href="https://www.bumpconductor.com" target="_blank" rel="noopener noreferrer" translate="no" class="notranslate">Bumpconductor B.V.</a><a href="https://www.bumps.app" target="_blank" rel="noopener noreferrer"><span translate="no" class="notranslate">BUMPS®</span> Platform</a><a href="/connect">Contact</a><a href="https://www.bumps.app/terms" target="_blank" rel="noopener noreferrer">Terms</a><a href="https://www.bumps.app/privacy" target="_blank" rel="noopener noreferrer">Privacy</a></span>',
      copyright: '© 2026 <span translate="no" class="notranslate">Bumpconductor B.V.</span> All rights reserved. <span translate="no" class="notranslate">BUMPS®</span> is a registered trade mark of <span translate="no" class="notranslate">Bumpconductor B.V.</span> in the EU, UK, and Benelux. <span translate="no" class="notranslate">BUMPONOMICS®</span> is a registered trade mark of <span translate="no" class="notranslate">Bumpconductor B.V.</span> in the EU and UK. <span translate="no" class="notranslate">BUMPS</span> Big Unsolved Meaningful Problems worth Solving™, Big UnTransformed Meaningful Problematic Situations™, <span translate="no" class="notranslate">BUMPSKILLS™</span>, <span translate="no" class="notranslate">BUMPSCAPES™</span>, and <span translate="no" class="notranslate">Bumpstrata™</span> are trade marks of <span translate="no" class="notranslate">Bumpconductor B.V.</span> Created by <span translate="no" class="notranslate">Ken Carroll</span>.'
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Introduction', link: '/introduction' },
      { text: 'Part I: Common Ground', link: '/01-our-common-ground/00-part-1-summary' },
      { text: 'Part II: Economic Systems', link: '/02-todays-economic-system/00-part-2-summary' },
      { text: 'Part III: Choosing a Strategy', link: '/02-todays-economic-system/30-part-3-summary' },
      { text: 'Part IV: BUMPONOMICS®', link: '/03-bumponomics/00-part-3-summary' },
      { text: 'Part V: Practical Applications', link: '/05-seeing-it-in-motion/00-part-5-summary' },
      { text: 'Conclusion', link: '/conclusion' },
      { text: 'Playbook (1 Page)', link: '/playbook' },
      { text: 'Key Points', link: '/key-takeaways' },
      { text: 'Table of Contents', link: '/contents' },
      { text: 'About', link: '/about' },
      { text: 'Contact', link: '/connect' }
    ],
    sidebar: buildBookSidebar(path.resolve(__dirname, '../'))
  },
  pwa: {
    outDir: '.vitepress/dist',
    registerType: 'autoUpdate',
    includeAssets: ['bumps-logo.svg', 'pwa-192x192.png', 'pwa-512x512.png', 'pwa-maskable-512x512.png'],
    manifest: {
      name: 'BUMPONOMICS®',
      short_name: 'Bumponomics',
      description: 'A practical guide to evolving your own progress engine — for yourself, your business, or your nation. When you hit bumps, think BUMPONOMICS.',
      theme_color: '#3451b2',
      background_color: '#ffffff',
      display: 'standalone',
      orientation: 'portrait',
      start_url: '/',
      scope: '/',
      icons: [
        {
          src: '/pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        },
        {
          src: '/pwa-maskable-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable'
        },
        {
          src: '/bumps-logo.svg',
          sizes: 'any',
          type: 'image/svg+xml'
        }
      ]
    },
    workbox: {
      globPatterns: ['**/*.{css,js,svg,png,ico,txt,woff2}'],
      navigateFallback: null,
      skipWaiting: true,
      clientsClaim: true,
      cleanupOutdatedCaches: true
    }
  }
}))

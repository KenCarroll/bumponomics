import { defineConfig } from 'vitepress'
import { withPwa } from '@vite-pwa/vitepress'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Recursive function to build the sidebar reading from the file system
function getSidebar(dir, basePath = '') {
  const items = []
  const files = fs.readdirSync(dir)
  
  // Custom sort to handle numbering (e.g. 01 before 02)
  files.sort((a, b) => a.localeCompare(b, undefined, {numeric: true}))

  for (const file of files) {
    // Skip static assets and raw manifests to ensure a clean structural menu
    const skipList = [
      'index.md', 'contents.md', 'public', 'images', 'connect.md', 'about.md', 'changelog.md', 'introduction.md', 'conclusion.md', 'foundations.md', 'key-takeaways.md', 'scenarios.md', 'principles.md', 'for-individuals.md', 'for-business-leaders.md', 'for-policymakers.md'
    ];
    if (file.startsWith('.') || skipList.includes(file)) continue;
    
    const fullPath = path.join(dir, file)
    const stat = fs.statSync(fullPath)
    
    // Crucial: Skip the 00-*-summary.md files here so they don't appear as duplicate children!
    if (!stat.isDirectory() && file.startsWith('00-') && file.endsWith('-summary.md')) continue;

    if (stat.isDirectory()) {
      let text = file.replace(/-/g, ' ').toUpperCase();
      const dirMatch = file.match(/^(\d+)-(.+)$/);
      if (dirMatch) {
         text = `${dirMatch[1]}: ${dirMatch[2].replace(/-/g, ' ').toUpperCase()}`;
      }

      // Automatically search for a '00-xx-summary' file. If found, pull the parent folder title directly from its H1 heading!
      const dirFiles = fs.readdirSync(fullPath);
      const summaryFile = dirFiles.find(f => f.startsWith('00-') && f.endsWith('.md'));
      let linkUrl = undefined;
      
      if (summaryFile) {
         const summaryContent = fs.readFileSync(path.join(fullPath, summaryFile), 'utf8');
         const h1Match = summaryContent.match(/^#\s+(.*)$/m);
         if (h1Match) text = h1Match[1].trim();
         linkUrl = `${basePath}/${file}/${summaryFile.replace('.md', '')}`;
      }

      const children = getSidebar(fullPath, `${basePath}/${file}`)

      items.push({
        text: text,
        link: linkUrl,
        collapsed: false,
        items: children
      })
    } else if (file.endsWith('.md')) {
      const content = fs.readFileSync(fullPath, 'utf8')
      let title = file.replace('.md', '')
      let isStub = false
      
      const titleMatch = content.match(/^title:\s*(?:"([^"\r\n]+)"|'([^'\r\n]+)'|([^\r\n]+))$/m)
      const h1Match = content.match(/^#\s+(.*)$/m)
      if (titleMatch) {
         title = (titleMatch[1] || titleMatch[2] || titleMatch[3]).trim()
      } else if (h1Match) {
         title = h1Match[1].trim()
      }
        
      const statusMatch = content.match(/status:\s*([^\n]+)/)
      if (statusMatch && statusMatch[1].trim() === 'stub') {
        isStub = true
      }

      items.push({
        text: title + (isStub ? ' 🚧' : ''),
        link: `${basePath}/${file.replace('.md', '')}`
      })
    }
  }
  return items
}

const BUILD_UPDATED = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric'
}).format(new Date())

export default withPwa(defineConfig({
  lang: 'en-GB',
  title: "BUMPONOMICS®",
  description: "An Economy That Works for Life — A New Direction for Economics",
  lastUpdated: true,
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..600&display=swap' }],
    ['script', { defer: '', src: 'https://cloud.umami.is/script.js', 'data-website-id': 'e245762c-b0e6-49c0-990b-382a03b5974f', 'data-domains': 'www.bumponomics.com,bumponomics.com' }],
    ['link', { rel: 'icon', href: '/bumps-logo.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: '/pwa-192x192.png' }],
    ['meta', { name: 'theme-color', content: '#3451b2' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'BUMPONOMICS®' }],
    ['meta', { property: 'og:title', content: 'BUMPONOMICS® — An Economy That Works for Life' }],
    ['meta', { property: 'og:description', content: 'A new direction for economics and a pragmatic playbook for real change — turning today\'s real-world problems into viable progress.' }],
    ['meta', { property: 'og:image', content: 'https://www.bumponomics.com/images/homepage-bumpscape.jpg' }],
    ['meta', { property: 'og:image:alt', content: 'BUMPONOMICS® — The Horizon of Possibility: a Living BUMPSCAPE connecting everyday personal and business problems to planetary tipping points' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://www.bumponomics.com/images/homepage-bumpscape.jpg' }],
    ['meta', { name: 'twitter:title', content: 'BUMPONOMICS® — An Economy That Works for Life' }],
    ['meta', { name: 'twitter:description', content: 'A new direction for economics and a pragmatic playbook for real change — turning today\'s real-world problems into viable progress.' }]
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
      message: '<a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer" title="Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International License" style="display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border:1px solid var(--vp-c-divider);border-radius:4px;font-size:11px;font-weight:700;letter-spacing:0.03em;text-decoration:none;vertical-align:middle;margin-right:4px;">CC BY-NC-ND 4.0</a> · <a href="/for-individuals">Micro</a> · <a href="/for-business-leaders">Meso</a> · <a href="/for-policymakers">Macro</a> · <a href="/principles">Principles</a> · <a href="/key-takeaways">Key Takeaways</a> · <a href="/scenarios">Scenarios</a> · <a href="/foundations">Foundations</a> · <a href="/about">About</a> · <a href="/changelog">Change Log</a> · <a href="https://www.bumpconductor.com" target="_blank" rel="noopener noreferrer">Bumpconductor B.V.</a> · <a href="https://www.bumps.app" target="_blank" rel="noopener noreferrer">BUMPS® Platform</a> · <a href="/connect">Contact</a> · <a href="https://www.bumps.app/terms" target="_blank" rel="noopener noreferrer">Terms</a> · <a href="https://www.bumps.app/privacy" target="_blank" rel="noopener noreferrer">Privacy</a>',
      copyright: '© 2026 Bumpconductor B.V. All rights reserved. BUMPS® is a registered trade mark of Bumpconductor B.V. in the EU, UK, and Benelux. BUMPONOMICS® is a registered trade mark of Bumpconductor B.V. in the EU and UK. BUMPS Big Unsolved Meaningful Problems worth Solving™, Big UnTransformed Meaningful Problematic Situations™, BUMPSKILLS™, BUMPSCAPES™, and Bumpstrata™ are trade marks of Bumpconductor B.V. Created by Ken Carroll.'
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Introduction', link: '/introduction' },
      { text: 'Part I: The Situation', link: '/01-the-economic-situation/00-part-1-summary' },
      { text: 'Part II: Problems', link: '/02-problems-engine-of-value/00-part-2-summary' },
      { text: 'Part III: Transforming Theory', link: '/03-transforming-economic-theory/00-part-3-summary' },
      { text: 'Part IV: Operating System', link: '/04-operating-system-of-bumponomics/00-part-4-summary' },
      { text: 'Part V: Measuring Progress', link: '/05-measuring-progress/00-part-5-summary' },
      { text: 'Part VI: Playbook', link: '/06-the-pragmatic-playbook/00-part-6-summary' },
      { text: 'Conclusion', link: '/conclusion' },
      { text: 'Key Takeaways', link: '/key-takeaways' },
      { text: 'Table of Contents', link: '/contents' },
      { text: 'About', link: '/about' },
      { text: 'Contact', link: '/connect' }
    ],
    sidebar: getSidebar(path.resolve(__dirname, '../'))
  },
  pwa: {
    outDir: '.vitepress/dist',
    registerType: 'autoUpdate',
    includeAssets: ['bumps-logo.svg', 'pwa-192x192.png', 'pwa-512x512.png', 'pwa-maskable-512x512.png'],
    manifest: {
      name: 'BUMPONOMICS®',
      short_name: 'Bumponomics',
      description: 'An Economy That Works for Life — A New Direction for Economics',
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
      globPatterns: ['**/*.{css,js,html,svg,png,ico,txt,woff2}'],
      navigateFallback: null,
      skipWaiting: true,
      clientsClaim: true,
      cleanupOutdatedCaches: true
    }
  }
}))

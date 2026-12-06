import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

function getSidebar(dir, basePath = '') {
  const items = []
  if (!fs.existsSync(dir)) return items;
  const files = fs.readdirSync(dir)
  files.sort((a, b) => a.localeCompare(b, undefined, {numeric: true}))

  for (const file of files) {
    const skipList = ['index.md', 'contents.md', 'public', 'images', 'connect.md'];
    if (file.startsWith('.') || skipList.includes(file)) continue;
    
    const fullPath = path.join(dir, file)
    const stat = fs.statSync(fullPath)
    
    if (!stat.isDirectory() && file.startsWith('00-')) continue;

    if (stat.isDirectory()) {
      let text = file.replace(/-/g, ' ').toUpperCase();
      const dirMatch = file.match(/^(\d+)-(.+)$/);
      if (dirMatch) text = `${dirMatch[1]}: ${dirMatch[2].replace(/-/g, ' ').toUpperCase()}`;
      
      const dirFiles = fs.readdirSync(fullPath);
      const summaryFile = dirFiles.find(f => f.startsWith('00-') && f.endsWith('.md'));
      if (summaryFile) {
        const summaryContent = fs.readFileSync(path.join(fullPath, summaryFile), 'utf8');
        const h1Match = summaryContent.match(/^#\s+(.*)$/m);
        if (h1Match) text = h1Match[1].trim();
      }

      const children = getSidebar(fullPath, `${basePath}/${file}`)
      items.push({ text: text, isDir: true, items: children })
    } else if (file.endsWith('.md')) {
      const content = fs.readFileSync(fullPath, 'utf8')
      let title = file.replace('.md', '')
      const h1Match = content.match(/^#\s+(.*)$/m)
      if (h1Match) title = h1Match[1].trim()
      
      items.push({ text: title, link: `${basePath}/${file.replace('.md', '')}` })
    }
  }
  return items
}

function renderMarkdownList(items, depth = 0) {
  let md = '';
  const indent = '  '.repeat(depth)
  for (const item of items) {
    if (item.isDir) {
      if (depth === 0) {
        md += `\n## ${item.text}\n`
      } else {
        md += `${indent}- **${item.text}**\n`
      }
      md += renderMarkdownList(item.items, depth + 1)
    } else {
      md += `${indent}- [${item.text}](${item.link.substring(1)}.md)\n`
    }
  }
  return md
}

const rootDir = path.resolve(__dirname, 'content')
const sidebar = getSidebar(rootDir)
const markdown = `# Table of Contents\n\nThis page dynamically matches the book's core architecture.\n` + renderMarkdownList(sidebar)

fs.writeFileSync(path.join(rootDir, 'contents.md'), markdown)
console.log("Updated contents.md!")

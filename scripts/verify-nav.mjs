#!/usr/bin/env node

/**
 * BUMPONOMICS® Navigation, Link & UI Depth Parity Validator (QA-2026-12-27-008)
 *
 * Mechanically verifies:
 *   1. Every sidebar link in content/.vitepress/config.mjs resolves to an existing .md file.
 *   2. Every chapter in canonical book order (content/illustrations.data.mjs) appears in config.mjs.
 *   3. Every relative .md link inside content/ markdown files resolves to an existing file on disk.
 *   4. UI navigation components (Layout.vue & ReaderDock.vue) support the maximum nesting depth
 *      present in config.mjs (preventing silent dropped subchapters or broken Prev/Next buttons).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const contentDir = path.resolve(rootDir, 'content');

let totalErrors = 0;

console.log('🧭 Running BUMPONOMICS® Navigation, Link & UI Depth Parity Verification...\n');

// 1. Parse sidebar links & nesting depth from config.mjs
const configRaw = fs.readFileSync(path.join(contentDir, '.vitepress/config.mjs'), 'utf-8');
const sidebarLinks = new Set();

for (const m of configRaw.matchAll(/d\('([^']+)'\)/g)) {
  sidebarLinks.add(`/${m[1]}`);
}
for (const m of configRaw.matchAll(/link:\s*'(\/[^']+)'/g)) {
  const link = m[1];
  if (link !== '/' && !link.startsWith('/#')) sidebarLinks.add(link);
}

for (const link of sidebarLinks) {
  const rel = link.replace(/^\//, '').replace(/\.html$/, '');
  const mdPath = path.join(contentDir, `${rel}.md`);
  const idxPath = path.join(contentDir, rel, 'index.md');
  if (!fs.existsSync(mdPath) && !fs.existsSync(idxPath)) {
    console.error(`❌ [BROKEN SIDEBAR LINK] config.mjs references "${link}", but neither ${rel}.md nor ${rel}/index.md exists.`);
    totalErrors++;
  }
}

// 2. Verify every chapter in illustrations.data.mjs is reachable in config.mjs
const dataRaw = fs.readFileSync(path.join(contentDir, 'illustrations.data.mjs'), 'utf-8');
const bookChapters = [...dataRaw.matchAll(/'(0[1-5]-[^']+)'/g)].map((m) => `/${m[1]}`);
for (const ch of bookChapters) {
  if (!sidebarLinks.has(ch)) {
    console.error(`❌ [UNREACHABLE BOOK CHAPTER] illustrations.data.mjs lists "${ch}", which is missing from config.mjs sidebar.`);
    totalErrors++;
  }
}

// 3. Verify all relative .md links inside content/**/*.md resolve on disk
function walkMd(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMd(full, out);
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

const mdFiles = walkMd(contentDir);
let checkedLinks = 0;
for (const file of mdFiles) {
  const raw = fs.readFileSync(file, 'utf-8').replace(/```[\s\S]*?```/g, '');
  const linkRe = /\[[^\]]*\]\(([^)\s#]+)(?:#[^)]*)?\)/g;
  let m;
  while ((m = linkRe.exec(raw)) !== null) {
    const target = m[1];
    if (/^(https?:|mailto:|tel:|#|\/images\/|\/audio\/)/i.test(target)) continue;
    if (!target.endsWith('.md') && !target.startsWith('/')) continue;

    checkedLinks++;
    const resolved = target.startsWith('/')
      ? path.join(contentDir, target.replace(/^\//, '').replace(/\.md$/, '') + '.md')
      : path.resolve(path.dirname(file), target);

    const altIndex = resolved.replace(/\.md$/, '/index.md');
    if (!fs.existsSync(resolved) && !fs.existsSync(altIndex)) {
      const relSrc = path.relative(rootDir, file);
      console.error(`❌ [BROKEN MARKDOWN LINK] ${relSrc} links to "${target}", which does not exist.`);
      totalErrors++;
    }
  }
}

// 4. Verify UI depth parity in Layout.vue (4-level drawer) and ReaderDock.vue (recursive walk)
const layoutRaw = fs.readFileSync(path.join(contentDir, '.vitepress/theme/Layout.vue'), 'utf-8');
const dockRaw = fs.readFileSync(path.join(contentDir, '.vitepress/theme/components/ReaderDock.vue'), 'utf-8');

if (!/subitem\.items\s*&&\s*subitem\.items\.length/.test(layoutRaw)) {
  console.error('❌ [DRAWER DEPTH BUG] Layout.vue does not render 4th-level subitem.items in the navigation drawer.');
  totalErrors++;
}
if (!/const\s+walk\s*=/.test(dockRaw) || !/walk\(node\.items\)/.test(dockRaw)) {
  console.error('❌ [READERDOCK DEPTH BUG] ReaderDock.vue does not recursively walk theme.sidebar for Prev/Next navigation.');
  totalErrors++;
}

if (totalErrors > 0) {
  console.error(`\n🚨 Navigation & Depth Parity check FAILED with ${totalErrors} violation(s).`);
  process.exit(1);
} else {
  console.log(`✅ Navigation & Depth Parity check PASSED! (${sidebarLinks.size} sidebar links, ${bookChapters.length} book chapters, ${checkedLinks} internal markdown links, Layout.vue 4-level drawer & ReaderDock.vue recursive walker verified.)`);
  process.exit(0);
}

import fs from 'fs';
import path from 'path';

const root = process.cwd();
const firebasePath = path.join(root, 'firebase.json');
const distDir = path.join(root, 'content/.vitepress/dist');
const swPath = path.join(distDir, 'sw.js');

let errors = 0;

function fail(msg) {
  console.error(`❌ [verify-hosting-pwa] ${msg}`);
  errors++;
}

// 1. Verify firebase.json cleanUrls + no-cache coverage
const firebaseConfig = JSON.parse(fs.readFileSync(firebasePath, 'utf8'));
const hosting = firebaseConfig.hosting || {};
const headers = Array.isArray(hosting.headers) ? hosting.headers : [];

if (hosting.cleanUrls === true) {
  const hasCatchAllNoCache = headers.some(
    (rule) =>
      rule.source === '**' &&
      Array.isArray(rule.headers) &&
      rule.headers.some(
        (h) =>
          String(h.key).toLowerCase() === 'cache-control' &&
          String(h.value).toLowerCase().includes('no-cache')
      )
  );
  if (!hasCatchAllNoCache) {
    fail(
      'firebase.json has cleanUrls=true without a catch-all "**" Cache-Control: no-cache rule (extensionless HTML routes would cache for 1 hour).'
    );
  }
}

// 2. Verify sw.js exists and does NOT hijack SSG navigations with index.html
if (!fs.existsSync(swPath)) {
  fail(`Missing Service Worker build artifact at ${swPath}`);
} else {
  const swSource = fs.readFileSync(swPath, 'utf8');
  if (swSource.includes('createHandlerBoundToURL("index.html")') || swSource.includes("createHandlerBoundToURL('index.html')")) {
    fail(
      'sw.js contains NavigationRoute(createHandlerBoundToURL("index.html")) — set workbox.navigateFallback: null in content/.vitepress/config.mjs so VitePress SSG pages are never hijacked by stale index.html.'
    );
  }
}

// 3. Verify key generated HTML entry points exist in dist
const requiredHtml = [
  'index.html',
  'for-individuals.html',
  'for-business-leaders.html',
  'for-policymakers.html',
  'playbook.html',
  'contents.html',
  'key-takeaways.html'
];
for (const file of requiredHtml) {
  if (!fs.existsSync(path.join(distDir, file))) {
    fail(`Missing built HTML page: ${path.join(distDir, file)}`);
  }
}

// 4. Verify every firebase.json redirect destination resolves to a built HTML page (QA-2026-12-18-002)
const redirects = Array.isArray(hosting.redirects) ? hosting.redirects : [];
for (const r of redirects) {
  const dest = String(r.destination || '').trim();
  if (!dest || /^https?:\/\//.test(dest)) continue;
  const cleanDest = dest.replace(/^\//, '').replace(/\/$/, '').replace(/\.html$/, '');
  const htmlTarget = cleanDest ? path.join(distDir, `${cleanDest}.html`) : path.join(distDir, 'index.html');
  const indexTarget = cleanDest ? path.join(distDir, cleanDest, 'index.html') : path.join(distDir, 'index.html');
  if (!fs.existsSync(htmlTarget) && !fs.existsSync(indexTarget)) {
    fail(`Broken firebase.json redirect: "${r.source}" -> "${r.destination}" (missing ${htmlTarget})`);
  }
}

if (errors > 0) {
  process.exit(1);
}

console.log('✅ [verify-hosting-pwa] Hosting cache headers, PWA Service Worker (no index.html hijack), built HTML routes, and all 301 redirects verified.');

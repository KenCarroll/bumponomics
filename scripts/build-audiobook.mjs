#!/usr/bin/env node
/**
 * BUMPONOMICS® Living Edition Audiobook Builder
 *
 * Generates chapter-by-chapter MP3s via edge-tts (default: en-GB-RyanNeural),
 * using the shared speechNormalize.js pronunciation dictionary and SHA-256
 * content hashing so unchanged chapters are skipped on subsequent runs.
 *
 * Usage:
 *   node scripts/build-audiobook.mjs --only=01-introduction   # Generate single sample
 *   node scripts/build-audiobook.mjs                          # Generate all 27 chapters
 *   node scripts/build-audiobook.mjs --bundle                 # Also build .zip and .m4b (requires ffmpeg for .m4b)
 *   node scripts/build-audiobook.mjs --force                  # Re-synthesise all chapters
 */

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { normalizeForSpeech } from '../content/.vitepress/theme/speechNormalize.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const CONTENT_DIR = path.join(ROOT, 'content')
const AUDIO_DIR = path.join(CONTENT_DIR, 'public', 'audio')
const CHAPTERS_DIR = path.join(AUDIO_DIR, 'chapters')
const DIST_DIR = path.join(ROOT, 'audiobook-dist')
const MANIFEST_PATH = path.join(AUDIO_DIR, 'manifest.json')
const EDGE_TTS_BIN = path.join(ROOT, '.audiobook-venv', 'bin', 'edge-tts')

const args = process.argv.slice(2)
const getArg = (prefix, fallback = null) => {
  const hit = args.find((a) => a.startsWith(prefix))
  return hit ? hit.slice(prefix.length) : fallback
}

const VOICE = getArg('--voice=', 'en-GB-RyanNeural')
const ONLY = getArg('--only=', null)
const FORCE = args.includes('--force')
const BUNDLE = args.includes('--bundle')
const EDITION = 'Living Edition v1.0'

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function getOrderedBookFiles() {
  const files = []
  const intro = path.join(CONTENT_DIR, 'introduction.md')
  if (fs.existsSync(intro)) {
    files.push({ file: intro, route: '/introduction', slug: '01-introduction' })
  }

  const partDirs = fs
    .readdirSync(CONTENT_DIR)
    .filter((d) => /^0[1-6]-/.test(d) && fs.statSync(path.join(CONTENT_DIR, d)).isDirectory())
    .sort()

  let trackNum = 2
  for (const dir of partDirs) {
    const fullDir = path.join(CONTENT_DIR, dir)
    const mdFiles = fs
      .readdirSync(fullDir)
      .filter((f) => f.endsWith('.md'))
      .sort()
    for (const f of mdFiles) {
      const base = f.replace(/\.md$/, '')
      const numStr = String(trackNum).padStart(2, '0')
      files.push({
        file: path.join(fullDir, f),
        route: `/${dir}/${base}`,
        slug: `${numStr}-${base}`
      })
      trackNum += 1
    }
  }

  const conclusion = path.join(CONTENT_DIR, 'conclusion.md')
  if (fs.existsSync(conclusion)) {
    const numStr = String(trackNum).padStart(2, '0')
    files.push({ file: conclusion, route: '/conclusion', slug: `${numStr}-conclusion` })
  }

  return files
}

function extractTitle(rawMd, fallback) {
  const h1 = rawMd.match(/^#\s+(.+)$/m)
  if (h1) return h1[1].replace(/[*_`]/g, '').trim()
  const fmTitle = rawMd.match(/^title:\s*["']?(.+?)["']?\s*$/m)
  if (fmTitle) return fmTitle[1].trim()
  return fallback
}

function markdownToSpeechText(rawMd) {
  let md = rawMd

  // 1. Strip YAML frontmatter
  md = md.replace(/^---[\s\S]*?---\n*/, '')

  // 2. Strip fenced code blocks & Mermaid diagrams completely
  md = md.replace(/```[\s\S]*?```/g, '\n')

  // 3. Strip Vue / HTML tags & BumpsIcon eyebrows (e.g. <BumpsIcon ... />)
  md = md.replace(/<BumpsIcon[^>]*\/>/g, '')
  md = md.replace(/<[^>]+>/g, '')

  // 4. Strip horizontal rules
  md = md.replace(/^\s*(?:---|\*\*\*|___)\s*$/gm, '\n')

  // 5. Clean GitHub/VitePress alert markers (> [!TIP], > [!NOTE], etc.)
  md = md.replace(/^>\s*\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/gim, '')

  // 6. Strip blockquote chevrons
  md = md.replace(/^>\s?/gm, '')

  // 7. Convert Markdown tables into clean spoken lines (drop separator rows)
  md = md.replace(/^\|[\s:-]+(?:\|[\s:-]+)+\|?\s*$/gm, '')
  md = md.replace(/^\|(.+)\|\s*$/gm, (_, row) => {
    const cells = row
      .split('|')
      .map((c) => c.trim())
      .filter(Boolean)
    return cells.join(': ') + '.'
  })

  // 8. Images -> omit (alt text often describes decorative diagrams)
  md = md.replace(/!\[[^\]]*\]\([^)]*\)/g, '')

  // 9. Links -> keep visible text only
  md = md.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')

  // 10. Remove inline code backticks & emphasis markers
  md = md.replace(/`([^`]+)`/g, '$1')
  md = md.replace(/\*\*([^*]+)\*\*/g, '$1')
  md = md.replace(/\*([^*]+)\*/g, '$1')
  md = md.replace(/__([^_]+)__/g, '$1')
  md = md.replace(/(^|\s)_([^_]+)_(\s|[.,;:!?]|$)/g, '$1$2$3')

  // 11. Convert headings into clear spoken sentences with trailing period for natural pause
  md = md.replace(/^#{1,6}\s+(.+)$/gm, (_, heading) => {
    const clean = heading.replace(/[*_`]/g, '').trim()
    return /[.!?]$/.test(clean) ? `\n${clean}\n` : `\n${clean}.\n`
  })

  // 12. Clean bullet markers and numbered list prefixes into smooth pauses
  md = md.replace(/^\s*[-*+]\s+/gm, '')

  // 13. Drop "Continue to:" legacy lines if any exist
  md = md.replace(/^Continue to:.*$/gim, '')

  // 14. Normalise paragraphs and apply pronunciation rules
  const paragraphs = md
    .split(/\n{2,}/)
    .map((p) => normalizeForSpeech(p.replace(/\n+/g, ' ')))
    .filter(Boolean)

  return paragraphs.join('\n\n')
}

function getAudioDurationSeconds(mp3Path) {
  // Use macOS built-in afinfo if available; fallback to word-count estimate
  try {
    const out = execFileSync('afinfo', [mp3Path], { encoding: 'utf8' })
    const m = out.match(/estimated duration:\s*([0-9.]+)\s*sec/i)
    if (m) return Math.round(parseFloat(m[1]))
  } catch {
    // ignore
  }
  return null
}

function loadExistingManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) return { chapters: {} }
  try {
    const parsed = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
    const bySlug = {}
    for (const ch of parsed.chapters || []) {
      bySlug[ch.slug] = ch
    }
    return { chapters: bySlug }
  } catch {
    return { chapters: {} }
  }
}

function main() {
  if (!fs.existsSync(EDGE_TTS_BIN)) {
    console.error(`❌ edge-tts not found at ${EDGE_TTS_BIN}. Run: python3 -m venv .audiobook-venv && .audiobook-venv/bin/pip install edge-tts`)
    process.exit(1)
  }

  ensureDir(CHAPTERS_DIR)
  const existing = loadExistingManifest()
  const allChapters = getOrderedBookFiles()
  const targets = ONLY
    ? allChapters.filter((c) => c.slug.includes(ONLY) || c.route.includes(ONLY))
    : allChapters

  if (!targets.length) {
    console.error(`❌ No chapters matched --only=${ONLY}`)
    process.exit(1)
  }

  console.log(`🎙️  BUMPONOMICS® Audiobook Builder (${VOICE})`)
  console.log(`   Targets: ${targets.length} of ${allChapters.length} chapter(s)\n`)

  const manifestChapters = []

  for (const ch of allChapters) {
    const raw = fs.readFileSync(ch.file, 'utf8')
    const title = extractTitle(raw, ch.slug)
    const spokenText = markdownToSpeechText(raw)
    const wordCount = spokenText.split(/\s+/).filter(Boolean).length
    const hash = crypto.createHash('sha256').update(`${VOICE}:${spokenText}`).digest('hex').slice(0, 16)
    const mp3Path = path.join(CHAPTERS_DIR, `${ch.slug}.mp3`)
    const prev = existing.chapters[ch.slug]

    const shouldBuild = targets.some((t) => t.slug === ch.slug)

    if (shouldBuild) {
      if (!FORCE && prev && prev.hash === hash && fs.existsSync(mp3Path)) {
        console.log(`   ⏭️  ${ch.slug} (${wordCount}w) — unchanged, reusing cached MP3`)
      } else {
        const tmpTxt = path.join(CHAPTERS_DIR, `${ch.slug}.txt`)
        fs.writeFileSync(tmpTxt, spokenText, 'utf8')
        const start = Date.now()
        try {
          execFileSync(EDGE_TTS_BIN, ['--voice', VOICE, '--file', tmpTxt, '--write-media', mp3Path], {
            stdio: 'pipe'
          })
        } finally {
          if (fs.existsSync(tmpTxt)) fs.unlinkSync(tmpTxt)
        }
        const elapsed = ((Date.now() - start) / 1000).toFixed(1)
        const duration = getAudioDurationSeconds(mp3Path) || Math.round((wordCount / 150) * 60)
        const sizeKb = Math.round(fs.statSync(mp3Path).size / 1024)
        console.log(`   ✅ ${ch.slug} — ${wordCount}w · ${Math.floor(duration / 60)}m ${duration % 60}s · ${sizeKb} KB (${elapsed}s)`)
      }
    }

    if (fs.existsSync(mp3Path)) {
      const duration = getAudioDurationSeconds(mp3Path) || prev?.durationSeconds || Math.round((wordCount / 150) * 60)
      const sizeBytes = fs.statSync(mp3Path).size
      manifestChapters.push({
        slug: ch.slug,
        route: ch.route,
        title,
        url: `/audio/chapters/${ch.slug}.mp3`,
        wordCount,
        durationSeconds: duration,
        sizeBytes,
        hash
      })
    }
  }

  const totalSeconds = manifestChapters.reduce((sum, c) => sum + c.durationSeconds, 0)
  const manifest = {
    title: 'BUMPONOMICS® — An Economy That Works for Life',
    author: 'Ken Carroll',
    edition: EDITION,
    voice: VOICE,
    licence: 'CC BY-NC-ND 4.0',
    generatedAt: new Date().toISOString(),
    chapterCount: manifestChapters.length,
    totalDurationSeconds: totalSeconds,
    chapters: manifestChapters
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8')
  console.log(`\n📄 Manifest written: ${path.relative(ROOT, MANIFEST_PATH)} (${manifestChapters.length} chapter(s), ${Math.round(totalSeconds / 60)} min total)`)

  if (BUNDLE && manifestChapters.length === allChapters.length) {
    ensureDir(DIST_DIR)
    const zipPath = path.join(DIST_DIR, 'bumponomics-v1.0-mp3.zip')
    if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath)
    execFileSync('zip', ['-j', '-q', zipPath, ...manifestChapters.map((c) => path.join(CHAPTERS_DIR, `${c.slug}.mp3`))])
    console.log(`📦 ZIP bundle created: ${path.relative(ROOT, zipPath)} (${(fs.statSync(zipPath).size / 1048576).toFixed(1)} MB)`)
  }
}

main()

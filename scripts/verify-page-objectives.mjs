#!/usr/bin/env node

/**
 * BUMPONOMICS® Page Objective Contract & Book-Order Concept DAG Validator
 *
 * Mechanically enforces QA-2026-12-24-001, QA-2026-12-24-002 & QA-2026-12-26-001
 * across all narrative chapters in exact book reading order (Parts I–VI):
 *   1. Every chapter declares an invisible YAML frontmatter contract:
 *      - objective (string, >= 20 chars)
 *      - introduces (string array, may be empty for summaries/applications)
 *      - out_of_scope (string array, >= 1 explicit boundary)
 *      - exit_tests (string array, >= 2 falsifiable pass/fail assertions)
 *   2. Zero duplicate concept ownership across `introduces` lists.
 *   3. Book-Order Concept DAG: canonical framework terms declared in a
 *      chapter's `introduces` list cannot be used in body prose of earlier
 *      non-summary chapters.
 *   4. Contract Chapter-Ref & Part-Summary Count Integrity (QA-2026-12-26-001):
 *      - Chapter numbers cited in `objective`, `out_of_scope`, or `exit_tests`
 *        must exist in the live book.
 *      - Part summaries citing a chapter count or full Part range (e.g.
 *        "all eleven Part III chapters (3.1 to 3.11)") must match the live
 *        chapter count and terminal chapter of that Part.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const contentDir = path.resolve(rootDir, 'content');
const dataPath = path.resolve(contentDir, 'illustrations.data.mjs');

// Canonical framework terms subject to strict book-order DAG enforcement
// (mapped to case-sensitive / word-boundary regexes so generic English words never false-positive)
const STRICT_DAG_TERMS = {
  'debase': /\bDEBASE\b/,
  '4ds': /\b4Ds\b/,
  'proof-of-problem': /\bProof-of-Problem\b/i,
  'sparring': /\bSPARRING\b/,
  'trade-offs': /\bTRADE-OFFS\b/,
  'bumpscapes': /\bBUMPSCAPES?™?\b/,
  'bumpstrata': /\bBumpstrata™?\b/,
  "who's r-arsed": /\bWHO'S R-ARSED\b/,
  'humps': /\bHUMPS?\b/,
  'lumps': /\bLUMPS?\b/,
  'large living networks': /\bLarge Living Networks\b/,
  'mutually assured progress': /\bMutually Assured Progress\b/
};

// Extract ordered chapter relative paths from content/illustrations.data.mjs
function loadBookOrder() {
  const raw = fs.readFileSync(dataPath, 'utf-8');
  const matches = [...raw.matchAll(/'(0[1-5]-[^']+)'/g)];
  return matches.map((m) => m[1]);
}

// Parse the Page Objective Contract keys from YAML frontmatter without external deps
function parseContractFrontmatter(raw) {
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) return null;
  const fm = fmMatch[1];
  const lines = fm.split(/\r?\n/);

  const result = {
    title: null,
    objective: null,
    introduces: null,
    out_of_scope: null,
    exit_tests: null
  };

  let currentArrayKey = null;

  for (const line of lines) {
    const scalarMatch = line.match(/^(title|objective):\s*(.*)$/);
    if (scalarMatch) {
      currentArrayKey = null;
      const val = scalarMatch[2].trim().replace(/^["']|["']$/g, '');
      result[scalarMatch[1]] = val;
      continue;
    }

    const arrayHeaderMatch = line.match(/^(introduces|out_of_scope|exit_tests):\s*(.*)$/);
    if (arrayHeaderMatch) {
      const key = arrayHeaderMatch[1];
      const rest = arrayHeaderMatch[2].trim();
      if (rest === '[]') {
        result[key] = [];
        currentArrayKey = null;
      } else if (rest.startsWith('[') && rest.endsWith(']')) {
        const inner = rest.slice(1, -1).trim();
        result[key] = inner
          ? inner.split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean)
          : [];
        currentArrayKey = null;
      } else {
        result[key] = [];
        currentArrayKey = key;
      }
      continue;
    }

    if (currentArrayKey && /^\s+-\s+/.test(line)) {
      const item = line.replace(/^\s+-\s+/, '').trim().replace(/^["']|["']$/g, '');
      if (item) result[currentArrayKey].push(item);
      continue;
    }

    if (/^[a-zA-Z0-9_-]+:/.test(line)) {
      currentArrayKey = null;
    }
  }

  return result;
}

function stripFrontmatterAndLinks(raw) {
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  return body
    // Strip explicit markdown forward-links (e.g. **[4.5.2 TRADE-OFFS](./17-trade-offs.md)**)
    .replace(/\*{0,2}\[[^\]]+\]\([^)]+\)\*{0,2}/g, '')
    .replace(/<BumpsIcon[^>]*>/g, '');
}

function isPartOrSectionSummary(relPath) {
  const base = path.basename(relPath);
  return (
    /^00-part-\d+-summary$/.test(base) ||
    base === '30-part-3-summary' ||
    base === '31b-taking-stock' ||
    base === '321-who-situational' ||
    base === '326-how-situational' ||
    base === '330-strategic-synthesis' ||
    base === '02-parts-of-the-economic-system' ||
    base === '23-lessons-from-economics-and-history' ||
    base === '32-places' ||
    base === '33-participants' ||
    base === '34-problems' ||
    base === '35-putting-them-in-motion' ||
    base === '36-visualising-problems' ||
    base === '42-the-authors-compass'
  );
}

console.log('🎯 Running BUMPONOMICS® Page Objective Contract & Concept DAG Verification...\n');

const chapters = loadBookOrder();
let totalErrors = 0;
let totalConcepts = 0;
let totalExitTests = 0;

const conceptOwners = new Map(); // normalized concept -> { relPath, index, original }
const chapterData = [];

for (let idx = 0; idx < chapters.length; idx++) {
  const rel = chapters[idx];
  const fullPath = path.join(contentDir, `${rel}.md`);
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ [MISSING CHAPTER] ${rel}.md listed in book order does not exist.`);
    totalErrors++;
    continue;
  }

  const raw = fs.readFileSync(fullPath, 'utf-8');
  const contract = parseContractFrontmatter(raw);
  const relLabel = `content/${rel}.md`;

  if (!contract) {
    console.error(`❌ [MISSING CONTRACT] ${relLabel} has no YAML frontmatter.`);
    totalErrors++;
    continue;
  }

  if (!contract.objective || contract.objective.length < 20) {
    console.error(`❌ [OBJECTIVE CONTRACT] ${relLabel} missing valid "objective:" (>= 20 chars).`);
    totalErrors++;
  }
  if (!Array.isArray(contract.introduces)) {
    console.error(`❌ [OBJECTIVE CONTRACT] ${relLabel} missing "introduces:" list.`);
    totalErrors++;
  }
  if (!Array.isArray(contract.out_of_scope) || contract.out_of_scope.length < 1) {
    console.error(`❌ [OBJECTIVE CONTRACT] ${relLabel} must declare at least 1 "out_of_scope:" boundary.`);
    totalErrors++;
  }
  if (!Array.isArray(contract.exit_tests) || contract.exit_tests.length < 2) {
    console.error(`❌ [OBJECTIVE CONTRACT] ${relLabel} must declare at least 2 falsifiable "exit_tests:".`);
    totalErrors++;
  } else {
    totalExitTests += contract.exit_tests.length;
  }

  if (Array.isArray(contract.introduces)) {
    for (const term of contract.introduces) {
      const key = term.toLowerCase().trim();
      totalConcepts++;
      if (conceptOwners.has(key)) {
        const prev = conceptOwners.get(key);
        console.error(`❌ [DUPLICATE CONCEPT OWNER] "${term}" is claimed in "introduces:" by both ${prev.relPath} and ${relLabel}.`);
        totalErrors++;
      } else {
        conceptOwners.set(key, { relPath: relLabel, index: idx, original: term });
      }
    }
  }

  chapterData.push({
    rel,
    relLabel,
    index: idx,
    title: contract.title || '',
    contract,
    body: stripFrontmatterAndLinks(raw)
  });
}

// Check 4: Contract Chapter-Ref & Part-Summary Count Integrity (QA-2026-12-26-001)
const NUMBER_WORDS = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6,
  seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
  thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
  nineteen: 19, twenty: 20, 'twenty-one': 21, 'twenty-two': 22
};
const ROMAN_TO_PART = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6 };

const validChapterNums = new Set();
const partChapters = new Map(); // partNum (1..6) -> ordered array of chapter numbers

for (const ch of chapterData) {
  const m = ch.title.match(/^(\d+(?:\.\d+)+)\b/);
  if (!m) continue;
  const num = m[1];
  validChapterNums.add(num);
  // Register ancestor section prefixes (e.g. "3.2.1.1" -> "3.2", "3.2.1") as valid references
  const parts = num.split('.');
  for (let k = 2; k < parts.length; k++) {
    validChapterNums.add(parts.slice(0, k).join('.'));
  }
  const partNum = Number(parts[0]);
  if (!partChapters.has(partNum)) partChapters.set(partNum, []);
  partChapters.get(partNum).push(num);
}

for (const ch of chapterData) {
  const contractTexts = [
    ch.contract.objective || '',
    ...(ch.contract.out_of_scope || []),
    ...(ch.contract.exit_tests || [])
  ];

  // 4a. Any explicitly cited "Chapter(s) X.Y[.Z]" in contract strings must exist
  for (const text of contractTexts) {
    const refRe = /\bChapters?\s+(\d+(?:\.\d+)+)(?:\s+(?:to|through|and|–|-)\s+(\d+(?:\.\d+)+))?/gi;
    let rm;
    while ((rm = refRe.exec(text)) !== null) {
      for (const cited of [rm[1], rm[2]].filter(Boolean)) {
        if (!validChapterNums.has(cited)) {
          console.error(`❌ [STALE CONTRACT CHAPTER REF] ${ch.relLabel} cites non-existent "Chapter ${cited}" in contract text: "${text}"`);
          totalErrors++;
        }
      }
    }
  }

  // 4b. Part summaries citing chapter counts or full Part ranges must match live counts
  const partTitleMatch = ch.title.match(/^Part\s+(I|II|III|IV|V|VI)\b/);
  if (partTitleMatch) {
    const roman = partTitleMatch[1];
    const partNum = ROMAN_TO_PART[roman];
    const liveList = partChapters.get(partNum) || [];
    const liveCount = liveList.length;
    const liveLast = liveList[liveList.length - 1];

    for (const text of contractTexts) {
      const countRe = new RegExp(`\\ball\\s+(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|twenty-one|twenty-two|\\d+)\\s+Part\\s+${roman}\\s+chapters\\b`, 'i');
      const cm = text.match(countRe);
      if (cm) {
        const rawNum = cm[1].toLowerCase();
        const stated = NUMBER_WORDS[rawNum] ?? Number(rawNum);
        if (stated !== liveCount) {
          console.error(`❌ [STALE PART SUMMARY COUNT] ${ch.relLabel} contract states "${cm[0]}" (${stated}), but Part ${roman} currently has ${liveCount} chapters.`);
          totalErrors++;
        }
      }

      const rangeRe = new RegExp(`\\(${partNum}\\.1(?:\\.1)?\\s*(?:to|through|–|-)\\s*(${partNum}\\.\\d+(?:\\.\\d+)?)\\)`, 'i');
      const rgm = text.match(rangeRe);
      if (rgm && liveLast && rgm[1] !== liveLast) {
        console.error(`❌ [STALE PART SUMMARY RANGE] ${ch.relLabel} contract cites "(${partNum}.1 … ${rgm[1]})", but Part ${roman} currently ends at ${liveLast}.`);
        totalErrors++;
      }
    }
  }
}

// Book-Order Concept DAG Check: strict framework terms cannot appear before their introducing chapter
for (const [termKey, regex] of Object.entries(STRICT_DAG_TERMS)) {
  const owner = conceptOwners.get(termKey);
  if (!owner) continue;

  for (const ch of chapterData) {
    if (ch.index >= owner.index) break;
    if (isPartOrSectionSummary(ch.rel)) continue;

    if (regex.test(ch.body)) {
      console.error(`❌ [PREMATURE CONCEPT LEAK] ${ch.relLabel} uses "${owner.original}" before it is introduced in ${owner.relPath}.`);
      totalErrors++;
    }
  }
}

// Check 5: Cross-Chapter Duplicated Prose Detector (QA-2026-12-27-004)
// Flags exact or near-verbatim prose copy-paste (>= 14 consecutive words) across distinct non-summary chapters
const SHINGLE_LEN = 14;
const seenShingles = new Map(); // 14-word normalized shingle -> { relLabel }
const reportedPairs = new Set();
for (const ch of chapterData) {
  if (isPartOrSectionSummary(ch.rel)) continue;
  const cleanProse = ch.body
    .split('\n')
    .filter((l) => !/^\s*(>|#|\||<|---)/.test(l))
    .join(' ')
    .replace(/[*_`]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = cleanProse ? cleanProse.split(' ') : [];
  for (let i = 0; i <= words.length - SHINGLE_LEN; i++) {
    const shingle = words.slice(i, i + SHINGLE_LEN).join(' ');
    if (seenShingles.has(shingle)) {
      const prev = seenShingles.get(shingle);
      if (prev.relLabel !== ch.relLabel) {
        const pairKey = `${prev.relLabel}=>${ch.relLabel}`;
        if (!reportedPairs.has(pairKey)) {
          reportedPairs.add(pairKey);
          console.error(`❌ [CROSS-CHAPTER DUPLICATE] ${ch.relLabel} shares a ${SHINGLE_LEN}+ word passage with ${prev.relLabel}:\n   "...${shingle}..."`);
          totalErrors++;
        }
      }
    } else {
      seenShingles.set(shingle, { relLabel: ch.relLabel });
    }
  }
}

if (totalErrors > 0) {
  console.error(`\n🚨 Page Objective Contract check FAILED with ${totalErrors} violation(s) across ${chapters.length} chapters.`);
  process.exit(1);
} else {
  console.log(`✅ Page Objective Contract check PASSED! ${chapters.length}/${chapters.length} chapters verified (${totalConcepts} canonical concepts owned, ${totalExitTests} falsifiable exit tests, 0 duplicate owners, 0 premature concept leaks).`);
  process.exit(0);
}

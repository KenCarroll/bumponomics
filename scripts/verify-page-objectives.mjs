#!/usr/bin/env node

/**
 * BUMPONOMICS® Page Objective Contract & Book-Order Concept DAG Validator
 *
 * Mechanically enforces QA-2026-12-24-001 & QA-2026-12-24-002 across all
 * narrative chapters in exact book reading order (Parts I–VI):
 *   1. Every chapter declares an invisible YAML frontmatter contract:
 *      - objective (string, >= 20 chars)
 *      - introduces (string array, may be empty for summaries/applications)
 *      - out_of_scope (string array, >= 1 explicit boundary)
 *      - exit_tests (string array, >= 2 falsifiable pass/fail assertions)
 *   2. Zero duplicate concept ownership across `introduces` lists.
 *   3. Book-Order Concept DAG: canonical framework terms declared in a
 *      chapter's `introduces` list cannot be used in body prose of earlier
 *      non-summary chapters.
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
    objective: null,
    introduces: null,
    out_of_scope: null,
    exit_tests: null
  };

  let currentArrayKey = null;

  for (const line of lines) {
    const scalarMatch = line.match(/^(objective):\s*(.*)$/);
    if (scalarMatch) {
      currentArrayKey = null;
      const val = scalarMatch[2].trim().replace(/^["']|["']$/g, '');
      result.objective = val;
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

  chapterData.push({ rel, relLabel, index: idx, body: stripFrontmatterAndLinks(raw) });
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

if (totalErrors > 0) {
  console.error(`\n🚨 Page Objective Contract check FAILED with ${totalErrors} violation(s) across ${chapters.length} chapters.`);
  process.exit(1);
} else {
  console.log(`✅ Page Objective Contract check PASSED! ${chapters.length}/${chapters.length} chapters verified (${totalConcepts} canonical concepts owned, ${totalExitTests} falsifiable exit tests, 0 duplicate owners, 0 premature concept leaks).`);
  process.exit(0);
}

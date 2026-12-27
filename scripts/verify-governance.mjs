#!/usr/bin/env node

/**
 * BUMPOnomics Automated AI Governance Linter
 * 
 * Verifies that all content and code in the repository adhere to the
 * canonical BUMPS lexicon and strictly prohibits fabricated lore,
 * unauthorized acronyms, and hallucinated folklore.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const contentDir = path.resolve(rootDir, 'content');

// Approved BUMPS acronym expansions
const APPROVED_EXPANSIONS = [
  /Big\s+Unsolved\s+Meaningful\s+Problems\s+worth\s+Solving/i,
  /Big\s+UnTransformed\s+Meaningful\s+Problematic\s+Situations/i
];

// Explicitly banned / hallucinated phrases
const BLACKLISTED_PATTERNS = [
  {
    pattern: /Bumpy\s+Flights/i,
    reason: 'Fabricated origin story / folklore.'
  },
  {
    pattern: /Blind\s+Unconscious\s+Mechanisms/i,
    reason: 'Unauthorized fabricated acronym.'
  },
  {
    pattern: /Basic\s+Universal\s+Mechanisms/i,
    reason: 'Unauthorized fabricated acronym.'
  },
  {
    pattern: /dodging\s+couches/i,
    reason: 'Fabricated personal folklore.'
  },
  {
    pattern: /living[- ]room\s+flights/i,
    reason: 'Fabricated personal folklore.'
  },
  {
    pattern: /systemic\s+challenges/i,
    reason: 'Euphemistic softening. Call a problem a problem per AGENTS.md Section 4.'
  },
  {
    pattern: /paradigm\s+shift/i,
    reason: 'Corporate buzzword. Use clear, simple language per AGENTS.md Section 2.'
  },
  {
    pattern: /Bumpconductor\s+BV\b/,
    reason: 'Entity name must include periods: "Bumpconductor B.V." per trademark-counsel & AGENTS.md Section 4.'
  },
  {
    pattern: /\bscoreboards?\b/i,
    reason: 'Corporate/OKR buzzword prohibited by Stage 3 Copy Editor rules. Use plain economic English (e.g., "headline measure", "ledger", "yardstick").'
  },
  {
    pattern: /\bBUMPSkills\b/,
    reason: 'Canonical casing is all-caps "BUMPSKILLS™" (never "BUMPSkills", which visually reads as "BUMPS-kills").'
  },
  {
    pattern: /\bOpenBUMPS\b/i,
    reason: 'Ad-hoc un-trademarked compound "OpenBUMPS" violates trademark-counsel brand hygiene. Use plain English ("open civic access to shared public problems").'
  },
  {
    pattern: /\bRevolver\b/,
    reason: 'Taxonomy slip: "Revolve" is an R-ARSED strategic response, not a WHO\'S actor role (and "Revolver" carries a firearm connotation). Use "Revolve actor" or "Revolve incumbent".'
  },
  {
    pattern: /\b(we|they|strategy|economics|bumponomics®?|limits?|deliberately|and)\s+refus(e|es|ed|ing)\b|\brefus(e|es|ing)\s+(to\s+)?(cross|head|spend|impose|dictate|tolerate|chase|keep\s+funding|ask|others|rigid|escalation)\b/i,
    reason: 'Rigid/defiant "refuse" framing prohibited in strategic boundary prose (QA-2026-12-27-001 & QA-2026-12-27-005). Use calm, intentional boundary language ("rule out", "leave out", "set aside", "will not cross", "avoid").'
  },
  {
    pattern: /\[!TIP\]\s*In Practice/i,
    reason: 'Self-help / productivity-coaching homework callout prohibited per AGENTS.md Section 2.'
  },
  {
    pattern: /\*\*Offline\s*\(\d+\s*minutes?\):\*\*/i,
    reason: 'Prescriptive timed workshop exercise prohibited per AGENTS.md Section 2.'
  },
  {
    pattern: /Write one plain sentence|Kitchen[- ]Table Test|15-Minute First Test|2-minute\s+SPARRING\s+habit/i,
    reason: 'Self-help / coaching homework phrasing prohibited per AGENTS.md Section 2.'
  },
  {
    pattern: /by\s+(Sunday|Friday)\s+(that\s+)?(tells|proves|will\s+prove)/i,
    reason: 'Prescriptive coaching check-in phrasing prohibited per AGENTS.md Section 2.'
  },
  {
    pattern: /\|\s*What to Do\s*\||\|\s*\d+\s*min\s*\|/i,
    reason: 'Prescriptive "What to Do" or timed workshop table prohibited per AGENTS.md Section 2.'
  },
  {
    pattern: /\b(Write down one|on one sheet of paper|single sheet of paper|this week,\s*on paper|reality check by)\b/i,
    reason: 'Self-help / worksheet homework prompt prohibited per AGENTS.md Section 2.'
  },
  {
    pattern: /\b(we|you)\s+must\b/i,
    reason: 'Preachy imperative phrasing ("we must" / "you must") alienates readers. Write in calm, peer-to-peer observational prose.'
  },
  {
    pattern: /\b(zero\s+(specialist\s+|spoken\s+|BUMPS®?\s+)?jargon|One\s+Canonical\s+List|\(Coming\s+Soon\))\b/i,
    reason: 'Internal editorial-meta leak (QA-2026-12-27-009): never expose internal authoring rules ("Zero Jargon", "One Canonical List") or unfinished "(Coming Soon)" stubs to readers.'
  }
];

// Raw software/ontology identifiers prohibited anywhere in public content/
const PROSE_CODE_TOKEN_PATTERNS = [
  {
    pattern: /@bumps\/ontology/,
    reason: 'Strict IP Protection (Invisible Scaffolding): never reference @bumps/ontology in public content or UI components.'
  },
  {
    pattern: /\b(ONTOLOGY_TIERS|ONTOLOGY_RELATIONS|ONTOLOGY_CLASSES|CANONICAL_[A-Z0-9_]+|COMPASS_ITEM_[A-Z0-9_]+|BUMPSKILL_LENSES|GRAPH_LENS_PROJECTIONS|BUMPS_FIRST_PRINCIPLES|BUMPS_FRACTAL_WORK_MODEL|BUMPS_HOLON_SYSTEM_MODEL|BUMPS_BERG_MODEL|BUMPSCAPE_TOPOGRAPHY_MODEL|BUMPSTRATA_TEMPORAL_MODEL|DEBASE_PERSPECTIVE_MODEL|EXPLORATION_SIGHT_LENSES|SITUATIONAL_LEVERAGE_POINTS|OOSAWID_PRINCIPLE|PROBLEM_LEXICON_ALIASES|PUBLIC_DEBASE_[A-Z0-9_]+|BUMPS_BRAND_IDENTITY|SEVERITY_4D_META|DOMAIN_ICONS|ORGANIC_LIFECYCLE_ICONS|FRACTAL_WORK_LEVEL_ICONS|FOUR_D_IMPACT_ICONS|CONSENT_STANCE_META|POLIS_STANCE_META|PERSPECTIVE_REACTION_META|TRADES_PILLAR_ICONS|TRADE_OFFS_[A-Z0-9_]+|K_ANONYMITY_COHORT_FLOOR)\b/,
    reason: 'Invisible Scaffolding violation: raw ontology export identifier leaked into public content. Keep formal identifiers strictly private.'
  },
  {
    pattern: /\b(same_for_me|different_for_me|new_for_me|no_problem_perceived|BoundaryJudgement|falsificationCriteria|teaCommitment|TemporalSpan|EdgeVector|ObserverSpin|classRole|axisSemantics|containmentIntegrity|maintenanceLoad|placeBoundaryKind|branchState|trajectoryLabel|timeHorizon|epistemicConfidence|deceptionMarker|compassItemIds|tippingThreshold|federationOrigin|syncPosture|blockRationale|governanceRule|GraphPortability|DeceptionMarker|EpistemicConfidence|BumpsBergAnatomy|BumpstrataFrame|BumpValueSignal|organic_life|coupled_with|trade_off_with)\b/,
    reason: 'Invisible Scaffolding violation: raw schema/code token leaked into public content. Express in plain economic English.'
  }
];

// Regex to catch any 5-word sequence starting with B-U-M-P-S
const BUMPS_ACRONYM_REGEX = /\b(B[a-z]+)\s+(U[a-z]+)\s+(M[a-z]+)\s+(P[a-z]+)\s+(S[a-z]+)\b/gi;

let totalErrors = 0;
let totalWarnings = 0;
let filesChecked = 0;
const cognitiveAuditRows = [];

function getAllFiles(dir, extensions = ['.md', '.vue']) {
  let results = [];
  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    // Ignore .vitepress/dist, node_modules, and archive
    if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === 'archive' || entry.name === '.git') {
      continue;
    }
    if (entry.isDirectory()) {
      results = results.concat(getAllFiles(fullPath, extensions));
    } else if (extensions.some(ext => entry.name.endsWith(ext))) {
      results.push(fullPath);
    }
  }
  return results;
}

function checkFile(filePath) {
  filesChecked++;
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const relPath = path.relative(rootDir, filePath);

  // Check 0: Hard draft frontmatter gate (zero unreviewed draft pages in production builds)
  if (filePath.endsWith('.md')) {
    const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (fmMatch && /^\s*status:\s*draft\s*$/im.test(fmMatch[1])) {
      console.error(`❌ [DRAFT GATE] ${relPath}`);
      console.error('   Page is marked "status: draft" — requires explicit author review and promotion to "status: active" before building, committing, or deploying.\n');
      totalErrors++;
    }
  }

  // Check 0b: Strict "Zero BUMPS Thinking Before Part III" wall (content/01-* and content/02-*)
  if (filePath.endsWith('.md') && /^content\/0[12]-/.test(relPath)) {
    const PREMATURE_BUMPS_RULES = [
      /\b(BUMPONOMICS|BUMPSCAPES|Bumpstrata|BUMPSKILLS|SPARRING|WHO'S R-ARSED|R-ARSED|TRADE-OFFS|Proof-of-Problem|Dissolve to Solve|Visual Bump|BUMPS-Berg|States-of-Beings|bumps?)\b/i,
      /\b(4Ds|DEBASE|\+GIVE|GIVE|PESTEL)\b/
    ];
    for (let i = 0; i < lines.length; i++) {
      // Strip markdown link URLs so a link pointing forward to ../03-introducing-bumps-thinking/ doesn't trip prose checks
      const proseLine = lines[i].replace(/\]\([^)]+\)/g, ']');
      for (const regex of PREMATURE_BUMPS_RULES) {
        const m = proseLine.match(regex);
        if (m) {
          console.error(`❌ [PREMATURE BUMPS WALL] ${relPath}:${i + 1}`);
          console.error(`   Found BUMPS term "${m[0]}" inside Part I/II (strictly prohibited before Part III).`);
          console.error(`   Line content: "${lines[i].trim()}"\n`);
          totalErrors++;
        }
      }
    }
  }

  // Check 1: Blacklisted phrases
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const rule of BLACKLISTED_PATTERNS) {
      if (rule.pattern.test(line)) {
        console.error(`❌ [GOVERNANCE VIOLATION] ${relPath}:${i + 1}`);
        console.error(`   Found blacklisted pattern: ${rule.pattern}`);
        console.error(`   Reason: ${rule.reason}`);
        console.error(`   Line content: "${line.trim()}"\n`);
        totalErrors++;
      }
    }
  }

  // Check 2: Unauthorized B.U.M.P.S expansions
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let match;
    BUMPS_ACRONYM_REGEX.lastIndex = 0;
    while ((match = BUMPS_ACRONYM_REGEX.exec(line)) !== null) {
      const matchedPhrase = match[0];
      const isApproved = APPROVED_EXPANSIONS.some(approved => approved.test(matchedPhrase));
      
      // Filter out benign coincidences (e.g., standard prose that happens to start with b-u-m-p-s words)
      const isExplicitAcronymContext = /acronym|stands for|meaning of bumps|genesis of bumps|dual evolution/i.test(line) ||
        match[1].toLowerCase() === 'big' ||
        match[1].toLowerCase() === 'basic' ||
        match[1].toLowerCase() === 'blind';

      if (!isApproved && isExplicitAcronymContext) {
        console.error(`❌ [GOVERNANCE VIOLATION] ${relPath}:${i + 1}`);
        console.error(`   Unauthorized B.U.M.P.S expansion: "${matchedPhrase}"`);
        console.error(`   Approved expansions are:`);
        console.error(`   1. "BUMPS Big Unsolved Meaningful Problems worth Solving™"`);
        console.error(`   2. "Big UnTransformed Meaningful Problematic Situations™"\n`);
        totalErrors++;
      }
    }
  }

  // Check 3: Invisible Scaffolding — zero raw software/ontology code tokens anywhere in public content or Vue components
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const rule of PROSE_CODE_TOKEN_PATTERNS) {
      if (rule.pattern.test(line)) {
        console.error(`❌ [GOVERNANCE VIOLATION] ${relPath}:${i + 1}`);
        console.error(`   Found leaked code/ontology token: ${rule.pattern}`);
        console.error(`   Reason: ${rule.reason}`);
        console.error(`   Line content: "${line.trim()}"\n`);
        totalErrors++;
      }
    }
  }

  // Check 4: Cognitive Load & Separation of Concerns Audit (narrative book chapters)
  const isNarrativeChapter =
    /^content\/0[1-6]-/.test(relPath) &&
    relPath.endsWith('.md') &&
    !path.basename(relPath).startsWith('00-');

  if (isNarrativeChapter) {
    let body = content.replace(/^---[\s\S]*?---\n?/, '');
    body = body.replace(/```[\s\S]*?```/g, '');
    const bodyLines = body.split('\n');

    const h2Count = bodyLines.filter((l) => /^##\s+/.test(l)).length;

    let maxListRun = 0;
    let currentListRun = 0;
    for (const l of bodyLines) {
      if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        currentListRun++;
        if (currentListRun > maxListRun) maxListRun = currentListRun;
      } else if (l.trim() !== '') {
        currentListRun = 0;
      }
    }

    const plainWords = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/[#>*_`|\[\]()]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    let tableCount = 0;
    let inTable = false;
    for (const l of bodyLines) {
      const isTableRow = /^\s*\|.+\|\s*$/.test(l);
      if (isTableRow && !inTable) {
        tableCount++;
        inTable = true;
      } else if (!isTableRow) {
        inTable = false;
      }
    }

    const hasTemplateH2 = bodyLines.some((l) =>
      /^##\s+(The Situation & Problem|Existing Options Considered|Why .+ Earns? (Its|Their) Place)/i.test(l.trim())
    );

    const compoundHeadings = [];
    const rawLines = content.split('\n');
    rawLines.forEach((l, idx) => {
      if ((/^title:\s/.test(l) || /^#{1,3}\s/.test(l)) && /&/.test(l)) {
        compoundHeadings.push({ line: idx + 1, text: l.trim() });
      }
    });

    let maxParaWords = 0;
    let paraBuf = [];
    const proseSentences = [];
    const flushPara = () => {
      if (!paraBuf.length) return;
      const paraText = paraBuf.join(' ').trim();
      const w = paraText.split(/\s+/).filter(Boolean).length;
      if (w > maxParaWords) maxParaWords = w;
      const clean = paraText.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '');
      const sents = clean.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 4);
      proseSentences.push(...sents);
      paraBuf = [];
    };
    for (const l of bodyLines) {
      const t = l.trim();
      if (!t || /^#{1,6}\s/.test(t) || /^[-*]\s/.test(t) || /^\d+\.\s/.test(t) || t.startsWith('|') || t.startsWith('>') || t.startsWith('<') || t === '---') {
        flushPara();
      } else {
        paraBuf.push(t);
      }
    }
    flushPara();

    const avgSentWords = proseSentences.length
      ? Math.round(proseSentences.reduce((sum, s) => sum + s.split(/\s+/).filter(Boolean).length, 0) / proseSentences.length)
      : 0;

    const flags = [];
    if (h2Count > 7) {
      console.error(`❌ [COGNITIVE LOAD VIOLATION] ${relPath}: ${h2Count} top-level ## sections (hard max 7 — split concerns).`);
      totalErrors++;
      flags.push(`H2:${h2Count}❌`);
    } else if (h2Count > 5) {
      flags.push(`H2:${h2Count}⚠️`);
      totalWarnings++;
    }

    if (maxListRun > 7) {
      console.error(`❌ [COGNITIVE LOAD VIOLATION] ${relPath}: unbroken list has ${maxListRun} items (hard max 7 — group into triads or use a table).`);
      totalErrors++;
      flags.push(`List:${maxListRun}❌`);
    }

    const SURVEY_WORD_ALLOWLIST = new Set([
      'content/02-todays-economic-system/09-what-economics-has-already-tried.md', // 17-school historical survey
      'content/02-todays-economic-system/12-an-idealised-economic-system.md'     // 9-principle idealised design spec
    ]);

    const CATALOGUE_FORMAT_ALLOWLIST = new Set([
      'content/02-todays-economic-system/09-what-economics-has-already-tried.md' // 17-school structured catalogue
    ]);

    if (plainWords > 1100 && !SURVEY_WORD_ALLOWLIST.has(relPath)) {
      console.error(`❌ [CHAPTER TOO LONG] ${relPath}: ${plainWords} words (hard max 1,100w for narrative chapters — split or tighten).`);
      totalErrors++;
      flags.push(`Words:${plainWords}❌`);
    }

    // Section intro / hub pages (true orientation hubs bounded at 200–600 words)
    const SECTION_INTRO_PAGES = new Set([
      'content/02-todays-economic-system/02-parts-of-the-economic-system.md',
      'content/02-todays-economic-system/23-lessons-from-economics-and-history.md',
      'content/02-todays-economic-system/30-part-3-summary.md',
      'content/02-todays-economic-system/31b-taking-stock.md',
      'content/02-todays-economic-system/330-strategic-synthesis.md',
      'content/03-bumponomics/32-places.md',
      'content/03-bumponomics/36-visualising-problems.md',
      'content/04-possible-directions-and-transition/42-the-authors-compass.md',
      'content/05-seeing-it-in-motion/03-common-use-cases.md'
    ]);
    // Note: Key Points callouts are intentionally OPTIONAL on narrative chapters so chapters
    // can close on a resonant human line rather than a stamped 3-bullet slide-deck template.

    if (SECTION_INTRO_PAGES.has(relPath)) {
      if (plainWords < 200 || plainWords > 600) {
        console.error(`❌ [HUB WORD BAND] ${relPath}: ${plainWords} words (section intro/hub pages must sit within 200–600w).`);
        totalErrors++;
        flags.push(`HubWords:${plainWords}w❌`);
      }
    }

    // QA-2026-12-27-002: Human Developmental Editor Depth Floor & Bullet-Padding Gate (hard fail on all chapters)
    if (!SECTION_INTRO_PAGES.has(relPath)) {
      const listOrTableLines = bodyLines.filter((l) => /^\s*([-*]|\d+\.)\s+/.test(l) || /^\s*\|.+\|\s*$/.test(l));
      const listOrTableWords = listOrTableLines
        .join(' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[#>*_`|\[\]()]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
      const listPct = Math.round((listOrTableWords / Math.max(plainWords, 1)) * 100);

      if (plainWords < 550) {
        console.error(`❌ [THIN CHAPTER STUB] ${relPath}: only ${plainWords} words (hard min 550w for standalone narrative chapters — QA-2026-12-27-002).`);
        totalErrors++;
        flags.push(`Thin:${plainWords}w❌`);
      }

      if (listPct > 55 && !CATALOGUE_FORMAT_ALLOWLIST.has(relPath)) {
        console.error(`❌ [BULLET-HEAVY OUTLINE] ${relPath}: ${listPct}% of words are in lists/tables (hard max 55% for prose-first chapters — QA-2026-12-27-002).`);
        totalErrors++;
        flags.push(`ListPct:${listPct}%❌`);
      }
    }

    // QA-2026-12-27-003: Live Placeholder Detector for Active Chapters (hard fail)
    if (/>\s*\[!NOTE\][^\n]*Placeholder|\*\*To be added:\*\*/i.test(body)) {
      console.error(`❌ [LIVE PLACEHOLDER] ${relPath}: contains unfinished Placeholder / "To be added" box (QA-2026-12-27-003).`);
      totalErrors++;
      flags.push('Placeholder❌');
    }

    // QA-2026-12-27-006: Anti-AI / Anti-Consultant-Cushioning Voice Gate (hard fail)
    if (!SECTION_INTRO_PAGES.has(relPath)) {
      const proseWithoutTitle = bodyLines.filter((l) => !/^#\s+/.test(l)).join('\n');
      const emDashCount = (proseWithoutTitle.match(/ — /g) || []).length;
      const crutchCount = (proseWithoutTitle.match(/\b(quietly|cleanly|genuinely|crucially|terrain)\b|That brings us to\b/gi) || []).length;
      const ordinalChainCount = (proseWithoutTitle.match(/^(First|Second|Third|Fourth),/gm) || []).length;

      if (emDashCount > 4 && !CATALOGUE_FORMAT_ALLOWLIST.has(relPath)) {
        console.error(`❌ [AI EM-DASH SPAM] ${relPath}: ${emDashCount} spaced em-dashes (hard max 4 per chapter — QA-2026-12-27-006). Use full stops, commas, or colons.`);
        totalErrors++;
        flags.push(`EmDash:${emDashCount}❌`);
      }

      if (crutchCount > 3) {
        console.error(`❌ [CONSULTANT/AI CUSHIONING] ${relPath}: ${crutchCount} LLM/consultant crutch words (quietly/cleanly/genuinely/crucially/terrain/"That brings us to", hard max 3 — QA-2026-12-27-006).`);
        totalErrors++;
        flags.push(`Crutch:${crutchCount}❌`);
      }

      if (ordinalChainCount >= 3) {
        console.error(`❌ [AI ORDINAL CHAIN] ${relPath}: ${ordinalChainCount} mechanical "First,/Second,/Third," paragraph openers (hard max 2 — QA-2026-12-27-006).`);
        totalErrors++;
        flags.push(`OrdChain:${ordinalChainCount}❌`);
      }

      // QA-2026-12-27-007: Sentence-Rhythm & Bold-Bullet Spam Gate (hard fail)
      const boldBulletCount = (proseWithoutTitle.match(/^\s*[-*]\s+(?:<[^>]+>\s*)?\*\*[^*]+\*\*/gm) || []).length;
      const shortPunchySents = proseSentences.filter((s) => s.split(/\s+/).length <= 9).length;

      if (boldBulletCount > 5 && !CATALOGUE_FORMAT_ALLOWLIST.has(relPath)) {
        console.error(`❌ [BOLD-BULLET SPAM] ${relPath}: ${boldBulletCount} bold-lead-in bullets (hard max 5 — QA-2026-12-27-007). Write connected book prose.`);
        totalErrors++;
        flags.push(`BoldBul:${boldBulletCount}❌`);
      }

      if (plainWords >= 550 && shortPunchySents === 0) {
        console.error(`❌ [FLAT SENTENCE RHYTHM] ${relPath}: 0 short punchy sentences (<= 9 words — QA-2026-12-27-007). Mix short hits with fuller sentences.`);
        totalErrors++;
        flags.push('FlatRhythm❌');
      }

      // QA-2026-12-27-013: Scannability Gate — 4+ bold-lead-in paragraphs with 0 tables and 0 figures (hard fail)
      const hasFigureOrDiagram = /<figure\b|```mermaid/i.test(body);
      const boldLeadParas = (proseWithoutTitle.match(/^\*\*[^*\n]{2,45}\*\*\s+[a-z]/gm) || []).length;
      if (boldLeadParas >= 4 && tableCount === 0 && !hasFigureOrDiagram) {
        console.error(`❌ [SCANNABILITY WALL] ${relPath}: ${boldLeadParas} bold-lead-in prose paragraphs with 0 tables/figures (QA-2026-12-27-013). Add a crisp summary table or visual so readers can scan at a glance.`);
        totalErrors++;
        flags.push(`ScanWall:${boldLeadParas}❌`);
      }

      // QA-2026-12-27-014: Citation-Diet Cap — prevent academic name-dropping / literature-review drift (hard fail)
      const isHistoricalSurvey =
        relPath.endsWith('09-what-economics-has-already-tried.md') ||
        relPath.endsWith('11-economic-transformation-lessons-from-history.md');
      const inlineYearCites = (proseWithoutTitle.match(/\((?:[^()\n]{0,60})?\b(?:1[6-9]\d{2}|20[0-2]\d)\b[^()\n]{0,20}\)/g) || []).length;
      if (!isHistoricalSurvey && inlineYearCites > 6) {
        console.error(`❌ [CITATION SPAM] ${relPath}: ${inlineYearCites} inline year-citations (hard max 6 on narrative chapters — QA-2026-12-27-014). Lead with original argument; keep 2–5 load-bearing anchors and move wider lineage to foundations.md.`);
        totalErrors++;
        flags.push(`CiteSpam:${inlineYearCites}❌`);
      }
    }

    if (maxParaWords > 80) {
      console.error(`❌ [PARAGRAPH TOO LONG] ${relPath}: max paragraph is ${maxParaWords}w (hard max 80w). Break into shorter paragraphs.`);
      totalErrors++;
      flags.push(`Para:${maxParaWords}w❌`);
    }

    if (tableCount > 1) {
      console.error(`❌ [TOO MANY TABLES] ${relPath}: ${tableCount} markdown tables (hard max 1 per chapter).`);
      totalErrors++;
      flags.push(`Tables:${tableCount}❌`);
    }

    if (avgSentWords > 26) {
      console.error(`❌ [SENTENCES TOO LONG] ${relPath}: average sentence length is ${avgSentWords}w (hard max 26w).`);
      totalErrors++;
      flags.push(`AvgSent:${avgSentWords}w❌`);
    }

    if (hasTemplateH2) {
      console.error(`❌ [TEMPLATE H2] ${relPath}: uses banned robotic textbook template H2 heading.`);
      totalErrors++;
      flags.push('TemplateH2❌');
    }

    if (compoundHeadings.length > 0) {
      for (const ch of compoundHeadings) {
        console.error(`❌ [COMPOUND HEADING] ${relPath}:${ch.line}: "&" is banned in titles and headings — use one clean concept per heading (${ch.text})`);
        totalErrors++;
      }
      flags.push(`AmpH:${compoundHeadings.length}❌`);
    }

    cognitiveAuditRows.push({
      file: relPath.replace(/^content\//, ''),
      h2Count,
      maxListRun,
      plainWords,
      maxParaWords,
      tableCount,
      avgSentWords,
      status: flags.length ? flags.join(' ') : 'OK'
    });
  }

  // Check 4b: Endmatter Voice & Heading Parity Gate (QA-2026-12-27-016)
  const isEndmatterPage =
    relPath === 'content/conclusion.md' ||
    (/^content\/next-steps\/.+\.md$/.test(relPath) && !relPath.endsWith('/index.md'));

  if (isEndmatterPage) {
    let endBody = content.replace(/^---[\s\S]*?---\n?/, '');
    endBody = endBody.replace(/```[\s\S]*?```/g, '').replace(/<style[\s\S]*?<\/style>/gi, '');
    const endLines = endBody.split('\n');
    const rawEndLines = content.split('\n');

    rawEndLines.forEach((l, idx) => {
      if ((/^title:\s/.test(l) || /^#{1,3}\s/.test(l)) && /&/.test(l)) {
        console.error(`❌ [COMPOUND HEADING — ENDMATTER] ${relPath}:${idx + 1}: "&" is banned in titles and headings (QA-2026-12-27-016) (${l.trim()})`);
        totalErrors++;
      }
    });

    const endProseWithoutTitle = endLines.filter((l) => !/^#\s+/.test(l)).join('\n');
    const endEmDashCount = (endProseWithoutTitle.match(/ — /g) || []).length;
    const endCrutchCount = (endProseWithoutTitle.match(/\b(quietly|cleanly|genuinely|crucially|terrain)\b|That brings us to\b/gi) || []).length;

    if (endEmDashCount > 4) {
      console.error(`❌ [AI EM-DASH SPAM — ENDMATTER] ${relPath}: ${endEmDashCount} spaced em-dashes (hard max 4 — QA-2026-12-27-016). Use full stops, commas, or colons.`);
      totalErrors++;
    }
    if (endCrutchCount > 3) {
      console.error(`❌ [CONSULTANT/AI CUSHIONING — ENDMATTER] ${relPath}: ${endCrutchCount} LLM/consultant crutch words (hard max 3 — QA-2026-12-27-016).`);
      totalErrors++;
    }
  }
}

console.log('🛡️  Running BUMPOnomics AI Governance Verification...\n');

const filesToInspect = getAllFiles(contentDir);

// Check 0: Strictly ban private W3C ontology artifacts (.ttl, .jsonld) anywhere in content/
const forbiddenPrivateArtifacts = getAllFiles(contentDir, ['.ttl', '.jsonld']);
for (const forbiddenPath of forbiddenPrivateArtifacts) {
  console.error(`❌ [IP PROTECTION VIOLATION] ${path.relative(rootDir, forbiddenPath)}`);
  console.error('   Private W3C ontology artifact (.ttl / .jsonld) must never be published in content/.\n');
  totalErrors++;
}

// Check 0b: Rule 42 Clauses 42.5, 42.6 & 42.7 in governance directives
for (const govRel of ['.agents/AGENTS.md', 'AGENTS.md']) {
  const govPath = path.join(rootDir, govRel);
  const govTxt = fs.existsSync(govPath) ? fs.readFileSync(govPath, 'utf8') : '';
  for (const clause of [
    'Clause 42.5 — Atomic One-ID-Per-Finding Law',
    'Clause 42.6 — Mandatory QA Root-Cause Ledger',
    'Clause 42.7 — Mandatory Done vs. Not-Done Completeness Disclosure Law',
  'Clause 42.8 — No Silent Workarounds',
  ]) {
    if (!govTxt.includes(clause)) {
      console.error(`❌ [RULE 42 DRIFT] ${govRel} is missing "${clause}".\n`);
      totalErrors++;
    }
  }
}

for (const file of filesToInspect) {
  checkFile(file);
}

// Check 5: Internal Link Integrity, Anchor-Slug Parity & Chapter-Number Parity Audit (QA-2026-12-18-006 + QA-2026-12-27-015 + QA-2026-12-27-017)
const mdFiles = filesToInspect.filter((f) => f.endsWith('.md'));
const chapterNumByPath = new Map();
const validChapterNums = new Set();
const headingSlugsByPath = new Map();

function slugifyHeading(raw) {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`®™©]/g, '')
    .replace(/&amp;/g, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/[\s-]+/g, '-');
}

for (const f of mdFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  const abs = path.resolve(f);
  const tm = txt.match(/^title:\s*"(\d+(?:\.\d+)+)\s+/m);
  if (tm) {
    chapterNumByPath.set(abs, tm[1]);
    validChapterNums.add(tm[1]);
  }
  const slugs = new Set();
  for (const line of txt.split('\n')) {
    const hm = line.match(/^#{1,6}\s+(.+)$/);
    if (hm) slugs.add(slugifyHeading(hm[1]));
  }
  headingSlugsByPath.set(abs, slugs);
}
for (const f of mdFiles) {
  const relPath = path.relative(rootDir, f);
  const txt = fs.readFileSync(f, 'utf8');
  const isChangelog = path.basename(f) === 'changelog.md';
  const linkRe = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lm;
  while ((lm = linkRe.exec(txt)) !== null) {
    const label = lm[1].replace(/\*\*/g, '').trim();
    const href = lm[2].trim();
    if (!href || /^(https?:|mailto:|#)/.test(href)) continue;
    const [rawPath, rawFragment] = href.split('#');
    const cleanHref = rawPath.replace(/\.html$/, '').replace(/\.md$/, '');
    if (!cleanHref) continue;
    const target = cleanHref.startsWith('/')
      ? (cleanHref === '/' ? path.join(contentDir, 'index.md') : path.join(contentDir, cleanHref.slice(1) + '.md'))
      : path.resolve(path.dirname(f), cleanHref + '.md');
    if (!fs.existsSync(target)) {
      console.error(`❌ [BROKEN INTERNAL LINK] ${relPath}`);
      console.error(`   Link "[${label}](${href})" does not resolve to an existing file.\n`);
      totalErrors++;
      continue;
    }
    // QA-2026-12-27-017: Verify #fragment anchor matches a real heading slug in the target file
    if (rawFragment && !isChangelog) {
      const targetSlugs = headingSlugsByPath.get(path.resolve(target));
      if (targetSlugs && !targetSlugs.has(rawFragment.toLowerCase())) {
        console.error(`❌ [BROKEN ANCHOR LINK] ${relPath}`);
        console.error(`   Link "[${label}](${href})" references missing heading anchor "#${rawFragment}" in "${path.relative(rootDir, target)}" (QA-2026-12-27-017).\n`);
        totalErrors++;
      }
    }
    if (!isChangelog) {
      const labelNumM = label.match(/^(?:Chapter\s+|Ch\.\s+)?(\d+(?:\.\d+)+)\b/);
      const targetNum = chapterNumByPath.get(path.resolve(target));
      if (labelNumM && targetNum && labelNumM[1] !== targetNum) {
        console.error(`❌ [CHAPTER NUMBER DRIFT] ${relPath}`);
        console.error(`   Link label cites "${labelNumM[1]}" ("${label}"), but target "${path.relative(rootDir, target)}" is titled "${targetNum}".\n`);
        totalErrors++;
      }
    }
  }

  // Check 6: Retired & Non-Existent Prose Chapter-Number Validator (QA-2026-12-18-001 + QA-2026-12-27-015)
  if (!isChangelog) {
    const retiredChRe = /(?:`|\bChapters?\s+|\bCh\.\s+|\()(3\.(?:[4-9]|1[0-7])|4\.5\.3|6\.[1-5])(?=[`)\s,–—-])/g;
    let rm;
    while ((rm = retiredChRe.exec(txt)) !== null) {
      console.error(`❌ [RETIRED CHAPTER REF] ${relPath}`);
      console.error(`   Cites retired chapter number "${rm[1]}". Update to current Part IV/V numbering.\n`);
      totalErrors++;
    }

    // QA-2026-12-27-015: Validate every plain-text "Chapter X.Y[.Z]" / "Ch. X.Y" / "covered in X.Y" ref against live titles
    const strippedForChScan = txt.replace(/```[\s\S]*?```/g, '').replace(/\]\([^)]+\)/g, ']');
    const proseChRe = /\b(?:Chapters?|Ch\.|covered in)\s+(\d+(?:\.\d+)+)\b/g;
    let pcm;
    while ((pcm = proseChRe.exec(strippedForChScan)) !== null) {
      const num = pcm[1];
      if (!validChapterNums.has(num)) {
        console.error(`❌ [STALE PROSE CHAPTER REF] ${relPath}`);
        console.error(`   Plain-text reference cites "Chapter ${num}" which does not match any live chapter title (QA-2026-12-27-015).\n`);
        totalErrors++;
      }
    }

    // Also guard against stale "Part VI" references in the 5-Part Edition
    if (/\bPart VI\b/.test(strippedForChScan)) {
      console.error(`❌ [STALE PART VI REF] ${relPath}`);
      console.error('   Cites retired "Part VI" — the book is now a 5-Part Edition (QA-2026-12-27-015).\n');
      totalErrors++;
    }
  }
}

if (cognitiveAuditRows.length) {
  console.log('🧠 Cognitive Load & Readability Audit (Narrative Chapters):');
  console.log('   Limits: H2 ≤ 5 (fail > 7) | List ≤ 7 | Words ≤ 1100 | MaxPara ≤ 80w | Tables ≤ 1 | AvgSent ≤ 26w | Zero TemplateH2\n');
  for (const r of cognitiveAuditRows.sort((a, b) => a.file.localeCompare(b.file))) {
    const padFile = r.file.padEnd(64);
    console.log(`   ${padFile} H2:${String(r.h2Count).padStart(2)}  Tbl:${r.tableCount}  Words:${String(r.plainWords).padStart(4)}  Para:${String(r.maxParaWords).padStart(3)}w  Sent:${String(r.avgSentWords).padStart(2)}w  [${r.status}]`);
  }
  console.log('');
}

if (totalErrors > 0) {
  console.error(`\n🚨 Governance check FAILED with ${totalErrors} violation(s) across ${filesChecked} files.`);
  console.error('AI agents must correct these non-canonical terms before proceeding.\n');
  process.exit(1);
} else {
  const warnNote = totalWarnings > 0 ? ` (${totalWarnings} cognitive-load warning(s) to review)` : '';
  console.log(`✅ Governance check PASSED! All ${filesChecked} files conform to canonical BUMPS directives.${warnNote}\n`);
  process.exit(0);
}

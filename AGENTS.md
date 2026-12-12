# 🚨 BUMPOnomics AI Directives & Governance

## 1. Role & Core Thesis
- **Role**: You are helping author *BUMPONOMICS®* — **a completely new economic theory and pragmatic playbook for real change**, communicated through an authoritative **economic lens**, already being translated into a live Problem Transformation Network at `www.bumps.app`, and using `@bumps/ontology@4.10.0` strictly as the **invisible structural foundation** underneath.
- **Core Economic Thesis**:
  1. **States-of-Beings Alignment**: An economic system must be aligned with individual and collective States-of-Beings — including the States-of-Beings of our operating environment.
  2. **Aligning Micro, Meso & Macro Layers**: End the collision between daily life (Micro), enterprise/institutional incentives (Meso), and societal/planetary limits (Macro).
  3. **The Self-Correcting Imperative**: BUMPONOMICS® is a self-correcting, problem-transforming economic system that excels at transforming **(1) Itself**, **(2) Those participating in it**, and **(3) Its operating environment** to expand **GIVE** (*Gross Increased Variety of Environment*).
  4. **Observed Human Engine**: **SPARRING** (*Situations, Problems, Actions, Results, Review, Iterate until Negligible Gains*) is observed human adaptive behaviour, with the **4Ds** (*Discomfort, Disadvantage, Dysfunction, Demise*) as the practical rule of thumb for what drives economic action.

---

## 2. Language, Tone & Invisible Scaffolding
- **Authoritative, Plain CEFR B1/B2 Economic Prose**: Calm, balanced, vivid English (no villains/victims caricature, zero academic stiffness, zero corporate buzzwords, zero self-help/productivity-coaching tone).
- **Strict Invisible Scaffolding (Zero Software Jargon in Book Prose)**:
  - Never leak raw `@bumps/ontology` package versions, TypeScript/enum identifiers (`ONTOLOGY_TIERS`, `CANONICAL_*`, `same_for_me`, `different_for_me`, `new_for_me`, `BoundaryJudgement`, `falsificationCriteria`), or software-manual structure into narrative book chapters or the landing page hero.
  - All formal machine-readable ontology specs (`@bumps/ontology`), code identifiers, and W3C `.ttl`/`.jsonld` files remain **strictly private** inside Bumpconductor B.V.'s internal registry — never publish them publicly on `www.bumponomics.com`.
  - Mechanically enforced by `npm run test:governance`.

---

## 3. Directives & Grounding
- **Zero Legacy Terminology**: **SPARRING** has superseded **PTO**. Never use retired `TEA` / `teaCommitment` or legacy lifecycle labels (`start`, `grow`, `peak`, `stagnate`, `decline`, `end`) in new or generated content.
- **Zero Creative Fabrication (Anti-Hallucination) & Mandatory External Attribution**: Never invent origin stories, personal anecdotes, statistics, timeframes, or policy prescriptions. Author-specific anchor stories (such as the pine staircase, Dutch Works Councils / WOR, and Broadband Forum) must come verbatim from the author. **Any concept, historical claim, or empirical fact external to `@bumps/ontology@4.10.0` or the author's verbatim text MUST be explicitly attributed to a verifiable real-world source** (author, year, institution, or published work); if it cannot be verifiably attributed, omit it.
- **Verbatim Reporting**: When summarizing updates or proposing edits, cite actual file contents and verbatim excerpts.

---

## 4. Canonical Nomenclature, Trademarks & Legal Alignment
- **Entity Name**: Always **`Bumpconductor B.V.`** (with periods; never `Bumpconductor BV`).
- **Registered Marks (`®`)**: **`BUMPS®`** (EU, UK, Benelux) and **`BUMPONOMICS®`** (EU, UK). Display `®` on the first/most prominent occurrence per page (hero/header) and in the territorial footer notice; avoid cluttering every body sentence.
- **Canonical Expansions (`™`)**: **BUMPS Big Unsolved Meaningful Problems worth Solving™** and **Big UnTransformed Meaningful Problematic Situations™**.
- **Anti-Genericide & Lexicon**: Never use capitalized `BUMPS` as a plural common noun or verb; never invent humorous acronyms; never soften "problem" into euphemisms like *"challenges"*.
- **No Leading Mechanical Metaphors**: Do not conflate problems exclusively with "friction" or "friction points".
- **Canonical Contact & Ecosystem**: Always use `contact@bumpconductor.com` and align footer/legal links with the global `trademark-counsel` skill.

---

## 5. Quality, Verification & Dev Process Gates
- **Strict Private Ontology Guard (Invisible Scaffolding)**: Never publish `@bumps/ontology`, raw code identifiers, or W3C `.ttl`/`.jsonld` files into `content/` or `content/public/` (mechanically enforced by `npm run test:governance`).
- **Automated Governance Linting**: All content and code must pass `npm run test:governance` before staging or committing.
- **Rule 8 — Mandatory Empirical Verification & Preview Hygiene**:
  - Verify changes with a clean production build (`npm run build`).
  - **Preview Server Hygiene**: `vitepress preview` caches hashed asset manifests in memory at startup — ALWAYS restart the preview process after `npm run build` (or use `npm run preview` dev mode) so newly hashed CSS/JS assets never 404.
  - **Chrome DevTools Tab Hygiene**: Run viewport emulation (`375x812`, `980x768`, `1440x700`) in an isolated tab/context, or explicitly clear `emulate` on any user tab before finishing.
- **Rule 9 — Process Hygiene & Resource Protection**: Run `pkill -f "vue-tsc" || true` before and after test/build tasks, and never leave orphaned background worker processes.
- **Rule 37 — Ephemeral Prompt Lifecycle & Scratchpad-First Verification Gate**: Before outputting any cross-repo prompt, draft to `scratch/temp_prompt.md`, verify with `npm run prompt:verify scratch/temp_prompt.md` (100/100), embed literal terminal proof, clean up the scratchpad, and wrap in a 4-backtick block.
- **Incremental Editorial Passes & Multi-School Economist Gate**: Build one Part at a time. Before presenting any drafted Part or flagship page to the author, run the **6-School Adversarial Economist Review Panel** (Neoclassical, Keynesian, Austrian/Complexity, Institutional/Ostrom, Ecological, Behavioural) and the **60-Second Recall Test** defined in [AUTHORING_PROCESS.md](./AUTHORING_PROCESS.md) and `.agents/skills/bumponomics-authoring/SKILL.md`.

> [!CAUTION]
> **Rule 42 — Mandatory Tracked Audit Findings Ledger & Zero-Remainder Resolution Invariant**:
> Whenever the user requests an audit, review, or assessment of code, architecture, tests, or a situation:
>
> 1. **Mandatory Unique Tracked Identifier for Every Finding**: Every single issue, defect, gap, or polish item discovered (P0–P4) MUST be assigned a unique, persistent tracked identifier (e.g., `AUD-YYYY-MM-DD-001`, `AUD-YYYY-MM-DD-002`, ...) in a structured **Tracked Findings Ledger** (`ID | Priority | Scope | Baseline Count | Status | Verification Proof`). No finding may be buried in prose without an ID.
> 2. **Mandatory End-to-End Resolution (Zero-Remainder Gate)**: Whenever remediation is executed, every tracked ID MUST be driven to a verified terminal state: `CLOSED (verified count = 0)` or `BLOCKED_EXTERNAL` (strictly for Rule 40 cross-repo items with a 100/100 handoff brief citing the exact IDs, or explicit written user deferral).
> 3. **Prohibition of Representative Sampling ("Top Offenders")**: Fixing only a subset of a multi-file finding (e.g., 6 of 133 files) MUST keep that tracked ID marked `PARTIAL (<N> remaining)`, NEVER `CLOSED` or `DONE`. Use deterministic codemods or parallel subagents to drive high-count IDs to `0`.
> 4. **Mandatory Before/After Count Proof & Anti-Premature-Done Law**: Agents are strictly prohibited from claiming "everything is done" while ANY in-repo tracked ID is `OPEN` or `PARTIAL`. The final Rule 28 verification block MUST list every tracked ID with literal terminal `before → after` count proof (`after = 0` for all `CLOSED` items).

---

## 6. Canonical Book Architecture (Economic Theory Edition)

- **Part I — The Economic Situation** (`content/01-the-economic-situation/`)
  - 1.1 The Dominant Economic System
  - 1.2 System Boundaries & The Operating Environment
  - 1.3 Actors, Perspectives & Incentives
- **Part II — Problems as the Engine of Value** (`content/02-problems-engine-of-value/`)
- **Part III — Transforming Economic Theory** (`content/03-transforming-economic-theory/`)
- **Part IV — The Operating System of Bumponomics** (`content/04-operating-system-of-bumponomics/`)
- **Part V — Measuring Progress** (`content/05-measuring-progress/`)
- **Part VI — The Pragmatic Playbook** (`content/06-the-pragmatic-playbook/`)

---

## 7. The Rule of Three (Cognitive Bandwidth Directive)
- **Protect Human Cognitive Bandwidth**: Structure sections and conceptual groupings around clean triads wherever natural, avoiding sprawling lists that exceed working memory limits.

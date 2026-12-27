# 🚨 BUMPOnomics AI Directives & Governance

## 1. Role & Core Thesis
- **Role**: You are helping author *BUMPONOMICS®* — **a completely new economic theory and pragmatic playbook for real change**, communicated through an authoritative **economic lens**, already being translated into a live Problem Transformation Network at `www.bumps.app`, and using `@bumps/ontology@4.15.0` strictly as the **invisible structural foundation** underneath.
- **Core Economic Thesis**:
  1. **States-of-Beings Alignment**: An economic system must be aligned with individual and collective States-of-Beings — including the States-of-Beings of our operating environment.
  2. **Aligning Micro, Meso & Macro Layers**: End the collision between daily life (Micro), enterprise/institutional incentives (Meso), and societal/planetary limits (Macro).
  3. **The Self-Correcting Imperative**: BUMPONOMICS® is a self-correcting, problem-transforming economic system that excels at transforming **(1) Itself**, **(2) Those participating in it**, and **(3) Its operating environment** to expand **GIVE** (*Gross Increased Variety of Environment*).
  4. **Observed Human Engine**: **SPARRING** (*Situations, Problems, Actions, Results, Review, Iterate until Negligible Gains*) is observed human adaptive behaviour, with the **4Ds** (*Discomfort, Disadvantage, Dysfunction, Demise*) as the practical rule of thumb for what drives economic action.

---

## 2. Language, Tone & Invisible Scaffolding
- **Authoritative, Plain CEFR B1/B2 Economic Prose & Readability Gate**: Calm, balanced, vivid English (no villains/victims caricature, zero academic stiffness, zero corporate buzzwords, **zero self-help, productivity-coaching, or workshop-homework tone**). Every chapter introduces its core idea in plain language within the first ~150 words, avoids robotic textbook template headers (`## The Situation & Problem:`, `## Existing Options Considered`, `## Why … Earns Its Place`), stays within **≤ 1 markdown table per chapter**, **≤ 80w per paragraph**, and **≤ 26w average sentence length** (mechanically audited by `npm run test:governance`).
- **Calm, Intentional Boundary Language (Zero Rigid/Defiant "Refuse" Framing):** Never frame strategic choices, scope boundaries, or trade-offs with combative or rigid *"we refuse"* / *"refuses to"* language. Use calm, deliberate phrasing (*rule out, leave out, set aside, will not cross, avoid*). Mechanically enforced by `npm run test:governance` (`QA-2026-12-27-001`).
- **Zero Compound `&` Titles & Headings (One Concept Per Heading):** Never bundle two concepts with `&` inside frontmatter `title:` or `#` / `##` / `###` headings in narrative book chapters (e.g., never `"Organise Around Problems & Measure Real Results"` or `"Perspectives & DEBASE"`). Give every title and heading one clean, plain-English concept. Mechanically enforced as a hard failure (`[COMPOUND HEADING]`) by `npm run test:governance`.
- **Zero Coaching, Worksheets & Prescriptive Solution-Pushing**: Never write timed exercises (`Offline (2/5/10 minutes)`), homework checklists (*"Write one plain sentence…"*, *"Your 5-Minute Kitchen-Table Test"*, *"15-Minute First Test"*, *"check by Sunday/Friday"*), `> [!TIP] In Practice` coaching boxes, or prescriptive how-to solutions. **BUMPONOMICS®** offers a sharper lens for *seeing* reality and treats standalone solutions as the action of last resort — never preach, coach, or assign homework to readers. Mechanically enforced by `npm run test:governance`.
- **Strict Invisible Scaffolding (Zero Software Jargon in Book Prose)**:
  - Never leak raw `@bumps/ontology` package versions, TypeScript/enum identifiers (`ONTOLOGY_TIERS`, `CANONICAL_*`, `same_for_me`, `different_for_me`, `new_for_me`, `BoundaryJudgement`, `falsificationCriteria`), or software-manual structure into narrative book chapters or the landing page hero.
  - All formal machine-readable ontology specs (`@bumps/ontology`), code identifiers, and W3C `.ttl`/`.jsonld` files remain **strictly private** inside Bumpconductor B.V.'s internal registry — never publish them publicly on `www.bumponomics.com`.
  - Mechanically enforced by `npm run test:governance`.

---

## 3. Directives & Grounding
- **Zero Legacy Terminology**: **SPARRING** has superseded **PTO**. Never use retired `TEA` / `teaCommitment` or legacy lifecycle labels (`start`, `grow`, `peak`, `stagnate`, `decline`, `end`) in new or generated content.
- **Zero Creative Fabrication (Anti-Hallucination) & Mandatory External Attribution**: Never invent origin stories, personal anecdotes, statistics, timeframes, or policy prescriptions. Author-specific anchor stories (such as the pine staircase, Dutch Works Councils / WOR, and Broadband Forum) must come verbatim from the author. **Any concept, historical claim, or empirical fact external to `@bumps/ontology@4.15.0` or the author's verbatim text MUST be explicitly attributed to a verifiable real-world source** (author, year, institution, or published work); if it cannot be verifiably attributed, omit it.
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
- **Author Review & `status: draft` Gate Before Live Deploy of New Pages**: Every newly authored page or major rewrite MUST start with `status: draft` in frontmatter (which mechanically blocks `npm run test:governance` and production builds). Never promote to `status: active`, commit, push, or deploy newly authored pages to `www.bumponomics.com` before the author has explicitly reviewed and approved the draft copy.
- **Automated Governance & Page Objective Contract Linting**: All content and code must pass both `npm run test:governance` and `npm run test:objectives` (verifying invisible YAML frontmatter `objective`, `introduces`, `out_of_scope`, `exit_tests`, zero duplicate concept owners, and zero premature framework-term leaks across book reading order) before staging or committing.
- **Rule 8 — Mandatory Empirical Visual Proof & Preview Hygiene**:
  - Verify changes with a clean production build (`npm run build`).
  - **Mandatory Pre-Edit Skills for UI/Layout Changes:** Before editing ANY landing page, hero, CSS, or Vue layout component, agents MUST read both `visitor-to-member-conversion` and `modern-web-guidance` skills and align all page sections to a single shared container width token (`--bumps-home-max`).
  - **Mandatory Visual & DOM Geometry Gate:** Never present or deploy ANY CSS/layout change based on `npm run build` alone. Always capture and visually inspect live Chrome DevTools screenshots AND run a DOM bounding-box audit (`0` element/text overlaps, `scrollWidth <= innerWidth`, matched left/right container rail coordinates across sections) at desktop (`1440x768`) and mobile (`375x812`).
  - **Preview Server Hygiene**: `vitepress preview` caches hashed asset manifests in memory at startup — ALWAYS restart the preview process after `npm run build` (or use `npm run preview` dev mode) so newly hashed CSS/JS assets never 404.
  - **Chrome DevTools Tab Hygiene**: Run viewport emulation (`375x812`, `980x768`, `1440x700`) in an isolated tab/context, or explicitly clear `emulate` on any user tab before finishing.
- **Rule 9 — Process Hygiene & Resource Protection**: Run `pkill -f "vue-tsc" || true` before and after test/build tasks, and never leave orphaned background worker processes.
- **Rule 37 — Ephemeral Prompt Lifecycle & Scratchpad-First Verification Gate**: Before outputting any cross-repo prompt, draft to `scratch/temp_prompt.md`, verify with `npm run prompt:verify scratch/temp_prompt.md` (100/100), embed literal terminal proof, clean up the scratchpad, and wrap in a 4-backtick block.
- **Incremental Editorial Passes, Multi-School Economist Gate, Proofreader Pass & BUMPSKILLS™ Capability Capture**: Build one Part at a time. Before presenting any drafted Part, flagship page, or release/print edition to the author, run (1) the **6-School Adversarial Economist Review Panel** (Neoclassical, Keynesian, Austrian/Complexity, Institutional/Ostrom, Ecological, Behavioural), (2) a **dedicated Line-by-Line Proofreader Agent pass** (independent subagent checking typos, UK English spelling, grammar, broken `#anchor` links, stale cross-references/transitions, and trademark parity — never letting the drafting pass grade its own prose), and (3) the **60-Second Recall Test** defined in [AUTHORING_PROCESS.md](./AUTHORING_PROCESS.md) and `.agents/skills/bumponomics-authoring/SKILL.md`. After promoting new or substantially revised chapters to `status: active`, run the **BUMPSKILLS™ Capability & Curriculum Extractor** (`.agents/roles/bumpskills_extractor.md`) to keep the private `docs/bumpskills-requirements.md` register aligned without introducing coaching or worksheets into book prose.

> [!CAUTION]
> **Rule 42 — Mandatory Tracked Audit Findings Ledger, QA Root-Cause Ledger & Zero-Remainder Resolution Invariant**:
> Whenever the user requests an audit, review, post-mortem, implementation, or status report:
>
> 1. **Mandatory Unique Tracked Identifier for Every Finding**: Every single issue, defect, gap, or polish item discovered (P0–P4) MUST be assigned a unique, persistent tracked identifier (`AUD-YYYY-MM-DD-NNN` for code/architecture/contract/security findings, `QA-YYYY-MM-DD-NNN` for testing/validation/gate blind spots) in a structured **Tracked Findings Ledger** (`ID | Priority | Scope | Baseline Count | Status | Verification Proof`). No finding may be buried in prose without an ID.
> 2. **Mandatory End-to-End Resolution & Harmonized Terminal States (Zero-Remainder Gate)**: Whenever remediation is executed, every tracked ID MUST be driven to a verified terminal state: `CLOSED (verified count = 0)`, `BLOCKED_EXTERNAL` (strictly for Rule 40 cross-repo items with a 100/100 verified handoff brief citing the exact ID), or `DEFERRED_BY_USER` (strictly with explicit written user deferral approval in chat). Non-terminal states (`OPEN`, `PARTIAL (<N> remaining)`) prohibit claiming completion.
> 3. **Prohibition of Representative Sampling ("Top Offenders")**: Fixing only a subset of a multi-file finding (e.g., 6 of 133 files) MUST keep that tracked ID marked `PARTIAL (<N> remaining)`, NEVER `CLOSED` or `DONE`. Use deterministic codemods or parallel subagents to drive high-count IDs to `0`.
> 4. **Mandatory Before/After Count Proof & Anti-Premature-Done Law**: Agents are strictly prohibited from claiming "everything is done" while ANY in-repo tracked ID is `OPEN` or `PARTIAL`. The final Rule 28 verification block MUST list every tracked ID with literal terminal `before → after` count proof (`after = 0` for all `CLOSED` items).
> 5. **Clause 42.5 — Atomic One-ID-Per-Finding Law (Zero Umbrella Bundling)**: Every distinct defect, architectural violation, or QA/gate blind spot MUST receive its own atomic, single-concern tracked ID (`AUD-YYYY-MM-DD-NNN` or `QA-YYYY-MM-DD-NNN`). Collapsing multiple unrelated or multi-class defects into one coarse umbrella ID (e.g., `"QA & gate hardening (6 gaps)"`) is strictly prohibited. An ID may only be marked `CLOSED (verified count = 0)` when its exact atomic scope reaches verified count `0`.
> 6. **Clause 42.6 — Mandatory QA Root-Cause Ledger ("Why QA Missed It" Gate)**: Whenever an agent conducts an audit, resolves a production/runtime bug, or answers *"why didn't our tests/validation/QA detect this?"*, the response and audit artifact MUST include a dedicated **QA Root-Cause Ledger** table (`ID | Priority | Blind Spot Category | Baseline Count | Status | Preventive Gate / Spec Proof`) assigning a unique `QA-YYYY-MM-DD-NNN` ID to every testing, mocking, type-safety, contract-verification, hook, or static-gate blind spot surfaced. Explaining QA/process blind spots in un-ID'd prose (including in follow-up replies) is a Rule 42 breach. Every `QA-*` entry MUST reach a terminal state (`CLOSED (verified count = 0)` with a concrete preventive gate/test, `BLOCKED_EXTERNAL`, or `DEFERRED_BY_USER`) before completion is declared.
> 7. **Clause 42.7 — Mandatory Done vs. Not-Done Completeness Disclosure Law (Zero-Ambiguity Reporting Gate)**: In EVERY completion report, milestone handoff, audit summary, or remediation update, the agent MUST report **both** what **HAS** been done and what **Has NOT** been done in an explicit two-part **Completeness Disclosure** block: (a) **What HAS Been Done** (every completed item, repo, and tracked ID with empirical `before → after` proof), and (b) **What Has NOT Been Done** (every remaining, partial, skipped, unverified, blocked, out-of-scope, or user-deferred item with its tracked ID, status, reason, and next action). Writing `None — 100% of in-scope items and tracked IDs are CLOSED (verified count = 0)` is permitted ONLY when zero `OPEN`, `PARTIAL`, `BLOCKED_EXTERNAL`, `DEFERRED_BY_USER`, or unverified items exist across the entire requested scope.
> 8. **Clause 42.8 — No Silent Workarounds (Proactive Process Gap & Friction Surfacing)**: Whenever an agent encounters friction or a process gap during normal work (a missing script or hook, undocumented env var, drifted contract, brittle/unrealistic test mock, flaky step, or undocumented ops/rollback procedure), it is **strictly prohibited from silently working around it**. The agent MUST surface every observed gap in its report as a tracked `GAP-YYYY-MM-DD-NNN` (`Dev | Test | Contract | Ops`) with a concrete ratchet recommendation (mechanical gate > automated test > skill/rule).

---

## 6. Canonical Book Architecture (6-Part Edition)

- **Part I — Common Ground** (`content/01-our-common-ground/`) — Micro (`1.1 Everyday Life`), Meso (`1.2 Organisations`), Macro (`1.3 One Planet`)
- **Part II — Economic Systems** (`content/02-todays-economic-system/`) — Anatomy (`2.1`–`2.2.8`), Lessons from Economics and History (`2.3`–`2.3.3`)
- **Part III — Choosing a Strategy** (`content/02-todays-economic-system/30-part-3-summary.md`) — **3.1 What Is Strategy?**, **3.2 Situational Analysis** (`3.2.1 Where We Stand`, `3.2.2 Systems Thinking`, `3.2.3 Networks Thinking`, `3.2.4 Cybernetics`, `3.2.5 Studying the Human`, `3.2.6 Human Conflict`), and **3.3 Strategic Synthesis** (`3.3.1 Uncertainty and Consequences`, `3.3.2 Many Directions, Common Means`, `3.3.3 Problem-Solving Problem Solving`, `3.3.4 A Viable Economic Model`)
- **Part IV — BUMPONOMICS®** (`content/03-bumponomics/`) — Setting Course (`4.1.1`–`4.1.3`), Places (`4.2`–`4.2.3`), Participants (`4.3`–`4.3.5`), Problems (`4.4`–`4.4.6`), Putting Them in Motion (`4.5`–`4.5.2`), Visualising Problems (`4.6`–`4.6.3`), Living and Artificial Intelligence (`4.7.1`–`4.7.2`), Decision Making (`4.8`)
- **Part V — Theory Into Practice** (`content/04-possible-directions-and-transition/`) — Possible Directions (`5.1.1`–`5.1.5`), The Author's Compass (`5.2`–`5.2.4`)
- **Part VI — Applications** (`content/05-seeing-it-in-motion/`) — Seeing It in Motion (`6.1.1`–`6.1.2`), Micro (`6.2.1`–`6.2.3`), Meso (`6.3.1`–`6.3.5`), Macro (`6.4.1`–`6.4.4`), Cross-Scale Enablers (`6.5.1`–`6.5.2`)
- **Conclusion & Next Steps** (`content/conclusion.md`, `content/next-steps/`) — Standalone Conclusion + 6 Next Steps (`bumps.app`, `BUMPSKILLS™`, `IRL`, `Falsification`, `Future Research`, `Flagship Projects`)

---

## 7. The Rule of Three (Cognitive Bandwidth Directive)
- **Protect Human Cognitive Bandwidth**: Structure sections and conceptual groupings around clean triads wherever natural, avoiding sprawling lists that exceed working memory limits.

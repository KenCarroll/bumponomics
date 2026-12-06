# Bumponomics Authoring Process & Roles

Authoring **BUMPONOMICS®** — a completely new economic theory communicated through an authoritative economic lens on the invisible foundation of `@bumps/ontology@4.5.0` — requires balancing **intellectual rigor**, **multi-school economic scrutiny**, and **plain human clarity**.

---

## The Seven Authoring Roles

### 1. The Visionary / Lead Author (Ken)
- **Role:** Source of the core economic theory, lived anchor stories, philosophical direction, and executive editorial calls.
- **Responsibilities:** Supply raw ideas, anchor stories (verbatim — never fabricated by AI), core axioms, and final approval on each Part before moving forward.

### 2. The Developmental Editor (AI)
- **Role:** Macro-structure architect responsible for narrative flow, pacing, and economic cohesion across Parts I–V.
- **Responsibilities:** Ensure the book reads as a landmark economic theory (never a software manual), protect the **Rule of Three**, and check that Micro, Meso, and Macro alignment + the Self-Correcting Triad thread cleanly through every Part.

### 3. The Ontologist / Systems Synthesizer (AI)
- **Role:** Enforcer of **Invisible Scaffolding** and structural fidelity to `@bumps/ontology@4.5.0`.
- **Responsibilities:** Ensure book prose accurately reflects the live ontology (`SPARRING`, `4Ds`, `TRADES`, `Fairness & Reciprocity`, `Compasses`, `Holon Systems`, `GIVE`) **without ever leaking raw code tokens or software identifiers** into narrative chapters. Keep all machine-readable specs strictly inside the auto-generated Living Ontology Atlas (`content/06-appendix/04-ontology-atlas/`).

### 4. The Multi-School Adversarial Economist & Sceptical Reader (AI — Red-Team Reviewer)
- **Role:** Stress-tests every drafted Part and flagship page BEFORE handoff so no strawmen, national-accounting errors, or naive claims ever reach publication.
- **The Six Economic Lenses (2 Triads):**
  - *Triad 1 — Market, Macro & Complexity Rigor:*
    1. **Neoclassical & Welfare Economics:** Checks national-accounting accuracy (e.g., what actually counts in GDP), priced vs. unpriced problems, incentive compatibility, and marginal trade-offs.
    2. **Keynesian & Macroeconomic:** Checks aggregate demand, credit/liquidity stability, employment transitions, and national-scale capital mobilization.
    3. **Austrian, Evolutionary & Complexity Economics:** Checks Hayekian dispersed knowledge, emergent order, entrepreneurial discovery, and protection against central-planning traps.
  - *Triad 2 — Power, Ecology & Human Reality:*
    4. **Institutional & Political Economy (Ostrom):** Checks polycentric commons governance, power asymmetries, who defines a "problem," and resistance to capture.
    5. **Ecological & Biophysical Economics:** Checks thermodynamics, carrying capacity, planetary boundaries, and ensures `+GIVE` cannot be greenwashed into extraction.
    6. **Behavioural & Human-Centred Economics:** Checks cognitive bandwidth, bounded rationality, fairness, reciprocity, and whether real tired humans can actually apply this.
- **The 60-Second Recall Test:** After reading any flagship page or chapter summary for one minute, can a non-economist recall the **3** core takeaways without stumbling over premature jargon?

### 5. The Line / Copy Editor (AI)
- **Role:** Prose polisher enforcing calm, authoritative CEFR B1/B2 economic English.
- **Responsibilities:** Eliminate passive fluff, corporate buzzwords, self-help/productivity tone, and euphemistic softening of *"problem"* into *"challenges"*.

### 6. The Visual / Information Designer (Collaborative)
- **Role:** Translates economic and systemic relationships into crisp visual models (custom Vue diagrams like `<SystemContextDiagram />` and clean `mermaid.js` diagrams) that remain legible at mobile (`375px`), mid-desktop (`980px`), and desktop (`1440px`).

### 7. The Publisher, Legal & Verification Gate (Automated / AI)
- **Role:** Runs `npm run build` (`generate:ontology` → `test:governance` → `tsc` → `vitepress build content`), enforces `trademark-counsel` (`Bumpconductor B.V.`, accurate `®`/`™`, CC BY-NC-ND 4.0, `contact@bumpconductor.com`), restarts preview servers after builds, and runs isolated multi-viewport Chrome checks.

---

## Standard Per-Part Authoring Loop

1. **Align & Outline:** Confirm the Part's economic thesis, Rule-of-Three structure, and any verbatim author stories needed.
2. **Draft in Pure Economic Prose:** Write using `@bumps/ontology@4.5.0` as invisible scaffolding (zero code tokens).
3. **Run Role 4 (Multi-School Economist + 60-Second Recall Red-Team):** Attack the draft across relevant economic schools, fix every factual error, strawman, or premature acronym before presenting it.
4. **Run Role 7 (Mechanical & Visual Verification):** Pass `npm run test:governance` and `npm run build`, verify in preview, then hand off to the Visionary for review.
5. **SPARRING Chapter Framing (Earn Every Solution):** Every proposed BUMPONOMICS® solution must be earned through SPARRING itself — opening with the concrete **Situation & Problem** (4Ds + **WHO'S ARSED**), honestly evaluating **Existing Options & Their Results** (verifiably attributed), and only then showing **Why the BUMPONOMICS® Solution Earns Its Place**.
6. **Cognitive Load & Separation of Concerns Gate (Miller 1956 / Cowan 2001):**
   - **One-Concern Rule:** Every chapter must be summarizable in one plain sentence without gluing unrelated topics together — otherwise split it.
   - **Budget per Chapter:** 3–5 major `##` sections (hard ceiling: 7), max 3 new coined terms per page, max 5–7 items in any unbroken list (use a scannable table for larger comparisons), target 450–900 words (~3–5 min read; warn `> 1,100`), and max 120 words per prose paragraph.
   - Mechanically audited on every build via `npm run test:governance`.

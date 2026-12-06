---
name: bumponomics-authoring
description: >-
  Multi-school economic authoring, red-team peer review, and editorial workflow
  for BUMPONOMICS® (www.bumponomics.com). Activate whenever drafting, editing,
  structuring, or reviewing book chapters, Part summaries, or economic-theory
  arguments to enforce Invisible Scaffolding, the 6-School Adversarial Economist
  Review Panel, and the 60-Second Recall Test.
---

# 📘 BUMPONOMICS® Authoring & Multi-School Economist Review Skill

Use this skill whenever authoring or reviewing any chapter, Part summary, or economic argument in *BUMPONOMICS®*.

---

## 1. Core Thesis & Voice Guardrails

- **Category:** *BUMPONOMICS®* is **a completely new economic theory** — never a software manual, app tutorial, or self-help productivity guide.
- **Core Pillars:**
  1. **States-of-Beings Alignment:** Economics must align with individual, collective, and environmental States-of-Beings.
  2. **Micro–Meso–Macro Alignment:** End the collision between daily life, enterprise incentives, and planetary limits.
  3. **The Self-Correcting Imperative:** Excels at transforming problems across **(1) Itself**, **(2) Those participating in it**, and **(3) Its operating environment** to expand **GIVE** (*Gross Increased Variety of Environment*).
  4. **Problems as Stepping Stones:** *Progress starts with Problems* — transforming today's problems into better problems rather than merely patching breakdowns.
- **Strict Invisible Scaffolding:** `@bumps/ontology@4.5.0` is the invisible structural foundation. Never leak raw package versions, enum names (`ONTOLOGY_TIERS`, `CANONICAL_*`), or schema keys (`same_for_me`, `BoundaryJudgement`, `falsificationCriteria`) into narrative chapters. All formal specs stay in `content/06-appendix/04-ontology-atlas/`.

---

## 2. The 6-School Adversarial Economist Review Panel

Before declaring any Part or flagship page ready for author review, stress-test the draft through **both triads** of economic thought:

### Triad 1 — Market, Macro & Complexity Rigor
1. **Neoclassical & Welfare Economics**
   - *Checks:* Are national-accounting claims factually exact (e.g., borrowing/transfers do not count in GDP; disaster rebuilding and treating preventable harm do)? Do we acknowledge that markets solve *priced* problems well, focusing our critique precisely on *unpriced* breakdowns and externalities? Are incentives and marginal trade-offs coherent?
2. **Keynesian & Macroeconomic**
   - *Checks:* Does the argument hold up under aggregate demand shocks, employment transitions, credit cycles, and public-goods financing at national scale?
3. **Austrian, Evolutionary & Complexity Economics**
   - *Checks:* Does the theory respect Hayekian dispersed knowledge, local experimentation, and emergent order — avoiding accidental central-planning assumptions?

### Triad 2 — Power, Ecology & Human Reality
4. **Institutional & Political Economy (Ostrom)**
   - *Checks:* Who holds power to define what counts as a "problem"? How does the framework resist regulatory capture, rent-seeking, and free-riding across commons?
5. **Ecological & Biophysical Economics**
   - *Checks:* Are thermodynamic limits, carrying capacity, and planetary boundaries respected? Is `+GIVE` clearly protected against greenwashing into material extraction?
6. **Behavioural & Human-Centred Economics**
   - *Checks:* Does the prose respect cognitive bandwidth (Rule of Three), bounded rationality, fairness, and reciprocity — usable by real, busy people?

---

## 3. The 4-Point Pre-Handoff Gate (Mandatory)

Run these four checks before presenting any drafted Part or page to the author:

1. **Multi-School Red-Team Audit:** Report any weaknesses caught by the 6 economic schools and fix factual errors or strawmen directly in the draft.
2. **60-Second Recall & Jargon Check:** Verify that a smart non-economist can recall the **3** core ideas after 60 seconds, and that no acronym (`GIVE`, `TRADES`, `SPARRING`, `OOSIWID`) is dropped before it is earned and explained.
3. **Mechanical Governance & Build Gate:** Pass `npm run test:governance` (zero leaked code tokens, zero legacy `TEA`/`PTO`/euphemisms, accurate `Bumpconductor B.V.`) and `npm run build` (`0` dead links).
4. **Verbatim Grounding & External Attribution Gate:** Never fabricate personal anecdotes, timeframes, statistics, or policy prescriptions; hold explicit author placeholders for verbatim stories (e.g., pine staircase, Dutch Works Councils/WOR, Broadband Forum). **Any claim, concept, or empirical fact external to `@bumps/ontology@4.5.0` MUST be explicitly attributed to a verifiable source** (author, year, institution, or published work); if it cannot be attributed, omit it.
5. **SPARRING Chapter Framing (Earn Every Solution):** Never introduce a BUMPONOMICS® mechanism top-down without context. Frame every proposed solution through SPARRING itself: (a) the concrete **Situation & Problem** (4Ds + **WHO'S ARSED**), (b) **Existing Options Considered & Their Results** (verifiably attributed real-world frameworks, giving genuine credit before naming the structural gap), and (c) **Why the BUMPONOMICS® Solution Earns Its Place**.
6. **Cognitive Load & Separation of Concerns Gate:** Enforce the One-Concern Rule (one chapter = one core concern), 3–5 `##` sections (ceiling 5, hard fail `> 7`), max 3 new terms per page, max 7 items in an unbroken list (convert larger sets to scannable tables), target 450–900 words (warn `> 1,100`), and max 120 words per prose paragraph — mechanically audited by `npm run test:governance`.

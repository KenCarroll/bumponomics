# BUMPONOMICS® — Publishing House Authoring & Editorial Process

*BUMPONOMICS®* is authored and maintained as a real **economics publication** (not a software manual). Every chapter, diagram, and site update must pass through a **5-Stage Publishing House Pipeline** before being presented to the author (Ken Carroll) for review.

---

## Stage 1 — Author & Developmental Editor *(Architecture, Pacing & Separation of Concerns)*
* **Core Question:** *Does this chapter own ONE clear concern, appear at the right moment in the book's arc, and earn its conclusions?*
* **Mandatory Checks:**
  1. **Bookend Discipline:** Maintain clean separation between Landing Page (`/`), pure Table of Contents (`/contents`), **Introduction** (`/introduction`), Parts I–V, and **Conclusion & Next Steps** (`/conclusion`).
  2. **Diagnosis → Audit → Solution Separation:**
     - **Parts I & II (Diagnosis):** Pure real-world situations, boundaries, actors, and problems — **zero premature BUMPS ontology**.
     - **Part III (Historical Audit & Transition):** Audit past economic schools, introduce **WHO'S R-ARSED**, and establish *Dissolve to Solve*.
     - **Parts IV & V (The BUMPONOMICS® Solution):** Introduce and earn every BUMPS® mechanism (*4Ds & Proof-of-Problem, SPARRING, TRADE-OFFS, Compasses/Swarms/Holons, GIVE, Human Sovereignty*).
  3. **SPARRING Chapter Framing (Earn Every Solution):** Never assert a BUMPONOMICS® mechanism top-down. Frame every proposed solution through SPARRING itself: *(a) concrete Situation & Problem (+ WHO'S ARSED) → (b) Existing real-world options & their results → (c) Why the BUMPONOMICS® solution earns its place*.
  4. **Cognitive Load Gate (Miller 1956 / Cowan 2001):** One chapter = one plain-sentence concern; 3–5 `##` sections (hard ceiling 7); max 3 new terms per page; max 7 items in any unbroken list (convert larger sets to scannable tables); target 450–900 words (warn `> 1,100`); max 120 words per prose paragraph.

---

## Stage 2 — Cross-Domain Review Panels & Fact-Checker *(Intellectual & Empirical Rigor)*
* **Core Question:** *Would an expert economist, systems scientist, governance practitioner, or working citizen respect this argument — and can every external claim be verified?*
* **Panel A — 6-School Economist Panel:**
  1. **Neoclassical / Micro** — Tests price signals, scarcity, incentives, and transition stability.
  2. **Keynesian / Macro** — Tests aggregate demand, fiscal/monetary realism, and jobs during transition.
  3. **Austrian / Complexity** — Tests dispersed local knowledge (Hayek), avoiding central-planner arrogance, and emergence.
  4. **Institutional / Commons (Ostrom)** — Tests polycentric governance, property/usage rights, and collective-action realism.
  5. **Ecological** — Tests hard biophysical carrying-capacity limits and rejects infinite material throughput.
  6. **Behavioural** — Tests real human heuristics, loss sensitivity, fairness, reciprocity, and cognitive bandwidth.
* **Panel B — Cross-Domain Specialist Panel:**
  1. **Systems Scientist & Cybernetician** *(Ashby, Meadows, Koestler)* — Tests Requisite Variety (`GIVE`), feedback delays, holon emergence, and non-circularity.
  2. **Political Scientist & Governance / Legal Practitioner** — Tests how polycentric rules, blocking rights, and multi-party fairness survive capture, lobbying, and polarization.
  3. **Cognitive / Organizational Psychologist** — Tests whether busy humans can actually run `SPARRING` and `TRADE-OFFS` on a Tuesday afternoon without abandonment.
  4. **AI / Sociotechnical Safety Reviewer** — Tests Human Sovereignty guardrails against algorithmic nudging, metric gaming (Goodhart's Law), and privacy de-anonymization.
* **Panel C — Skeptical Practitioner & Everyday Citizen *(The "So What?" Test)*:**
  - Tests every chapter through a working entrepreneur, frontline employee, and household parent asking: *"How does this help me survive next quarter without going broke while competitors cut corners?"*
* **Mandatory External Attribution & Zero Fabrication Law:**
  - Never invent origin stories, personal anecdotes, statistics, timeframes, or policy prescriptions. Hold explicit placeholders for verbatim author stories (pine staircase, Dutch Works Councils / WOR, Broadband Forum).
  - Never present an internal model weighting convention (such as the illustrative `1×–8×` 4Ds scale) as an empirical measurement.
  - **Every external concept, historical claim, or empirical fact MUST cite a verifiable real-world source** (author, year, institution, or published work); if it cannot be verifiably attributed, omit it.

---

## Stage 3 — Copy Editor & Proofreader *(Voice, Clarity & Consistency)*
* **Core Question:** *Does this read like calm, vivid, authoritative economics — free of jargon, bloat, and inconsistency?*
* **Mandatory Checks:**
  1. **Plain CEFR B1/B2 Economic Prose (UK English):** Authoritative, balanced, vivid **UK English** (*organisation, behaviour, labour, optimise, prioritise, neighbourhood*) — zero academic stiffness, zero corporate/OKR buzzwords (*"scoreboard"*, *"scorecard"*, *"paradigm shift"*), zero engineering jargon (*"canonical contact"*, *"multi-space federation"*, *"auto-generated"*), zero self-help tone.
  2. **Lexicon Discipline:** Use **TRADE-OFFS** (*Time, Resources, Attention, Direction, Energy* vs. *Operating Environment, Future, Fairness, States-of-Beings*); never soften *"problem"* into *"challenges"*; never use retired `PTO` / `TEA` terms.
  3. **60-Second Recall Test:** A smart non-specialist must be able to explain the chapter's core point in two plain sentences 60 seconds after finishing it.
  4. **Automated Governance Linter:** Must pass `npm run test:governance` with **0 errors and 0 cognitive-load warnings**.

---

## Stage 4 — Art Director, Illustrator & Typesetter *(Visual, Diagram & UX Proofing)*
* **Core Question:** *Does every page, diagram, and interactive control render cleanly on real viewports before the author ever sees it?*
* **Mandatory Checks:**
  1. **Live Browser Proofing (Rule 8):** Never hand off new or edited diagrams, navigation, or layout changes without visually verifying them in a live browser tab (and closing the isolated test tab with zero leftover viewport emulation).
  2. **Diagram Legibility:** Zero clipped box text, zero tiny shrunk horizontal flowcharts (use vertical `flowchart TD` for 5-step loops), zero overlapping SVG labels, consistent light/dark editorial styling.
  3. **Reading Ergonomics & UI Separation:** Left Drawer = Book Navigation only; Center Canvas = Pure uninterrupted prose + Read Aloud; Right Drawer = Discussions, Notes & Bookmarks; App Bar = clean icon triggers + anchored Profile/Preferences dropdown.
  4. **Clean Build & Preview Hygiene:** Verify with `npm run build` (`0` dead links) and restart `vitepress preview` after every build so hashed assets never 404.

---

## Stage 5 — Rights, IP Counsel & Publisher *(IPR Protection, Trademarks & Reader Journey)*
* **Core Question:** *Are Bumpconductor B.V.'s proprietary IP, trademarks, licensing, and companion pathways cleanly protected and aligned?*
* **Mandatory Checks:**
  1. **Proprietary IP Protection (Invisible Scaffolding):** `@bumps/ontology`, raw code identifiers, 50-relation schemas, and W3C `.ttl`/`.jsonld` specs remain **strictly private** inside Bumpconductor B.V.'s internal registry — never publish them publicly on `www.bumponomics.com`.
  2. **Trademarks & Legal Alignment:** Always **`Bumpconductor B.V.`** (with periods), **`BUMPS®`** (EU, UK, Benelux), **`BUMPONOMICS®`** (EU, UK), **`BUMPSKILLS™`**, canonical expansions (`™`), `contact@bumpconductor.com`, and `CC BY-NC-ND 4.0` (no duplicate trademark paragraphs right above the footer).
  3. **Dignified Reader Journey:** Maintain clear, non-pushy pathways from the book to its practical companion initiatives — **[bumps.app](https://bumps.app)** and **[www.bumpconductor.com](https://www.bumpconductor.com)** (*BUMPSKILLS™*) — via the **About**, **Contact**, and **Conclusion & Next Steps** pages.
  4. **5-Journalist Press Review Test:** Stress-test every major release through five public-media lenses — ***The Economist*** (market/macro skepticism), ***Financial Times*** (boardroom & lived-case realism), ***The Guardian*** (power, ecology & enforcement), ***Wired*** (idea stickiness & acronym/UX fatigue), and ***Harvard Business Review*** (Tuesday-afternoon executive utility) — asking what each would praise and what 1-sentence barb it would print.

---

## Milestone Audit Protocol
For major book milestones (or full-Part revisions), run Stages 1–5 as **independent specialist passes** (or parallel subagents) so the drafting pass never grades its own work.

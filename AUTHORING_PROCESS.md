# BUMPONOMICS® — Publishing House Authoring & Editorial Process

*BUMPONOMICS®* is authored and maintained as a real **economics publication** (not a software manual). Every chapter, diagram, and site update must pass through a **5-Stage Publishing House Pipeline** before being presented to the author (Ken Carroll) for review.

---

## Stage 1 — Author & Developmental Editor *(Architecture, Pacing & Separation of Concerns)*
* **Core Question:** *Does this chapter own ONE clear concern, appear at the right moment in the book's arc, and earn its conclusions?*
* **Mandatory Checks:**
  1. **Bookend Discipline:** Maintain clean separation between Landing Page (`/`), pure Table of Contents (`/contents`), **Introduction** (`/introduction`), Parts I–VI, standalone **Conclusion** (`/conclusion`), and **Next Steps** (`/next-steps/index`).
  2. **Diagnosis → Strategy → Framework → Theory Into Practice → Applications Separation:**
     - **Parts I, II & III (Common Ground, Economic Systems & What's Our Strategy?):** Pure real-world situations, boundaries, actors, economic schools, history, plain-English strategic synthesis, and a Viable Economic Model — **zero premature BUMPS ontology**.
     - **Part IV (BUMPONOMICS®):** Unfold `Progress(±) = f(Places, Participants, Problems)` across Setting Course (`4.1`), Places (`4.2`), Participants (`4.3`), Problems (`4.4`), Putting Them in Motion (`4.5`), Visualising Problems (`4.6`), Living and Artificial Intelligence (`4.7`), and Decision Making (`4.8`).
     - **Parts V & VI (Theory Into Practice & Applications):** Operationalise BUMPONOMICS® as a neutral Strategy engine (`5.1`) before presenting the author's Compass (`5.2.1`–`5.2.4`), worked examples (`6.1`), Micro/Meso/Macro applications (`6.2`–`6.4`), and cross-scale enablers (`6.5`).
  3. **SPARRING Chapter Framing (Earn Every Solution):** Never assert a BUMPONOMICS® mechanism top-down. Frame every proposed solution through SPARRING itself: *(a) concrete Situation & Problem (+ WHO'S ARSED) → (b) Existing real-world options & their results → (c) Why the BUMPONOMICS® solution earns its place*.
  4. **Cognitive Load & Human Developmental Editor Gate (Miller 1956 / Cowan 2001 / Zinsser / Pinker / Ginna):** One chapter = one plain-sentence concern; 1–5 `##` sections (hard ceiling 7); max 3 new terms per page; max 7 items in any unbroken list; target **600–1,000 words** (minimum depth floor **550w** for standalone non-summary chapters, warn `> 1,100`; `≤ 55%` bullet/table padding); max 80 words per prose paragraph; average sentence length `≤ 26w`. Every new or revised chapter MUST pass an independent **Developmental Editor** audit ([`.agents/roles/developmental_editor.md`](./.agents/roles/developmental_editor.md)) checking all 6 rejection gates: *Earn Your Page, Prose-First Craft, Concrete Grounding, Counter-Argument & Real Tension, Zero Cross-Chapter Echo,* and *Zero Active Placeholders*.
  5. **Page Objective Contract & Cross-Chapter Duplication Gate (Principle 9 — Stay Falsifiable):** Every narrative chapter across Parts I–VI MUST carry an invisible YAML frontmatter contract declaring `objective` (its unique job in the book's arc), `introduces` (canonical concepts first defined on that page — zero duplicate owners), `out_of_scope` (explicit boundaries of what does not belong on that page), and `exit_tests` (`>= 2` falsifiable assertions). Mechanically enforced across book reading order (including Concept-Ordering DAG and cross-chapter sentence duplication checks) by `npm run test:objectives`.

---

## Stage 2 — Cross-Domain Review Panels & Fact-Checker *(Intellectual & Empirical Rigor)*
* **Core Question:** *Would an expert economist, systems scientist, governance practitioner, or working citizen respect this argument — and can every external claim be verified?*
* **Panel A — Global & Pluralist Political-Economy Panel *(3 Pillars)*:**
  1. **Western & Modern Economic Schools:** Neoclassical/Micro (prices, scarcity) · Keynesian/Post-Keynesian (demand, jobs, Minsky instability) · Austrian (Hayekian local knowledge, spontaneous order) · Public Choice & Innovation-Policy Skeptic (Buchanan & Tullock self-interested rule-makers, Mancur Olson concentrated benefits vs. dispersed costs, Bastiat's unseen opportunity costs, and Sandström, Wennberg, Henrekson & Stenkula on mission-capture, crowding out, and moral hazard — see [`.agents/roles/public_choice_innovation_skeptic.md`](./.agents/roles/public_choice_innovation_skeptic.md)) · Institutional/Commons (Ostrom polycentric governance) · Ecological (hard biophysical limits) · Behavioural (heuristics, loss sensitivity, cognitive bandwidth) · Feminist/Care (social reproduction & visible maintenance).
  2. **Marxist, Socialist & State-Led Traditions:** Marxist / Historical Materialism (class power, ownership of productive assets, surplus extraction) · Democratic Socialism & Planned Mixed Economies · Communist & Chinese Pragmatic Statecraft (*"crossing the river by feeling the stones"*, dual-track reform, long-horizon industrial & infrastructure coordination).
  3. **Global Civilisational, Indigenous & Ethical Economies:**
     - **East & South Asian:** Confucian relational ethics, Japanese *Kaizen* / *Sanpo-yoshi* / multi-century *shinise* stewardship, Buddhist economics, Gandhian *Swaraj* / sufficiency, Amartya Sen's *Capability Approach*.
     - **Indigenous, First Nations & Tribal:** Native American / Haudenosaunee *Seventh Generation* stewardship, gift and kinship reciprocity, land-as-relative (not commodity), customary tribal governance.
     - **Latin American, African & Islamic:** Andean *Buen Vivir* (*Sumak Kawsay*) & Latin American Dependency/Structuralist economics, African *Ubuntu* relational economy, and Islamic finance/economics (risk-sharing, *riba* limits, *zakat* social floors).
* **Panel B — Cross-Domain Specialist Panel:**
  1. **Cybernetician** *(Ashby, Beer, Koestler)* — Tests Requisite Variety (`GIVE`), Viable System Model (VSM) vs. Viable Economic Model (VEM) recursion, feedback control, and holon emergence.
  2. **Soft-Systems Thinker** *(Ackoff, Checkland, Senge, Meadows)* — Tests purposeful human systems, problem dissolution (*Dissolve to Solve*), mental models, leverage points, and unintended second-order effects.
  3. **Complexity Scientist** *(Arthur, Kauffman, Snowden)* — Tests non-linear tipping points, path dependence, lock-in, fitness landscapes, Cynefin domain transitions, and emergent Swarm failure modes.
  4. **Political Scientist & Governance / Legal Practitioner** — Tests how polycentric rules, blocking rights, tort/contract liability, and multi-party fairness survive capture, lobbying, and polarization.
  5. **Economic Historian & Anthropologist** *(Polanyi, Scott)* — Tests civilisational transitions, cultural pluralism, and *"Seeing Like a State"* legibility traps against a universal coordination grammar.
  6. **Cognitive / Organizational Psychologist** — Tests whether busy humans can actually run `SPARRING` and `TRADE-OFFS` on a Tuesday afternoon without abandonment or acronym fatigue.
  7. **AI / Sociotechnical Safety Reviewer** — Tests Human Sovereignty guardrails against algorithmic nudging, metric gaming (Goodhart's Law), Sybil attacks, and small-team privacy de-anonymization.
* **Panel C — Skeptical Practitioners, Decision-Makers & Everyday Citizens *(The "So What?" Test)*:**
  1. **Working SME Entrepreneur, Frontline Employee & Household Parent** — Asks: *"How does this help me survive next quarter without going broke while competitors cut corners?"*
  2. **Practising Politician *(Elected Mayor, MP, or Minister)*** — Asks: *"How do I champion this inside a 4-year election cycle, get Treasury sign-off, survive hostile media, and not lose my seat before long-term `+GIVE` payoffs arrive?"*
  3. **Institutional Financier & Pension Fund Trustee** — Asks: *"I have a fiduciary duty to pay 400,000 retirees in 2045; if perpetual equities shrink, what exact investable instrument replaces them?"*
  4. **Trade Union / Works Council Representative** — Asks: *"How are workers protected from retaliation, unpaid civic labour, or layoffs disguised as the 4D Consequence Test?"*
* **Mandatory Dedicated Live Fact-Checker Agent Pass (`.agents/roles/fact_checker.md`):**
  - Never invent origin stories, personal anecdotes, statistics, timeframes, or policy prescriptions. Hold explicit placeholders for verbatim author stories (pine staircase, Dutch Works Councils / WOR, Broadband Forum).
  - Never present an internal model weighting convention (such as the illustrative `1×–8×` 4Ds scale) as an empirical measurement.
  - **Every external quote, citation, historical claim, or empirical statistic MUST be live-verified against primary sources** via a network-enabled Fact-Checker agent (`self` subagent using `search_web` — never an offline `research` subagent) following [`.agents/roles/fact_checker.md`](./.agents/roles/fact_checker.md). Any claim that cannot be verifiably attributed must be omitted or corrected before release.

---

## Stage 3 — Copy Editor & Proofreader *(Voice, Clarity & Consistency)*
* **Core Question:** *Does this read like calm, vivid, authoritative economics — free of jargon, bloat, and inconsistency?*
* **Mandatory Checks:**
  1. **Plain CEFR B1/B2 Economic Prose (UK English):** Authoritative, balanced, vivid **UK English** (*organisation, behaviour, labour, optimise, prioritise, neighbourhood*) — zero academic stiffness, zero corporate/OKR buzzwords (*"scoreboard"*, *"scorecard"*, *"paradigm shift"*), zero engineering jargon (*"canonical contact"*, *"multi-space federation"*, *"auto-generated"*), zero self-help tone.
  2. **Lexicon Discipline:** Use **TRADE-OFFS** (*Time, Resources, Attention, Direction, Energy* vs. *Operating Environment, Future, Fairness, States-of-Beings*); never soften *"problem"* into *"challenges"*; never use retired `PTO` / `TEA` terms.
  3. **60-Second Recall Test:** A smart non-specialist must be able to explain the chapter's core point in two plain sentences 60 seconds after finishing it.
  4. **Automated Governance & Objective Contract Linters:** Must pass both `npm run test:governance` and `npm run test:objectives` with **0 errors and 0 cognitive-load warnings**.
  5. **Mandatory Independent Proofreader & Objective Evaluator Pass (Pre-Release & Pre-Print Gate):** Before any production deploy or print export, launch dedicated read-only **Proofreader & Objective Evaluator subagent(s)** (never the drafting turn grading its own prose) to (a) line-by-line audit typos, UK English consistency (`towards`, `realise`, `organisation`, `draught`), grammar/punctuation, broken Markdown formatting, stale chapter transitions or `#anchor` links, and trademark parity (`BUMPS®`, `BUMPONOMICS®`, `BUMPSKILLS™`, `BUMPSCAPES™`, `Bumpstrata™`), and (b) score every chapter's frontmatter `exit_tests` as **PASS / FAIL** with verbatim textual proof while flagging any `out_of_scope` bleed. Track and close every defect under Rule 42 before release.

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
  1. **Proprietary IP Protection (Invisible Scaffolding):** `@bumps/ontology`, raw code identifiers, 58-relation schemas, and W3C `.ttl`/`.jsonld` specs remain **strictly private** inside Bumpconductor B.V.'s internal registry — never publish them publicly on `www.bumponomics.com`.
  2. **Trademarks & Legal Alignment:** Always **`Bumpconductor B.V.`** (with periods), **`BUMPS®`** (EU, UK, Benelux), **`BUMPONOMICS®`** (EU, UK), **`BUMPSKILLS™`**, canonical expansions (`™`), `contact@bumpconductor.com`, and `CC BY-NC-ND 4.0` (no duplicate trademark paragraphs right above the footer).
  3. **Dignified Reader Journey:** Maintain clear, non-pushy pathways from the book to its practical companion initiatives — **[bumps.app](https://bumps.app)** and **[www.bumpconductor.com](https://www.bumpconductor.com)** (*BUMPSKILLS™*) — via the **About**, **Contact**, and **Conclusion & Next Steps** pages.
  4. **5-Journalist Press Review Test:** Stress-test every major release through five public-media lenses — ***The Economist*** (market/macro skepticism), ***Financial Times*** (boardroom & lived-case realism), ***The Guardian*** (power, ecology & enforcement), ***Wired*** (idea stickiness & acronym/UX fatigue), and ***Harvard Business Review*** (Tuesday-afternoon executive utility) — asking what each would praise and what 1-sentence barb it would print.

---

## Milestone Audit Protocol
For major book milestones (or full-Part revisions), run Stages 1–5 as **independent specialist passes** (or parallel subagents) so the drafting pass never grades its own work.

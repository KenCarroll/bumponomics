---
name: bumponomics-authoring
description: 5-Stage Publishing House editorial, economic red-team, visual proofing, and IP governance workflow for BUMPONOMICS® (www.bumponomics.com). Activate whenever drafting, editing, structuring, or reviewing book chapters, diagrams, navigation, or companion pages.
---

# BUMPONOMICS® — 5-Stage Publishing House Authoring Skill

Activate this skill whenever drafting, editing, restructuring, or reviewing any chapter, diagram, or site page for *BUMPONOMICS®*. No milestone is presented to the author until it clears all five publishing stages.

## Stage 1 — Author & Developmental Editor (Structure & Pacing)
1. **Bookend Symmetry:** Keep clear separation between Landing Page (`/`), pure Table of Contents (`/contents`), **Introduction** (`/introduction`), Parts I–VI, and **Conclusion & Next Steps** (`/conclusion`).
2. **6-Part Architecture & Zero Premature Jargon:**
   - **Part I — Common Ground** = Pure Micro, Meso, Macro lived reality — **zero BUMPS jargon** (`[PREMATURE BUMPS WALL]`).
   - **Part II — Economic Systems** = Anatomy (`Planet → Participants & Organisations → Products, Services & Solutions → Growth`), 17 economic schools, 5 technological waves, and 8 national turnarounds — **zero BUMPS jargon**.
   - **Part III — Choosing a Strategy** = Plain-English strategy (`3.1`), Situational Analysis (`3.2.1`–`3.2.6`), and Strategic Synthesis (`3.3.1`–`3.3.4`) — **zero BUMPS jargon**.
   - **Part IV — BUMPONOMICS®** = Unified BUMPS® thinking unfolding directly from `Progress(±) = f(Places, Participants, Problems)` across Setting Course (`4.1`), Places (`4.2`), Participants (`4.3`), Problems (`4.4`), Putting Them in Motion (`4.5`), Visualising Problems (`4.6`), Living and Artificial Intelligence (`4.7`), and Decision Making (`4.8`).
   - **Part V — Theory Into Practice** = Deploying BUMPONOMICS® operationally (`5.1.1`–`5.1.5`) before transparently presenting the author's Compass (`5.2.1`–`5.2.4`: `GIVE`, `HI > AI`, Future Horizons, PESTEL).
   - **Part VI — Applications** = Seeing It in Motion (`6.1`), Micro (`6.2`), Meso (`6.3`), Macro (`6.4`), and Cross-Scale Enablers (`6.5`).
3. **Plain-English Lead-With-The-Concept Rule (No Academic Walls):** Open naturally inside the real-world tension and introduce the chapter's core idea in plain English within the first ~150 words — **never** bury the concept behind robotic textbook template headers (`## The Situation & Problem:`, `## Existing Options Considered`, `## Why … Earns Its Place`) or multi-table literature reviews. Keep comparisons to earlier thinkers brief and woven cleanly into plain prose.
4. **Cognitive Load, Readability & Single-Concept Heading Gate (Miller 1956 / Cowan 2001):** One chapter = one plain-sentence concern; **zero `&` compound headings** in frontmatter `title:` or `#` / `##` / `###` headings (hard fail `[COMPOUND HEADING]`); 1–5 `##` sections (hard fail `> 7`); max **1 markdown table** per narrative chapter; max 7 items in an unbroken list; target 400–900 words (warn `> 1,100`); max **80 words** per prose paragraph; average sentence length **≤ 26 words** (mechanically audited by `npm run test:governance`).
5. **Page Objective Contract & Concept-DAG Gate (QA-2026-12-24-001–003):** Every narrative chapter across Parts I–VI MUST declare invisible YAML frontmatter keys `objective`, `introduces`, `out_of_scope` (`>= 1`), and `exit_tests` (`>= 2`). Mechanically verified in book reading order (zero missing contracts, zero duplicate concept owners, zero premature framework terms) by `npm run test:objectives`, and semantically graded `PASS/FAIL` against the prose by the Stage 3 Independent Objective Evaluator.

## Stage 2 — Cross-Domain Review Panels & Fact-Checker (Rigor & Attribution)
Stress-test every argument across three complementary panels:
- **Panel A — Global & Pluralist Political-Economy Panel (3 Pillars):**
  - *Western & Modern:* Neoclassical · Keynesian/Post-Keynesian · Austrian · Public Choice & Innovation-Policy Skeptic (Buchanan, Olson, Sandström, Wennberg, Henrekson — mission/problem capture, self-interested rule-makers, crowding out, unseen opportunity costs; role spec: `.agents/roles/public_choice_innovation_skeptic.md`) · Institutional/Commons (Ostrom) · Ecological · Behavioural · Feminist/Care.
  - *Marxist, Socialist & State-Led:* Marxist / Historical Materialism (class & asset ownership) · Democratic Socialism · Communist & Chinese Pragmatic Statecraft (*"crossing the river by feeling the stones"*, dual-track reform, long-horizon planning).
  - *Global Civilisational, Indigenous & Ethical:* East & South Asian (Confucian ethics, *Kaizen*/*Sanpo-yoshi*/*shinise*, Buddhist & Gandhian sufficiency, Sen's *Capability Approach*) · Indigenous / First Nations / Tribal (*Seventh Generation*, kinship reciprocity, land-as-relative) · Latin American (*Buen Vivir*, Dependency/Structuralist), African (*Ubuntu*), and Islamic (risk-sharing, *riba* limits, *zakat*).
- **Panel B — Cross-Domain Specialist Panel:** Cybernetician (Ashby, Beer VSM/VEM, Koestler holons) · Soft-Systems Thinker (Ackoff, Checkland, Senge, Meadows — problem dissolution, mental models, leverage points) · Complexity Scientist (Arthur, Kauffman, Snowden — tipping points, path dependence, lock-in, fitness landscapes) · Political Scientist & Governance/Legal Practitioner (capture, blocking rights, liability, polarization) · Economic Historian & Anthropologist (Polanyi, Scott — cultural pluralism & *"Seeing Like a State"* legibility traps) · Cognitive/Organizational Psychologist (Tuesday-afternoon usability & acronym load) · AI/Sociotechnical Safety Reviewer (Goodhart's Law, nudging, Sybil attacks, small-team privacy).
- **Panel C — Skeptical Practitioners, Decision-Makers & Everyday Citizens:** Working SME entrepreneur, frontline employee & household parent (*"survive next quarter"*) · Practising Politician / Elected Mayor or Minister (*"4-year election cycle & Treasury sign-off"*) · Institutional Financier / Pension Trustee (*"paying retirees in 2045 without perpetual equities"*) · Trade Union / Works Council Representative (*"worker security & 4D Consequence Test protection"*).

**Mandatory Dedicated Live Fact-Checker Pass (`.agents/roles/fact_checker.md`):**
- Never invent anecdotes, stats, timeframes, or policy prescriptions; preserve explicit placeholders for verbatim author stories (pine staircase, Dutch Works Councils / WOR, Broadband Forum).
- Never state internal prioritization weights (e.g., `1×–8×`) as empirical facts.
- **Every external quote, author-year citation, historical claim, or empirical statistic MUST be live-verified** using a network-enabled Fact-Checker agent (`self` subagent with `search_web`, following `.agents/roles/fact_checker.md`) or be omitted.

## Stage 3 — Copy Editor & Proofreader (Voice & Governance)
- Plain, authoritative CEFR B1/B2 **UK English** economic prose (*organisation, behaviour, labour, optimise, prioritise, neighbourhood*) — zero corporate/OKR jargon (*"scoreboard"*, *"scorecard"*, *"paradigm shift"*), zero engineering jargon (*"canonical contact"*, *"multi-space federation"*), zero rigid/defiant strategic *"we refuse"* framing (use *"rule out"*, *"leave out"*, *"set aside"*, *"will not cross"* — enforced by `QA-2026-12-27-001`), zero euphemistic softening of *"problem"* into *"challenges"*, zero legacy `PTO`/`TEA` terms.
- **Zero Self-Help, Coaching, Homework & Prescriptive Solution-Pushing (Hard Gate):** Strictly prohibit timed offline exercises (`Offline (2/5/10 minutes)`), `> [!TIP] In Practice` coaching boxes, "What to Do" homework tables (*"Write one plain sentence…"*, *"Kitchen-Table Test"*, *"15-Minute First Test"*, *"Sunday/Friday reality check"*), softer workshop-facilitator prompts (*"Pause for a moment and test this against your surroundings…"*, *"Look around you…"*), or pushing prescriptive solutions. Frame **BUMPONOMICS®** as a clear lens for *seeing* reality and keep solutions as the action of last resort (hard rules mechanically enforced by `npm run test:governance`, softer facilitator tone audited during Stage 3 editorial review).
- **Author Sign-Off Before Deploying New Pages:** Present newly drafted pages for author review before committing, pushing, or deploying live.
- Canonical ledger name: **TRADE-OFFS** (*Time, Resources, Attention, Direction, Energy* vs. *Operating Environment, Future, Fairness, States-of-Beings*).
- Pass the **60-Second Recall Test** and `npm run test:governance` (**0 errors, 0 cognitive-load warnings**).
- **Mandatory Dedicated Proofreader Agent Pass:** Before any milestone release, live deploy, or print export, spawn independent read-only **Proofreader subagent(s)** (fanned out by Part) to line-by-line audit typos, UK English (`towards`, `realise`, `organisation`, `draught`), grammar/punctuation, broken Markdown/anchors, stale restructuring transitions, and trademark parity — closing every defect under Rule 42.

## Stage 4 — Art Director, Illustrator & Typesetter (Visual Proofing)
- Visually verify new/modified diagrams, layouts, and interactive UI in a live isolated browser tab before handoff (close test tab cleanly; leave zero viewport emulation active).
- Zero clipped Mermaid labels, zero tiny shrunk horizontal diagrams (use `flowchart TD` for 5-step loops), zero overlapping SVG labels.
- Verify clean `npm run build` (`0` dead links) and restart `vitepress preview` after every build.

## Stage 5 — Rights, IP Counsel & Publisher (IPR, Legal & Reader Journey)
- **Strict IP Protection (Invisible Scaffolding):** Never publish `@bumps/ontology`, raw code identifiers, 58-relation schemas, or downloadable `.ttl`/`.jsonld` files publicly on `www.bumponomics.com`.
- **Canonical Marks & Legal:** `Bumpconductor B.V.` (with periods), `BUMPS®`, `BUMPONOMICS®`, `BUMPSKILLS™`, `contact@bumpconductor.com`, `CC BY-NC-ND 4.0`.
- **Dignified Reader Journey:** Keep clean, non-pushy links to **[bumps.app](https://bumps.app)** and **[www.bumpconductor.com](https://www.bumpconductor.com)** on **About**, **Contact**, and **Conclusion & Next Steps**.
- **5-Journalist Press Review Test:** Before major milestones, test positioning against ***The Economist***, ***Financial Times***, ***The Guardian***, ***Wired***, and ***Harvard Business Review*** to catch acronym fatigue, missing human stories, and soft enforcement claims.
- **Downstream BUMPSKILLS™ Capability Capture:** After promoting new or majorly revised chapters to `status: active`, run `.agents/roles/bumpskills_extractor.md` to capture practical human training requirements into the private internal register (`docs/bumpskills-requirements.md`), keeping book prose strictly non-coaching.

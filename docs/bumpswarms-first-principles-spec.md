# BUMPSWARMS™ — First-Principles Complexity & Agent-Based Simulation Specification

> **Status:** Living Research Deliverable (Deliverable 2 — separated from Deliverable 1 book chapter `content/03-bumponomics/15b-bumpswarms.md`)  
> **Owner:** Ken Carroll / Bumpconductor B.V.  
> **Created:** 2026-12-28

---

## 0. Purpose & Deliverable Boundary

This document captures the first-principles theoretical derivation and formal specification for **Deliverable 2: the BUMPSWARMS™ Agent-Based Research Model**.

* **Deliverable 1 (Book — Live):** `4.6.4 Problem Swarms` (`content/03-bumponomics/15b-bumpswarms.md`) teaches the core insight to general readers — how organisations grow gradually as problems fragment into `BUMPS` and `LUMPS`, and where participants move once a bump loses its energy.
* **Deliverable 2 (This Specification — Research Lab):** Derives **BUMPSWARMS™** from pure first principles (environment physics → living actors → emergent problems → coordination & fragmentation → `+GIVE` dynamics) before coding a genuine, unscripted agent-based simulation.

---

## 1. The Postage-Stamp Environment ($n \times n$ Pixels)

Start with the simplest possible bounded world: a postage-stamp-sized grid of $n \times n$ pixels ($N = n^2$ discrete cells).

Before any living actors exist, the complexity of this environment is defined by **four irreducible dimensions**:

1. **Resolution / Parts ($N = n^2$):** The number of distinct cells (places/parts) in the environment.
2. **States per Pixel ($S$):** The number of distinct states each pixel can hold (e.g., $S = 2$ for binary on/off, or richer states representing terrain, resources, temperature, or energy).
   * Together, $N$ and $S$ define the raw **State Space / Ashby Variety**:
     $$V = S^{n^2}$$
   * Even a tiny $10 \times 10$ binary stamp has $2^{100} \approx 1.26 \times 10^{30}$ possible configurations.
3. **Coupling / Interdependence ($K$):** How strongly changing one pixel alters neighbouring or distant pixels (analogous to **Stuart Kauffman's $NK$ fitness landscapes**).
   * At $K = 0$, every pixel is an independent switch (high variety, *complicated* rather than *complex*).
   * At $K > 0$, local changes trigger ripple effects, cascades, and emergent structure.
4. **Dynamics Over Time ($T$):** Whether pixel states are frozen, evolve under autonomous physical rules, or react when interacted with.

### Functional Complexity vs. Uniformity and Noise
* **All-white (Uniformity):** Zero variety — static, predictable, lifeless.
* **Random TV Static (Maximum Entropy):** Uncoupled noise — unnavigable chaos.
* **Living / Functional Complexity:** Sits in the structured middle — **patterns that persist long enough to be sensed and acted upon, yet couple and shift enough to generate genuine surprise**.

---

## 2. Adding Living Actors ($A$)

Introducing $A$ living actors onto the $n \times n$ stamp transforms the system from pure physics into **living economics**.

### 2.1 Four Minimal Traits of a Living Actor
Unlike a passive pixel, an actor is a bounded local agent with four irreducible traits:

1. **Footprint & State-of-Being:** Occupies one or more pixels (*Place*) and requires specific local pixel states to maintain viability (health, energy, safety).
2. **Limited Sensor Window (Partial View):** Can read only a small local patch of pixels around itself — never the full $n \times n$ stamp simultaneously (grounding **DEBASE** and partial truths).
3. **Expectations & Needs (The Birth of Problems):** Without actors, the stamp contains only *states*, never *problems*. **A Problem (Bump) is born the instant an actor's expected or needed pixel state diverges from the actual pixel state (`Expected ≠ Actual`).**
4. **Finite Energy / Action Budget (*TRADE-OFFS*):** On each tick, an actor can spend strictly finite energy either to:
   * **Move** to another pixel (changing *Place* — e.g., leaving a hostile environment), or
   * **Modify** a local pixel's state (taking an *Action* / **SPARRING** to close the delta between expected and actual).

### 2.2 Three Qualitative Leaps in Complexity
Adding actors does not merely add variables; it multiplies complexity in three distinct ways:

1. **Perspective Divergence ($D$):** Two actors observing the exact same pixel can hold opposite stakes (one actor's viability is another's *Demise*). Total complexity is no longer just terrain $(N, S, K, T)$, but expands into **$(N, K, D)$** — directly grounding `4.4.5 Problem Complexity`.
2. **Reflexive Feedback & Unintended Side Effects:** Actors read pixels → form expectations → alter pixels → which alters what *other* actors perceive → who react by altering *more* pixels. Fixing one actor's pixel can accidentally create a bump on another actor's pixel (externalities, competition, and game theory emerge automatically).
3. **Coupled Thresholds (First-Principles Origin of Organisations):** When a pixel configuration is coupled to neighbours ($K > 0$) or requires more energy/capabilities to shift than any single actor possesses, **no solo actor can transform it alone**. Multiple actors must coordinate actions across adjacent pixels simultaneously — **the first-principles birth of an organisation (a BUMPSWARM)**.

---

## 3. Dual-Layer Bumps & The Computed BUMPSCAPE™ Lens (Option C)

**Decision (2026-12-29):** Adopt the **Dual-Layer Model** separating objective physical reality from relational problem topography:

### 3.1 Ground Layer — Objective $n \times n$ Pixel Reality
* No hardcoded "bump objects" exist in the underlying physics.
* Only the coupled $n \times n$ pixel grid ($N, S, K, T$) and living actors ($A$) exist as ground truth.
* Each pixel $p_{i,j}$ carries its actual physical state $x_{i,j}(t)$, coupled to neighbours via coupling degree $K$.

### 3.2 Computed Top Layer — The BUMPSCAPE™ Lens
A **Bump** is computed live wherever one or more actors experience a mismatch between their expected/needed state and actual pixel reality:

$$\Delta_{a}(p_{i,j}, t) = \big|E_{a}(p_{i,j}) - x_{i,j}(t)\big|$$

From that mismatch field, every physical dimension of a **Bump** emerges automatically:
* **Height (4D Severity):** Magnitude of the mismatch $\Delta$ scaled to living impact (*Discomfort → Disadvantage → Dysfunction → Demise*).
* **Breadth / Footprint:** Spatial area of connected coupled pixels ($K > 0$) sharing the mismatch, weighted by **multi-party corroboration** (*Proof-of-Problem* — how many distinct actors experience $\Delta > 0$ on that cluster).
* **Mass / Resistance:** Total energy required to shift the coupled pixel cluster to a stable new state without it snapping back via neighbour coupling $K$.
* **Literal DEBASE Lens:** Switching the visual overlay from Actor $a_1$'s perspective to Actor $a_2$'s perspective — or to the corroborated collective view — **literally redraws the contour mountains over the exact same underlying pixels**, proving visually that pixels are objective reality while bumps are relational.

---

## 4. Markov Blankets (Separation of Concerns), Collisions & Move-or-Spar Dynamics

**Decision (2026-12-29):** Do **not** narrow the model to commercial "supply chains" (which are merely one special case). Model emergence from two universal first-principles mechanisms:

### 4.1 Separation of Concerns via Nested Markov Blankets
Following **Judea Pearl** (1988) and **Karl Friston** (2013), every living actor — and every emergent organisation or swarm — exists as a bounded system separated from the rest of the $n \times n$ stamp by a **Markov blanket**:
* **Internal states:** The actor's (or swarm's) State-of-Being, expectations, and finite energy.
* **Sensory states (boundary in):** The partial window of surrounding pixels and neighbour signals it can read.
* **Active states (boundary out):** The local moves or pixel modifications it can execute.

Because finite energy and bandwidth prevent any single actor from absorbing the entire $n \times n$ environment, living systems scale through **separation of concerns** — forming nested Markov blankets (holons). Drawing, expanding, or coordinating blankets naturally spawns **interface bumps** along the boundaries between inside and outside, and between adjacent sub-blankets.

### 4.2 Two Universal Sources of Bumps (Collisions & Stresses)
Every bump on the stamp originates at a Markov blanket from two irreducible interactions:
1. **Actor ↔ Environment Collisions:** Bumping into pixel states that diverge from expected/needed viability conditions, or coupled terrain ($K > 0$) pushing back when altered.
2. **Actor ↔ Actor Collisions:** Overlapping footprints, conflicting expectations ($D$), or adjacent blankets exerting stress on each other's sensory/active boundaries — generating friction, competition, or the pressure to coordinate.

### 4.3 Local Actor Response (Move vs. Spar vs. Shared Blanket)
On each tick, an actor experiencing boundary stress $\Delta > 0$ allocates finite energy (**TRADE-OFFS**, split `1/k` if spanning multiple boundary stresses) across three local choices:
1. **Move (Shift Place / Blanket):** Relocate to calmer pixels when local stress exceeds viable transformation cost.
2. **Spar (Act Across the Blanket):** Modify local pixels to shrink $\Delta = |E_a - x|$ until **Negligible Gains** ($\Delta \le \epsilon$), while coupling $K > 0$ ripples stress to neighbouring cells.
3. **Couple Into a Shared Blanket (Swarm / Holon):** When an environmental or multi-actor stress exceeds a single blanket's capacity, nearby actors couple their sensory and active boundaries into a **higher-order Markov blanket** (an organisation), internally subdividing concerns as it grows — and uncoupling once $\Delta \le \epsilon$.

---

## 5. Measuring `+GIVE` on the $n \times n$ Stamp (Option 5C)

**Decision (2026-12-29):** Define **GIVE** (*Gross Increased Variety of Environment*) as a composite metric combining living viability with structured environmental variety:

$$\text{GIVE}(t) = \text{Viability}(t) \times \text{StructuredVariety}(t)$$

Where:
1. **Living Viability (`0 → 1`):** Fraction of living actors operating within safe 4D bounds (low prediction-error strain $\Delta$, positive energy reserve, zero collapse into *Demise*).
2. **Structured Variety (`0 → 1`):** Spatial Shannon entropy of pixel states across the $n \times n$ grid weighted by local spatial coherence (edge-of-chaos complexity):
   * **Dead uniformity** (all pixels identical) $\implies \text{StructuredVariety} = 0 \implies \text{GIVE} = 0$.
   * **Random TV static** (maximum entropy, zero coherence) $\implies \text{StructuredVariety} \to 0 \implies \text{GIVE} \to 0$.
   * **Destructive extraction / unmanaged collisions** $\implies \text{Viability} \to 0 \implies \text{GIVE} \to 0$.
   * **Manufactured busywork** $\implies$ burns energy without expanding either term $\implies \Delta\text{GIVE} \le 0$.
   * **Effective SPARRING & Nested Markov Blankets** $\implies$ shrinks 4D strain while sustaining rich, navigable pixel structure $\implies \mathbf{+\text{GIVE} > 0}$.

---

## 6. Implementation — Dual-Layer $n \times n$ Postage-Stamp Research Lab

Implemented directly from Sections 1–5 (zero hardcoded phases, pure local physics) in the local research sandbox (`scratch/bumpswarms_stamp_lab.html`):
* **Ground Layer:** Coupled $24 \times 24$ pixel field ($N = 576$, continuous state $x_{i,j} \in [0, 1]$, tunable neighbour coupling $K$, autonomous drift $T$).
* **Actors & Markov Blankets:** Autonomous agents with finite energy (*TRADE-OFFS*), local sensory/active blanket radius, perspective divergence $D$ (two distinct expectation cohorts), Move-vs.-Spar rules, and emergent coupled higher-order blankets (swarms/holons).
* **Literal DEBASE Lens Switcher:** Toggle live between *Ground Truth Pixels*, *Collective Corroborated BUMPSCAPE™*, *Cohort A Perspective*, and *Cohort B Perspective* — watching the computed bump topography redraw over the exact same underlying pixels.
* **Live Composite `GIVE(t)` Telemetry:** Real-time `Viability`, `Structured Variety`, `Actor Collisions`, `Nested Blankets`, and `GIVE = Viability × Structured Variety` sparkline.

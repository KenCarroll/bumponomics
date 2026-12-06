---
layout: doc
title: "Chapter 6: Beyond the Single Bottom Line"
---

# Chapter 6: Beyond the Single Bottom Line

In Chapter 5, we replaced the single-currency price tag with the six **TRADES** pillars. That solves the first half of economic blindness — seeing *what* an action really costs and creates.

Now we have to solve the second, even bigger half: **seeing *who* — and *what* — pays the bill.**

For centuries, conventional economics treated side effects on neighbors, communities, future generations, and living ecosystems as "externalities." That polite word did enormous damage. Calling a polluted river or an exhausted workforce an "externality" did not make the harm disappear; it simply moved the cost off the decision-maker's spreadsheet and onto someone else's life.

In **BUMPONOMICS™**, there are no invisible dumping grounds. Every TRADES impact is accounted for across **four explicit scopes** — bringing people, shared systems, and the living environment back inside the ledger.

---

## 1. The Four Scopes of Multi-Party Accounting

In `@bumps/ontology@4.5.0`, every impact entry in a TRADES ledger carries an **`affectedScope`** answering a plain question: *where did this effect actually land?*

| Affected Scope | Who or What Feels the Impact | Example of a Hidden Bill |
| :--- | :--- | :--- |
| **`self`** | The acting individual or team directly taking the move. | Working 70-hour weeks to hit a deadline — short-term output up, personal health and energy crashing. |
| **`others`** | Other identifiable participants — family members, customers, suppliers, neighbors, or frontline workers. | Cutting customer support staff to save money (`Resources`), forcing customers to spend hours (`Time` & `Attention`) fighting automated menus. |
| **`shared_system`** | The shared organization, community, market, or public infrastructure everyone relies on. | Skipping routine maintenance to boost this quarter's profit, leaving the shared grid or codebase fragile for whoever comes next. |
| **`ecosystem`** | The physical and biological environment — soil, water, air, climate, biodiversity, and local habitat. | Dumping untreated waste or stripping topsoil for cheap yield, degrading the living environment that makes all future activity possible. |

```mermaid
flowchart LR
  ACT["One Action<br/>(Single Move)"] --> S1["self<br/>Acting Participant"]
  ACT --> S2["others<br/>Affected People & Groups"]
  ACT --> S3["shared_system<br/>Community / Org / Infrastructure"]
  ACT --> S4["ecosystem<br/>Living Environment & Biosphere"]
  S1 & S2 & S3 & S4 --> BAL["Honest Multi-Party Balance<br/>(Who Gained? Who Paid?)"]
```

Look how much sharper every economic conversation becomes the moment you lay out those four rows. A move that looks like a huge win in the `self` column often turns bright red the instant you fill in `others`, `shared_system`, and `ecosystem`.

In `@bumps/ontology@4.5.0`, that multi-party balance is evaluated explicitly through **Fairness States** (`CANONICAL_FAIRNESS_STATES`): whether an exchange is **`equitable`**, **`asymmetric_strained`**, or **`extractive_unfair`**.

> [!TIP] Working Concept in Testing: **TRADE-OFFS**
> We are actively testing an expanded mnemonic alongside **TRADES** before deciding whether to formalize it in `@bumps/ontology`: **TRADE-OFFS** — pairing **T**ime, **R**esources, **A**ttention, **D**irection, **E**nergy, and **S**tates-of-Beings with the three systemic trade-off checks of **O**perating Environment (`GIVE`), **F**uture (long-term optionality), and **F**airness (`equitable` vs. `asymmetric_strained` vs. `extractive_unfair`).

---

## 2. Tracing Real States-of-Beings and Compasses

Multi-party accounting is not about vague guilt or abstract corporate slogans. `@bumps/ontology@4.5.0` keeps it concrete by linking each impact to two grounded anchors:

1. **Whose State-of-Being changed (`affectedParticipantId` & `affectedStateOfBeing`)?** Instead of saying *"stakeholders may be impacted,"* name the actual group, community, or habitat — and describe what genuinely improved or worsened for them.
2. **Which Compass item did it touch (`compassItemId`)?** Did this move advance a stated `direction`, cross an `anti_direction`, or violate a non-negotiable `boundary`?

When a team sees that an Action crosses a partner's `boundary` or pushes a community from `discomfort` into `dysfunction`, the conversation shifts immediately from *"Can we get away with this?"* to *"How do we redesign the Action so it works across all four scopes?"*

---

## 3. Ulrich's Boundary Critique in Practice

The hardest part of multi-party accounting is rarely math — it is **who gets to draw the boundary of what counts**.

Decision-makers naturally draw narrow boundaries around what is easy to measure and what directly benefits them. That is why **Boundary Critique** (`BoundaryJudgement` in `@bumps/ontology@4.5.0`) returns here as an economic guardrail. Before approving any consequential Action, test your ledger with three sharp questions:

1. **Whose voices are missing from this ledger?** If a group is absorbing real `others` or `shared_system` costs without a seat at the table, your map has a blind spot.
2. **Who speaks for the `ecosystem` scope?** Rivers, forests, soil, and future generations cannot attend a board meeting — so an honest Space explicitly assigns people, sensors, or ecological indicators to represent their State-of-Being.
3. **Are we transferring a problem or transforming it?** Pushing pain from `self` onto `others` or `ecosystem` is not problem-solving; it is cost-shifting.

---

## 4. From Honest Accounting to the Ultimate Scoreboard

Once you see every move across all six **TRADES** pillars (Chapter 5) and all four **affected scopes** (`self`, `others`, `shared_system`, `ecosystem`), a deeper pattern jumps off the page.

Many moves that look wildly "successful" in the short term secretly **shrink** the collective operating environment over time — locking people, businesses, and whole societies into dead ends that get harder and more expensive to escape every year.

In **Chapter 7**, we put a name on that trap — and introduce the ultimate viability scoreboard of Bumponomics: **GIVE (*Gross Increased Variety of Environment*) & Progress Traps**.

---

> [!NOTE] Ontology Reference
> See the live `@bumps/ontology@4.5.0` specifications for [Multi-Party Externality Accounting (`affectedScope`)](../06-appendix/04-ontology-atlas/03-trades-and-strata.md#multi-party-externality-accounting-affectedscope) and the [`boundary_critique`](../06-appendix/04-ontology-atlas/04-lenses-and-visualizations.md) diagnostic lens in the Living Ontology Atlas.

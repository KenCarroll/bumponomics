---
layout: doc
title: "Chapter 14: Macro — Urban Planning & National Bumpscapes"
---

# Chapter 14: Macro — Urban Planning & National Bumpscapes

Now zoom all the way out to the **Macro** stratum (`societal_ecosystem`): neighborhoods, cities, watersheds, energy grids, and nations.

At this scale, public life is often trapped in **ideological theater**. Competing political camps argue endlessly over abstract labels and pre-baked slogans while real, observable problems — housing affordability, aging care, water scarcity, grid bottlenecks, ecological decline — slide steadily from `disadvantage` into `dysfunction`.

**BUMPONOMICS™** proposes a pragmatic shift at the Macro scale: **Replacing Politics with Problems.** Not erasing democracy or human values, but grounding public debate in shared, verifiable **Situations**, **4D Severity**, honest **TRADES**, and **+GIVE** outcomes.

---

## 1. Grounding Macro Problems in Real Places (`GeoLocation`)

Macro problems are never purely abstract. They happen in real streets, river basins, transit corridors, and regions.

`@bumps/ontology@4.5.0` anchors Situations, Problems, Parts, and Results in real space using **`GeoLocation`** — complete with privacy-preserving **`precision`** controls so communities can map real geographic patterns (flood risk, air quality, clinic access, heat islands) without exposing vulnerable individuals.

When a city maps its Problems geographically instead of hiding them inside disconnected departmental reports, overlapping breakdowns immediately become visible: the same neighborhoods experiencing poor transit access often face higher heat exposure, longer emergency response times, and fewer green spaces.

---

## 2. Giving Living Ecosystems a Seat in the Graph

At the Macro scale, Level-0 Principle #1 — aligning our economic system with **individual, collective, and environmental States-of-Beings** — becomes unmistakable.

A city or nation cannot thrive if its rivers run dry, its pollinators vanish, or its soil degrades. In `@bumps/ontology@4.5.0`, the living environment is not reduced to an afterthought footnote:

- **`organic_life`** and **`habitat_guild`** allow ecological systems and living habitats to be represented directly as Participants and Parts whose States-of-Beings are tracked alongside human communities.
- Multi-party **TRADES** explicitly require **`ecosystem`** scope accounting on major public infrastructure, land-use, and industrial decisions.
- **GIVE** tests every national or urban investment against one uncompromising question: *does this expand our collective operating environment over the next 30 years, or does it lock us into a brittle `-GIVE` progress trap?*

---

## 3. Navigating Complexity with Bumpscapes and Bumpstrata

No human mind can hold ten thousand urban problems in a flat spreadsheet. That is why `@bumps/ontology@4.5.0` includes dedicated **2D and 3D Graph Lens Projections** (`GRAPH_LENS_PROJECTIONS`) designed for Macro navigation:

| Visual Lens | What It Shows | Why It Helps Citizens & Planners |
| :--- | :--- | :--- |
| **`bumpscape`** | A spatial landscape of active Situations, Problems (sized by 4D Severity), Trends, and Solutions. | Reveals where pressure is concentrating across a city or region at a glance. |
| **`bumpstrata`** | A 3D layered view separating Micro, Meso, and Macro strata planes (`uses3dStrataPlanes: true`). | Shows how national policy or macro Trends ripple down into local neighborhoods — and how local innovations scale upward. |
| **`fitness_landscape`** | How candidate Solutions and System configurations perform across changing conditions. | Helps planners spot local progress traps before pouring billions into rigid concrete. |

```mermaid
flowchart TB
  MAC["Macro Plane (National Policy & Climate Trends)"] -->|"shapes rules & resources"| MES["Meso Plane (Cities, Utilities & Industry Coalitions)"]
  MES -->|"shapes infrastructure & services"| MIC["Micro Plane (Neighborhoods, Households & Local Habitats)"]
  MIC -->|"4D Signals, Perspectives & +GIVE Evidence"| MAC
```

When citizens, planners, scientists, and local businesses look at the same **Bumpscape**, public debate changes character. Instead of shouting over left versus right, people look at the map together and ask: *where is the severity highest, what are the real TRADES across all four scopes, which Strategic Mode fits, and how will we know if it worked?*

Yet as we scale to millions of participants and thousands of signals, one final question becomes urgent: **what role should Artificial Intelligence play in this system — and how do we keep human sovereignty intact?** That is **Part V**.

---

> [!NOTE] Ontology Reference
> See the live `@bumps/ontology@4.5.0` specifications for [`societal_ecosystem`](../06-appendix/04-ontology-atlas/03-trades-and-strata.md#scales-of-organising-soo-bumponomic-strata) and the [2D / 3D Bumpscape Graph Projections](../06-appendix/04-ontology-atlas/04-lenses-and-visualizations.md#2d-3d-bumpscape-graph-projections-graph_lens_projections) (`bumpscape`, `bumpstrata`, `fitness_landscape`) in the Living Ontology Atlas.

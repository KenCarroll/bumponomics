---
layout: doc
title: "Chapter 10: Parts, Participants, Attributes & Emergence"
---

# Chapter 10: Parts, Participants, Attributes & Emergence

Everyone talks about "systems," yet when you ask ten people to point at a system and explain how to change it, the room quickly gets foggy.

A business feels broken even though every individual employee is smart and hardworking. A neighborhood traffic network jams every afternoon even though every driver is following the rules. A local waterway collapses even though no single farm or factory thought its share was big enough to matter.

This is **Emergence** — the moment when a composed whole develops properties and behaviours that none of its isolated pieces possess on their own. `@bumps/ontology@4.4.0` makes systems thinking concrete and executable through **Parts**, **Participants**, **Attributes & Behaviours**, and the **Holon System Model** (`BUMPS_HOLON_SYSTEM_MODEL`).

---

## 1. Parts, Participants, and Intrinsic Properties

Every real Situation is made of two living and structural ingredients:

- **Parts (`part`):** The physical, digital, institutional, or ecological components of a place or system — a supply chain, a river basin, a software service, a pricing rule, a building, or a sub-system.
- **Participants (`participant`):** The living actors — individuals, teams, organizations, communities, or ecological guilds — who act, hold perspectives, carry Compasses, and experience States-of-Beings.

Both Parts and Participants carry **intrinsic `attributes`** (properties like capacity, mutability, cost, or health) and **`behaviours`** (recurring actions, rhythms, or responses). Knowing what is `mutable` (can actually be changed) versus fixed immediately stops you from wasting TRADES fighting immutable physics or immovable constraints.

---

## 2. What Is a "System" in BUMPS®? The Holon Model

People often ask: *"Where is the `System` class in `@bumps/ontology`?"*

In `@bumps/ontology@4.4.0`, a **System** is not a separate silo disconnected from its components. Every `part` in BUMPS® is a **holon** — simultaneously a whole made of smaller parts *and* a part inside a larger whole (`BUMPS_HOLON_SYSTEM_MODEL`).

You work with any System in three natural steps:

1. **Zoom In — Model a Part as a System:** Mark any `part` as `partType: "system"` and decompose it into constituent Parts (`part_of`, `contains_place`) connected by real interaction edges: `flows_into`, `drives`, `bottlenecks`, `interfaces_with`, `spills_over_into`, and `depends_on`.
2. **Observe Emergence — Whole ≠ Sum of Parts:** Record emergent characteristics (`attributes` with `emergent: true`) and emergent dynamics (`behaviours` with `emergent: true` and `systemBehaviourType`) on the composed System, tracing them back to their constituent `sourceNodeIds`.
3. **Zoom Out — Holon Recursion & Boundaries:** Treat the composed System itself as a single `part` inside higher-order systems via `part_of`, and audit what stays inside versus what gets pushed outside using `BoundaryJudgement`.

```mermaid
flowchart TB
  subgraph SYS["System Holon (partType: 'system')"]
    P1["Part A"] -->|flows_into / drives| P2["Part B"]
    P2 -->|bottlenecks| P3["Part C"]
    P3 -->|spills_over_into| P1
  end
  SYS -->|"emergent: true<br/>(from sourceNodeIds)"| EM["Emergent System Behaviour<br/>(reinforcing_loop · bottleneck · oscillation · chaos)"]
  SYS -->|part_of| BIG["Higher-Order System<br/>(Zoom Out)"]
```

---

## 3. Recognizing the Eight Emergent System Behaviours

When Parts and Participants interact, `@bumps/ontology@4.4.0` names **eight recurring emergent dynamics** (`CANONICAL_SYSTEM_BEHAVIOUR_TYPES`) so you can spot them early instead of blaming individuals for structural traps:

- **`reinforcing_loop`**: A self-amplifying spiral (virtuous compounding or vicious collapse).
- **`balancing_loop`**: A stabilizing feedback mechanism that resists change and pulls the system back toward a target state.
- **`bottleneck`**: A single constrained Part limiting throughput across the entire System.
- **`oscillation`**: Repeated over-correction and under-correction caused by delayed feedback.
- **`escalation`**: Mutual ratcheting where two or more Participants intensify moves against each other.
- **`chaos`**: High sensitivity where tiny changes produce unpredictable, rapidly diverging outcomes.
- **`tragedy_of_commons`**: Individually rational moves draining a shared resource (`shared_system` / `ecosystem`) until it collapses for all.
- **`progress_trap`**: Short-term local wins that steadily contract variety (`-GIVE`) and lock in fragility.

Once you see that a `dysfunction` is driven by a `bottleneck`, an `oscillation`, or a `tragedy_of_commons`, you stop trying to lecture individuals harder and start redesigning the interactions (`dissolve` / `evolve`).

---

## 4. Closing Part III: Ready for Real-World Playbooks

You now hold the complete conceptual architecture of `@bumps/ontology@4.4.0`:
- **Part I:** The executable **Core SPAR Loop** (`Situations → Problems [4Ds] → Actions/Solutions → Results → Review & ING`).
- **Part II:** The honest economic ledger (**TRADES**, multi-party accounting, **GIVE & Progress Traps**).
- **Part III:** Real-world navigation (**Compasses**, **Trends & Forces**, and **Holon Systems & Emergence**).

In **Part IV — Micro, Meso & Macro Playbooks**, we put this entire executable system to work across real human scales: personal and family life, problem-organised businesses, coalitions and co-determination, and urban and national bumpscapes.

---

> [!NOTE] Ontology Reference
> See the live `@bumps/ontology@4.4.0` specifications for [`part`](../06-appendix/04-ontology-atlas/01-classes.md#part), [Emergent System Behaviour Types](../06-appendix/04-ontology-atlas/03-trades-and-strata.md#emergent-system-behaviour-types), and the [Holon System Model](../06-appendix/04-ontology-atlas/05-mental-models-and-holons.md#holon-system-model-bumps_holon_system_model) in the Living Ontology Atlas.

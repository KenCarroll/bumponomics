---
layout: doc
title: "Chapter 9: Trends & Forces"
---

# Chapter 9: Trends & Forces

Even the sharpest Compass and the best local SPARRING loop can be blind-sided if you only look inside your own room.

A small business can optimize its internal workflow every month and still get swept away by an energy-price spike, a regulatory shift, or a sudden change in AI tooling. A city can repair its drainage pipes one street at a time while regional rainfall intensity doubles over a decade.

In `@bumps/ontology@4.5.0`, these larger currents are first-class citizens of the graph: **Trends & Forces** (`trend`).

---

## 1. What Makes a Trend / Force Different from a Problem?

A **Problem** is a specific, localizable breakdown or unaddressed need affecting States-of-Beings inside your Situation. A **Trend / Force** is a directional current moving across the wider environment — something you usually cannot simply "fix" on your own, yet something that actively reshapes your Situations and Problems.

Examples of Trends & Forces include:
- Aging populations and shrinking local workforces
- Rapid drops in renewable energy and battery storage costs
- Spreading cognitive automation and AI agents across knowledge work
- Tightening ecological and water-table limits
- Shifting trade rules, supply-chain localization, or public trust

Notice that a Trend is **not automatically good or bad**. The exact same force — say, cheaper local solar storage or new AI tools — can act as a **headwind** for an inflexible legacy business and a **tailwind** for a nimble problem-organised team.

---

## 2. Reading a Force Clearly: Direction, Strength, Velocity, Horizon

To avoid vague hand-waving about "the future," `@bumps/ontology@4.5.0` characterizes each **Trend / Force** along four simple, practical dimensions:

1. **Direction:** Is this force pushing *with* your Compass (a tailwind), pushing *against* it (a headwind), or creating cross-pressure?
2. **Strength:** Is it a weak early signal, a moderate steady pressure, or a dominant structural force reshaping the whole field?
3. **Velocity:** Is it moving slowly over decades, accelerating year by year, or hitting as a sudden step-change?
4. **Horizon:** Is it already landing *now*, arriving in the near term, or building on the long-term horizon?

```mermaid
flowchart LR
  TF["Macro Trend / Force<br/>(Direction · Strength · Velocity · Horizon)"] -->|"intensifies / triggers"| S["Local Situation"]
  TF -->|"acts as tailwind"| SOL["New Solution Blueprints"]
  TF -->|"acts as headwind"| P["Escalating 4D Problems"]
  S --> P
```

---

## 3. Broad Scanning Without Schema Lock-In

When a team sits down to scan Trends & Forces, it helps to look across multiple angles so you do not miss an entire category of change. Many practitioners use classic broad scanning prompts — **Political, Economic, Social, Technological, Environmental, and Legal (PESTEL)** — as a lightweight checklist during sensing sessions.

In BUMPS®, checklists like PESTEL are **useful thinking prompts, not rigid cages**. `@bumps/ontology@4.5.0` deliberately avoids locking you into six fixed boxes. Instead, you capture any real force as a `trend` node, tag or link it to the specific `situation`s, `problem`s, or `part`s it affects, and let the graph show you where multiple forces are converging.

---

## 4. Riding Tailwinds, Cushioning Headwinds

The practical payoff of mapping **Trends & Forces** is leverage:

- **Stop fighting massive headwinds with tiny patches (`resolve`).** When a structural force is steadily pushing a system toward `dysfunction`, patching the old model wastes your TRADES. Use the force as an early signal to **curve-jump** (`evolve` or `dissolve`) while you still have energy and options.
- **Harness tailwinds intentionally.** When a broader shift makes a cleaner, more resilient Solution cheaper or easier than it was five years ago, connect your Actions directly to that current so reality helps do the heavy lifting.

Yet Trends & Forces are only half of why systems behave unexpectedly. The other half happens *inside* the system itself — when **Parts** and **Participants** interact to produce **Emergence**. That is the focus of **Chapter 10**.

---

> [!NOTE] Ontology Reference
> See the live `@bumps/ontology@4.5.0` specifications for [`trend`](../06-appendix/04-ontology-atlas/01-classes.md#trend) and its sovereign relations in the [Living Ontology Atlas](../06-appendix/04-ontology-atlas/02-relations.md).

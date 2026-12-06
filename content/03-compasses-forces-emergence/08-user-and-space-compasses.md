---
layout: doc
title: "Chapter 8: User & Space Compasses"
---

# Chapter 8: User & Space Compasses

If you do not know what you stand for — and what you refuse to accept — every urgent problem will pull you in a different direction. You will stay busy, burn through your **TRADES**, and end up somewhere you never wanted to go.

Traditional organizations try to solve this with framed "mission statements" and five-year strategic plans. Too often, those documents sit in a drawer, disconnected from daily decisions, because they are written as vague slogans rather than living navigation tools.

In `@bumps/ontology@4.4.0`, navigation is lightweight, personal, and executable: every **Participant** (user) and every shared **Space** carries a living **Compass**.

---

## 1. The Three Elements of a Compass

A BUMPS® **Compass** (`CompassItem`) does not require a 40-page strategy binder. It uses just three crisp, human building blocks:

| Kind | Plain Meaning | What It Protects Against |
| :--- | :--- | :--- |
| **`direction`** | Where we are intentionally moving toward — the lived States-of-Beings and capabilities we want to cultivate. | Aimless drift and reacting only to whoever shouts loudest. |
| **`anti_direction`** | What we are actively moving *away* from — patterns, dependencies, or ways of working we refuse to drift into. | Slow mission creep and accidentally copying broken habits. |
| **`boundary`** | Hard, non-negotiable guardrails — ethical, legal, safety, financial, or ecological lines we will not cross even for a tempting gain. | Short-term shortcuts that trigger `dysfunction`, `demise`, or `-GIVE` progress traps. |

```mermaid
flowchart LR
  D["direction<br/>(Where we move toward)"] --> COMP["Living Compass<br/>(User or Space)"]
  A["anti_direction<br/>(What we move away from)"] --> COMP
  B["boundary<br/>(Hard lines we never cross)"] --> COMP
  COMP --> EVAL["Guides Actions, TRADES<br/>& Review Decisions"]
```

Notice why **`anti_direction`** and **`boundary`** are just as important as **`direction`**. Often, people and teams struggle to agree on a perfect utopian picture of the future — yet they can agree in five minutes on what is clearly broken (`anti_direction`) and which lines must never be crossed (`boundary`). Having all three gives you a realistic, resilient way to steer.

---

## 2. User Compasses vs. Space Compasses

A healthy system respects both **individual autonomy** and **collective coherence**:

- A **User Compass** belongs to the individual participant. It expresses your personal priorities, your capacity limits, and the lines you will not cross for any employer, project, or institution.
- A **Space Compass** belongs to a shared Space (a family, a startup, a cooperative, a city initiative, or a coalition). It expresses what brings these participants together and what boundaries govern their shared work.

When a Space proposes an Action, every participant can check it against both the Space Compass and their own User Compass. If a proposed move violates a member's `boundary`, that conflict surfaces openly *before* resentment or quiet sabotage sets in.

---

## 3. Mapping Everyday Language: Direction → Mission

One of the biggest barriers when people adopt a new framework is feeling forced to throw away familiar words like **"Direction"** and **"Mission."**

`@bumps/ontology@4.4.0` solves this directly through the **Fractal Work Model** (`BUMPS_FRACTAL_WORK_MODEL`):

1. **Direction = Your Living Compass:** Your experienced Situations, Perspectives, and Problems shape your self-authored Compass (`direction`, `anti_direction`, `boundary`). Direction is not invented in a vacuum; it grows out of real lived contact with BUMPS®.
2. **Mission = Your Root BUMPS Space:** A **Mission** is simply the coherent set of root Problems a Space and its Participants choose to stand in front of, anchored by their Compass and the desired Results they want to bring into the world.

Look how grounding that is. Instead of a hollow mission statement hanging on a wall, your **Mission** is live, inspectable, and connected directly to real Problems, real Actions, and real Results. If the world shifts and your root Problems change, your Mission updates honestly with reality.

---

## 4. Steering Without Rigidity

A Compass is not a railroad track. A railroad track forces you down one fixed line even if the bridge ahead has washed out. A Compass tells you which way is north while leaving you completely free to adapt your route when new obstacles or tailwinds appear.

And in the real world, the terrain *is* always moving — pushed by larger forces outside any single Space's control. In **Chapter 9**, we look at how to sense and navigate those **Trends & Forces**.

---

> [!NOTE] Ontology Reference
> See the live `@bumps/ontology@4.4.0` specifications for [`space`](../06-appendix/04-ontology-atlas/01-classes.md#space) (`compassItems`), [`participant`](../06-appendix/04-ontology-atlas/01-classes.md#participant), and the [Fractal Work Model](../06-appendix/04-ontology-atlas/05-mental-models-and-holons.md#fractal-work-model-bumps_fractal_work_model) in the Living Ontology Atlas.

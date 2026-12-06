---
layout: doc
title: "Chapter 3: Actions, Solutions & Results"
---

# Chapter 3: Actions, Solutions & Results

Once a Situation is clear (Chapter 1) and a Problem has passed 4D Severity triage and Proof-of-Problem (Chapter 2), you face the moment of truth: **what are you actually going to do?**

This is where most projects quietly go off the rails. Teams confuse an inspiring idea with a concrete move. They pick the wrong type of response for the problem in front of them. They act without deciding in advance what would prove them wrong. And when the dust settles, they celebrate activity instead of measuring what actually changed.

The **A** and **R** in **SPAR** — **Actions** (paired with reusable **Solutions**) and **Results** — are built to stop those four failures cold.

---

## 1. Actions vs. Solutions: Moves vs. Blueprints

In everyday conversation, people use "action" and "solution" as synonyms. In `@bumps/ontology@4.2.1`, keeping them distinct brings immediate clarity:

- An **Action** is a concrete, time-bound move taken by real participants in a specific place and moment. Every Action consumes real **TRADES** — Time, Resources, Attention, Direction, Energy, and States-of-Beings (which we explore in full in Part II).
- A **Solution** is a reusable blueprint, method, tool, or pattern that can be tested, adapted, and applied across multiple situations.

Think of the difference between a **recipe** and **cooking dinner tonight**. The recipe is the Solution. Actually buying the ingredients, turning on the stove, and serving the meal at 7:00 PM is the Action.

Why does this distinction matter? Because a great Solution blueprint does nothing sitting in a slide deck — only an Action changes reality. And conversely, when an Action works well, capturing the underlying Solution blueprint lets other teams reuse what worked instead of reinventing it from scratch.

---

## 2. Picking the Right Strategic Mode

Not every problem should be "fixed" the same way. Sometimes the smartest move is to leave a harmless annoyance alone. Sometimes patching a symptom buys vital breathing room. And sometimes the only honest move is to redesign the structure so the problem can no longer exist.

`@bumps/ontology@4.2.1` defines **six canonical Strategic Modes** (`StrategicMode`) for how an Action or Solution responds to a Problem:

| Strategic Mode | Plain Meaning | When It Fits |
| :--- | :--- | :--- |
| **`absolve`** | Ignore, accept, or intentionally do nothing. | Low-severity `discomfort` where the cost of acting outweighs the harm, or where the problem will naturally fade. |
| **`resolve`** | Apply a practical patch or workaround to get back to "good enough." | Urgent relief is needed now to stop bleeding while a deeper move is prepared. |
| **`revolve`** | Cycle between familiar fixes without changing the underlying rules. | Usually a warning sign — recognize it so you stop repeating the same failed loop. |
| **`solve`** | Engineer a rigorous, optimal fix inside the existing system rules. | The system's core structure is healthy, and the problem is well-defined and bounded. |
| **`evolve`** | Adapt capabilities, habits, or structures over time to outgrow the problem. | Conditions are shifting continuously and no single static fix will hold. |
| **`dissolve`** | Redesign the system or its rules so the problem ceases to exist. | The existing structure itself keeps generating the problem; patching only feeds the loop. |

> [!TIP] Deep Dive
> For full decision checklists and worked examples of all six modes, see [The Six BUMPS Response Classes](../06-appendix/02-the-six-response-classes.md) in the Appendix.

Most frustration in organizations comes from a **mode mismatch**: applying `resolve` (endless patching) to a problem that requires `dissolve`, or trying to `dissolve` an entire system when a clean `solve` would fix the bottleneck in a week. Naming your Strategic Mode out loud forces honesty before you commit resources.

---

## 3. Setting Your Prove-Us-Wrong Test Before You Act

Every Action is a bet about how the world will respond. Even smart, well-intentioned teams fall in love with their own bets — and once they invest time and pride, they start explaining away bad results instead of learning from them.

To protect against wishful thinking, `@bumps/ontology@4.2.1` embeds **Popperian Falsification** (`falsificationCriteria`) right into the deciding stage. Before you launch an Action, write down one plain sentence:

> *"If we do X, and by [date/deadline] we do NOT see [specific observable signal] — or if we DO see [specific harm] — then our bet is falsified and we will stop, pivot, or rethink."*

```mermaid
flowchart LR
  P["Qualified Problem<br/>(4D Severity + PoP)"] --> M["Choose Strategic Mode<br/>(absolve / resolve / solve / evolve / dissolve)"]
  M --> A["Deliberate Action<br/>(Uses Solution Blueprint + Falsification Criteria)"]
  A --> R["Observed Result<br/>(Real-World Evidence + TRADES Impact)"]
  R -->|Falsified or incomplete| P
```

Notice what happens when you set falsification criteria *before* acting:

1. **You lower the ego cost of being wrong.** Stopping a failing Action stops feeling like personal defeat; it becomes proof that your learning loop works.
2. **You prevent zombie projects.** Initiatives can no longer drag on for years on vague promises of "long-term alignment."
3. **You sharpen the Action itself.** If you cannot name a single observable signal that would prove your Action failed, you probably do not know what it is supposed to achieve.

---

## 4. Results: Observing Reality, Not Intentions

A **Result** is not a summary of how hard you worked. It is what actually changed in the real world after the Action ran.

Honest Result tracking asks three disciplined questions:

1. **Did the target Problem's 4D Severity actually drop?** Did `dysfunction` move down to `discomfort`, or did it simply shift somewhere else?
2. **What were the real TRADES?** How much Time, Resources, Attention, Direction, Energy, and State-of-Being did the move actually consume — not just for you, but for others, the shared system, and the ecosystem?
3. **Did our falsification criteria trigger?** Did reality confirm our hypothesis, partially support it, or prove it wrong?

When a Result is recorded honestly — whether it succeeded, failed, or produced an unexpected side effect — the SPAR loop becomes a compounding engine. Every Result feeds directly back into the **Situation**, updating the map with real evidence rather than guesses.

That brings us to the final beat of the Core SPAR Loop (Chapter 4): **Reviewing** the evidence and knowing when to keep iterating — and when to stop cleanly because you have reached **Negligible Gains (`ING`)**.

---

> [!NOTE] Ontology Reference
> See the live `@bumps/ontology@4.2.1` specifications for [`action`](../06-appendix/04-ontology-atlas/01-classes.md#action), [`solution`](../06-appendix/04-ontology-atlas/01-classes.md#solution), [`result`](../06-appendix/04-ontology-atlas/01-classes.md#result), [Strategic Response Modes](../06-appendix/04-ontology-atlas/03-trades-and-strata.md#strategic-response-modes), and the [`popperian_falsification`](../06-appendix/04-ontology-atlas/04-lenses-and-visualizations.md) lens in the Living Ontology Atlas.

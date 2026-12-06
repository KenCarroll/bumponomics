---
layout: doc
title: "Chapter 2: Problems & 4D Severity"
---

# Chapter 2: Problems & 4D Severity

## Call a Problem a Problem

Modern workplaces have invented a strange habit: they refuse to use the word *problem*.

Instead, they talk about "challenges," "opportunities for alignment," or "areas for growth." It sounds polite, and it quietly ruins decision-making. When you soften a real problem into a vague buzzword, nobody knows how serious it is, who is actually hurt by it, or whether it deserves real attention.

**BUMPONOMICS™** takes the opposite stance. Call a problem a problem.

A **Problem** is not a character flaw, and it is not a sign of failure. It is an observable gap between what a Situation is doing right now and what is needed for people, organizations, or living systems to stay healthy and capable. Problems are the fuel of progress — *Big Unsolved Meaningful Problems worth Solving®* — because every genuine improvement in human history started when someone named a real problem clearly enough to act on it.

---

## Breaking a Situation Into Real Problems

A messy Situation rarely contains just one problem. Usually, it contains several tangled together.

Suppose a regional clinic is struggling with long waiting times. If the team writes down *"Healthcare is broken"* as their problem, they will get nowhere. That is too big and too blurry to act on.

Instead, they look at the Situation and the Perspectives they gathered in Chapter 1, and they pull out distinct, testable **Problems**:
- Patients with routine prescription renewals are filling slots meant for urgent visits.
- Front-desk staff spend two hours every morning re-typing paper forms into an outdated system.
- Evening shift nurses are burning out because handover notes are incomplete.

Each of those is concrete. Each has real people experiencing it. Each can be checked against reality.

---

## 4D Severity: Measuring How Hard a Problem Hits

Not all problems deserve the same urgency. A mildly annoying website menu is not the same as a failing bridge or an exhausted workforce.

If a team treats every annoyance as an emergency, people burn out. If a team ignores slow-building damage until something collapses, the cost multiplies tenfold.

To sort problems honestly, `@bumps/ontology@4.2.1` uses **4D Severity** — four escalating levels with doubling weights (`1 → 2 → 4 → 8`):

| Level | Weight | Plain Meaning | What It Looks Like |
| :--- | :---: | :--- | :--- |
| **Discomfort** | `1` | Annoying or uncomfortable | Clunky tools, minor delays, awkward layouts. Life goes on, but quality drops. |
| **Disadvantage** | `2` | Unfair or holding people back | Unequal access, wasted talent, rising costs that lock some people out while others cruise ahead. |
| **Dysfunction** | `4` | Broken and not working | Core routines fail repeatedly. People invent fragile workarounds just to survive the day. |
| **Demise** | `8` | Serious harm or collapse | Safety risks, bankruptcy, irreversible ecological loss, or systemic breakdown. |

```mermaid
flowchart LR
  D1["Discomfort<br/>Weight: 1<br/>Annoying"] --> D2["Disadvantage<br/>Weight: 2<br/>Holding people back"]
  D2 --> D3["Dysfunction<br/>Weight: 4<br/>Broken & failing"]
  D3 --> D4["Demise<br/>Weight: 8<br/>Harm or collapse"]
```

Notice why the weights double (`1, 2, 4, 8`) instead of stepping linearly (`1, 2, 3, 4`). Eight minor discomforts do not equal a collapse — yet a single **Demise** problem demands immediate protection before anyone polishes a minor annoyance.

Even better: **4D Severity** gives groups a shared language. Instead of shouting *"This is urgent!"* louder than the next person, a team can ask calmly: *"Is this Discomfort, Disadvantage, Dysfunction, or Demise — and for whom?"*

Because severity depends on where you stand. What looks like mild **Discomfort** from a headquarters spreadsheet may already be **Dysfunction** on the front line. That is why Chapter 1's Perspectives matter so much before you score severity.

---

## Proof-of-Problem: Earning the Right to Act

Before committing scarce time, energy, or money to fix a problem, **BUMPONOMICS™** asks one grounding question: **Can we prove this problem is real?**

We call this **Proof-of-Problem (PoP)**. It is a simple three-part check that keeps groups from chasing ghosts, vanity projects, or AI-generated guesses:

1. **Human grounding.** Real participants — not just an algorithm or a rumor — attest that this problem actually exists in their lived reality.
2. **Observable evidence.** There is something checkable you can point to: a recurring failure, a measurable delay, a clear constraint, or converging Perspectives (`same_for_me`).
3. **Clear stakes.** You can state what happens if nothing changes — which 4D Severity level is at play, and who carries the cost.

Proof-of-Problem does not require a 100-page report. In personal life, it can take two minutes of honest reflection. In a large organization or public system, it protects millions of euros and thousands of hours from being poured into the wrong target.

---

## Problems Are Signals, Not Sentences

Once a problem is named clearly, scored honestly with 4D Severity, and grounded with Proof-of-Problem, something shifts in the room.

Anxiety turns into focus.

You are no longer staring at a vague fog of stress. You have a defined target, a clear sense of urgency, and a shared understanding of who is affected. Now — and only now — you have earned the right to ask the next question in the SPAR loop:

*What deliberate move should we make, and how will we know if it actually worked?*

That is the subject of Chapter 3.

---

> [!NOTE] Ontology Links (`@bumps/ontology@4.2.1`)
> See [`problem`](../06-appendix/04-ontology-atlas/01-classes.md#problem) and the full [4D Severity specification](../06-appendix/04-ontology-atlas/03-trades-and-strata.md#4d-severity-scale) in the Living Ontology Atlas.

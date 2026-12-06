---
title: "The WHO'S Framework"
layout: doc
---

# The WHO'S Framework: Mapping Actor Positions in a BUMP

## Overview

The **WHO'S framework** is a core component of the BUMPS methodology. It provides a structured way to identify the roles, behaviours, interests, and impacts associated with actors in any problematic situation.

Rather than categorising individuals into fixed personality types, WHO'S identifies **contextual positions** that actors occupy in relation to a specific BUMP and its potential transformation.

---

## The Four WHO'S Positions

### W — Weaponizing
**How the problem is exploited for advantage.**

* **What to investigate:** Who benefits from exploiting the problem, and does this sustain or amplify it?
* **Focus:** Look for actors who use an unresolved issue for political leverage, budget expansion, or market dominance. Distinguish between simply benefiting from a problem and deliberately reproducing it.

### H — Hindering
**Actions that obstruct or delay a particular transformation.**

* **What to investigate:** Who or what is blocking change, and why?
* **Focus:** Resistance is not necessarily self-serving or irrational. A gatekeeper might be protecting safety, compliance, or essential institutional knowledge. Evaluate the observable effect on a specific transformation, not an assumed fear of irrelevance.

### O — Orchestrating
**Who coordinates, shapes, or influences the situation.**

* **What to investigate:** Who is shaping events, relationships, resources, or interventions?
* **Focus:** Orchestrators can coordinate resources and relationships for better or worse. Focus on their active role in directing change or maintaining the status quo.

### S — Suffering
**Who bears the problem's consequences.**

* **What to investigate:** Who pays the price, how, and to what extent?
* **Focus:** Identify who absorbs the physical, emotional, or financial impact. Note that a sufferer might also occupy other positions (for example, hindering a transformation because they fear it carries additional risks).

---

## Core Principles

1. **Positions, Not Personalities:** An actor can occupy multiple positions simultaneously. For example, a hospital administrator might experience the pressure of a broken system (*Suffering*), coordinate a new initiative (*Orchestrating*), block a specific change due to safety concerns (*Hindering*), and use the crisis to secure more funding (*Weaponizing*).
2. **Evidence Over Assumption:** Avoid assigning motivations (such as "power capture") without evidence. Document observed behaviour, hypotheses about motivation, and the level of uncertainty.
3. **Conditional Alignment:** Do not assume a "Hindering" actor is universally opposed to transformation. They may oppose a *specific* intervention's timing, distribution of costs, or implementation details.
4. **Power and Agency:** Always consider cross-cutting attributes. Who has decision-making authority? Who controls resources? Who experiences the consequences but lacks the power to act?

---

## Integration with the BUMPS Methodology

WHO'S acts as the critical bridge between analyzing a problem and executing a transformation. It operates in sequence with the Six Response Classes and the PTO Framework:

1. **WHO'S involved?** *(Actor Mapping: W, H, O, S)*
2. **What responses are available?** *(Six Classes: Absolve, Dissolve, Resolve, Solve, Revolve, Evolve)*
3. **What transformations do we undertake?** *(PTO: Problems &rarr; Transformations &rarr; Outcomes)*

> **Example:** A Weaponizing actor might choose **Revolve** to sustain a problem for personal advantage. An Orchestrating actor might choose **Dissolve** to change the conditions that produce it. A Suffering actor might choose **Absolve** to escape the burden, or **Evolve** to turn the experience into a new capability.

---

## App UX & Implementation Guidelines

When integrating WHO'S into the BUMPS platform ([www.bumps.app](https://www.bumps.app)), adhere to the following design rules:

* **Multi-Select Positions:** Allow users to tag a single actor with multiple WHO'S positions. Never force an exclusive categorization.
* **Actor Profiles:** For each identified actor, the UI should capture:
  * **Position(s):** W, H, O, and/or S.
  * **Interests:** What they want to protect, achieve, or change.
  * **Influence & Agency:** What they can decide, control, or do.
  * **Evidence:** What supports the current assessment.
  * **Perspective:** How they understand the problem.
* **Iterative Mapping:** Position WHO'S as an ongoing inquiry, not a mandatory tollgate. Users should be able to revisit and update actor maps as the transformation unfolds and new evidence emerges.
* **AI Guardrails:** If using AI to assist in mapping, the system must not automatically infer malicious intent (such as Weaponizing) simply because an actor opposes a change. AI should prompt users with inquiry questions rather than making conclusive judgments.

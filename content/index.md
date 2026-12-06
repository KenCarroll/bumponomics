---
id: 3c889597-fdeb-4e10-ae8c-9c1d0f520b50
title: "BUMPONOMICS® — Progress Starts With Problems"
description: "A new economic theory where transforming problems into better problems drives human, organizational, and ecological progress."
order: 0
status: active
layout: home

hero:
  name: "BUMPONOMICS®"
  text: "Progress Starts With Problems."
  tagline: "BUMPONOMICS is a new economic theory built on a simple truth: we don't advance by merely fixing what breaks — we advance by transforming problems into better problems that expand our collective operating environment."
  image:
    src: /bumps-logo.svg
    alt: BUMPS Logo
  actions:
    - theme: brand
      text: Read Part I →
      link: /01-the-economic-situation/00-part-1-summary
    - theme: alt
      text: Table of Contents
      link: /contents
---

<div class="landing-sections">

<section class="shift-section">
  <div class="section-eyebrow">THE SHIFT</div>
  <h2 class="section-heading">What changes when problems become the engine of economics</h2>
  <p class="section-lead">
    Modern economics measures success primarily through aggregate output and market transactions — leaving human well-being, institutional resilience, and ecological carrying capacity as secondary afterthoughts. BUMPONOMICS builds a self-correcting economic framework that puts them at the center.
  </p>

<div class="shift-table" role="region" aria-label="Comparison between Today's GDP Economy and BUMPONOMICS">
<div class="shift-header">
<div class="shift-col-dim">Question</div>
<div class="shift-col-old">Today's GDP Economy</div>
<div class="shift-col-new">BUMPONOMICS</div>
</div>
<div class="shift-row">
<div class="shift-col-dim">What's important?</div>
<div class="shift-col-old"><span class="mobile-label">Today's GDP Economy</span>Aggregate output and market transactions (GDP) — where rebuilding after disasters and treating preventable harm both register as growth.</div>
<div class="shift-col-new"><span class="mobile-label">BUMPONOMICS</span><strong>States of beings and the state of our environment</strong> — expanding real options, resilience, and what makes life thrive for people and planet.</div>
</div>
<div class="shift-row">
<div class="shift-col-dim">Why is it important?</div>
<div class="shift-col-old"><span class="mobile-label">Today's GDP Economy</span>Unpriced human, social, and ecological costs accumulate outside the price signal until breakdown forces costly intervention.</div>
<div class="shift-col-new"><span class="mobile-label">BUMPONOMICS</span>Personal, business, and planetary survival are linked — aligning our individual, organizational, and societal layers is the only game that makes sense.</div>
</div>
<div class="shift-row">
<div class="shift-col-dim">How do we get there?</div>
<div class="shift-col-old"><span class="mobile-label">Today's GDP Economy</span>Acts primarily on problems that can be priced and monetized; unpriced breakdowns sit outside the ledger as "externalities," addressed reactively after damage is done.</div>
<div class="shift-col-new"><span class="mobile-label">BUMPONOMICS</span><strong>Embrace all real problems — priced or unpriced — as necessary stepping stones to progress</strong>, turning today's problems into better problems through a self-correcting system. <strong>No problems, no progress.</strong></div>
</div>
</div>
</section>

</div>

<style>
.VPHero {
  padding-bottom: 24px !important;
}

@media (min-width: 960px) and (max-width: 1180px) {
  .VPHero .image-src {
    max-width: min(240px, 100%) !important;
    max-height: min(240px, 100%) !important;
  }
}

.VPHero .actions {
  padding-top: 24px !important;
}

.VPHero .action .VPButton {
  padding: 0 24px !important;
  line-height: 44px !important;
  font-size: 0.98rem !important;
}

.VPHome .vp-doc {
  padding-top: 0 !important;
}

.landing-sections {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 0 3.5rem;
  box-sizing: border-box;
}

.shift-section {
  padding: 1.5rem 0 0;
}

.section-eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.5rem;
}

.section-heading {
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.25;
  margin: 0 0 0.75rem !important;
  border-top: none !important;
  padding-top: 0 !important;
}

.section-lead {
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  max-width: 740px;
  margin: 0 0 1.75rem;
}

.shift-table {
  width: 100%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  overflow: hidden;
  background: var(--vp-c-bg);
  box-sizing: border-box;
}

.shift-header,
.shift-row {
  display: grid;
  grid-template-columns: minmax(150px, 0.85fr) minmax(0, 1.1fr) minmax(0, 1.25fr);
}

.shift-header {
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--vp-c-text-2);
}

.shift-header > div,
.shift-row > div {
  padding: 1.1rem 1.25rem;
  min-width: 0;
  box-sizing: border-box;
}

.shift-header .shift-col-new {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.shift-row {
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 0.95rem;
  line-height: 1.6;
}

.shift-row:last-child {
  border-bottom: none;
}

.shift-row .shift-col-dim {
  font-weight: 700;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
}

.shift-row .shift-col-old {
  color: var(--vp-c-text-2);
  border-left: 1px solid var(--vp-c-divider);
}

.shift-row .shift-col-new {
  color: var(--vp-c-text-1);
  background: color-mix(in srgb, var(--vp-c-brand-soft) 45%, var(--vp-c-bg));
  border-left: 1px solid var(--vp-c-divider);
}

.mobile-label {
  display: none;
}

@media (max-width: 768px) {
  .shift-header {
    display: none;
  }

  .shift-row {
    grid-template-columns: 1fr;
  }

  .shift-row > div {
    padding: 0.9rem 1.1rem;
  }

  .shift-row .shift-col-dim {
    font-size: 0.95rem;
    padding-bottom: 0.65rem;
    border-bottom: 1px solid var(--vp-c-divider);
  }

  .shift-row .shift-col-old,
  .shift-row .shift-col-new {
    border-left: none;
  }

  .shift-row .shift-col-new {
    border-top: 1px solid var(--vp-c-divider);
  }

  .mobile-label {
    display: block;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 0.25rem;
    color: var(--vp-c-text-3);
  }

  .shift-row .shift-col-new .mobile-label {
    color: var(--vp-c-brand-1);
  }
}

@media (max-width: 639px) {
  .VPHero .name {
    font-size: clamp(30px, 9.5vw, 44px) !important;
    line-height: 1.1 !important;
  }
  .VPHero .text {
    font-size: clamp(20px, 6vw, 26px) !important;
  }
}
</style>

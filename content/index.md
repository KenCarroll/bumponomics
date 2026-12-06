---
id: 3c889597-fdeb-4e10-ae8c-9c1d0f520b50
title: "BUMPONOMICS® — An Economy Built to Self-Correct"
description: "A new economic theory that turns real problems into lasting progress across people, organizations, and the living environment."
order: 0
status: active
layout: home

hero:
  name: "BUMPONOMICS®"
  text: "An Economy Built to Self-Correct."
  tagline: "Today's economy grows by ignoring what it breaks. BUMPONOMICS is a new economic theory that turns real problems into lasting progress."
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

<section class="pillars-section">
  <div class="section-eyebrow">A NEW ECONOMIC THEORY</div>
  <h2 class="section-heading">Why economics needs a new operating system</h2>
  <p class="section-lead">
    Today's economic engine measures transaction volume while remaining blind to human burnout, institutional fragility, and ecological decline. BUMPONOMICS places real problems at the heart of a self-correcting economy.
  </p>

  <div class="pillars-grid">
    <div class="pillar-card">
      <h3>People, Businesses &amp; Planet Aligned</h3>
      <p>End the collision between daily life, enterprise incentives, and planetary limits so progress at the micro, meso, and macro layers reinforces each other.</p>
    </div>
    <div class="pillar-card">
      <h3>A Self-Correcting System</h3>
      <p>Built as a problem-transforming economy that excels at transforming <strong>itself</strong>, <strong>those participating in it</strong>, and <strong>its operating environment</strong>.</p>
    </div>
    <div class="pillar-card">
      <h3>Beyond GDP: Expanding What Thrives</h3>
      <p>Judge economic health by whether we expand our collective operating environment (<strong>GIVE</strong>) — real options, resilience, and living variety.</p>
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

.pillars-section {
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

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  width: 100%;
  box-sizing: border-box;
}

.pillar-card {
  padding: 1.5rem;
  border-radius: 14px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  min-width: 0;
  box-sizing: border-box;
}

.pillar-card h3 {
  margin: 0 0 0.5rem !important;
  font-size: 1.08rem;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.pillar-card p {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

@media (max-width: 960px) {
  .pillars-grid {
    grid-template-columns: 1fr;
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

<script setup>
</script>

<template>
  <figure
    class="context-wrapper"
    role="figure"
    aria-labelledby="econ-context-title"
  >
    <div class="context-header">
      <span class="context-badge">System Boundary</span>
      <h3 id="econ-context-title" class="context-title">
        The Economic System in Context
      </h3>
      <p class="context-subtitle">
        The financial ledger is a nested subsystem inside society and the living
        planet — pulling real inputs in while pushing unpriced costs back out.
      </p>
    </div>

    <!-- 3 Nested Concentric Layers (Rule of Three) -->
    <div class="layer layer-planet">
      <div class="layer-head">
        <span class="layer-tag tag-planet">Outer Layer · Macro</span>
        <strong class="layer-name">The Living Planet (Biosphere)</strong>
      </div>
      <p class="layer-desc">
        Climate, fertile soil, clean water, living ecosystems, and future
        generations.
      </p>

      <div class="layer layer-society">
        <div class="layer-head">
          <span class="layer-tag tag-society">Middle Layer · Micro &amp; Meso</span>
          <strong class="layer-name">Society &amp; Everyday Life</strong>
        </div>
        <p class="layer-desc">
          People, families, unpaid care, health, mental bandwidth, communities,
          and public trust.
        </p>

        <div class="layer layer-economy">
          <div class="layer-head">
            <span class="layer-tag tag-economy">Dashed Accounting Boundary</span>
            <strong class="layer-name">The Dominant Economic System</strong>
          </div>
          <p class="layer-desc">
            Tracks what can be priced and billed: transactions (GDP), market
            prices, quarterly margins, and credit.
          </p>
        </div>
      </div>
    </div>

    <!-- Two Clear Flows Across the Boundary -->
    <div class="flows-grid" aria-label="Flows crossing the accounting boundary">
      <div class="flow-card flow-in">
        <div class="flow-title">
          <span class="flow-arrow arrow-in" aria-hidden="true">→</span>
          <strong>Pulled In (Counted as Inputs)</strong>
        </div>
        <p class="flow-text">
          Raw materials, energy, human labour and attention, legal stability,
          and social trust.
        </p>
      </div>

      <div class="flow-card flow-out">
        <div class="flow-title">
          <span class="flow-arrow arrow-out" aria-hidden="true">←</span>
          <strong>Pushed Out (Unpriced Costs)</strong>
        </div>
        <p class="flow-text">
          Emissions and waste, workplace burnout, household debt, and ecological
          depletion left off the ledger.
        </p>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.context-wrapper {
  margin: 2rem 0;
  padding: 1.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
}

.context-header {
  text-align: center;
  margin-bottom: 1.25rem;
}

.context-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 3px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 12%, transparent);
  color: var(--vp-c-brand-1);
  margin-bottom: 0.5rem;
}

.context-title {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
  margin: 0 0 0.35rem 0 !important;
  border: none !important;
  padding: 0 !important;
}

.context-subtitle {
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
  margin: 0 auto !important;
  max-width: 580px;
  line-height: 1.5;
}

.layer {
  border-radius: 14px;
  padding: 1rem 1.15rem;
}

.layer-planet {
  background: color-mix(in srgb, #10b981 7%, var(--vp-c-bg));
  border: 1.5px solid color-mix(in srgb, #10b981 45%, var(--vp-c-divider));
}

.layer-society {
  margin-top: 0.85rem;
  background: var(--vp-c-bg);
  border: 1.5px solid var(--vp-c-divider);
}

.layer-economy {
  margin-top: 0.85rem;
  background: color-mix(in srgb, var(--vp-c-brand-1) 6%, var(--vp-c-bg));
  border: 2px dashed var(--vp-c-brand-1);
  border-radius: 12px;
}

.layer-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}

.layer-tag {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 2px 8px;
  border-radius: 999px;
}

.tag-planet {
  background: color-mix(in srgb, #10b981 16%, transparent);
  color: #047857;
}

.dark .tag-planet {
  color: #34d399;
}

.tag-society {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.tag-economy {
  background: color-mix(in srgb, var(--vp-c-brand-1) 14%, transparent);
  color: var(--vp-c-brand-1);
}

.layer-name {
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.layer-desc {
  margin: 0 !important;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.flows-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
  margin-top: 1rem;
}

.flow-card {
  padding: 0.9rem 1rem;
  border-radius: 12px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.flow-in {
  border-left: 4px solid var(--vp-c-brand-1);
}

.flow-out {
  border-left: 4px solid #d97706;
}

.flow-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
  margin-bottom: 0.3rem;
}

.flow-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  font-weight: 800;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.arrow-in {
  background: color-mix(in srgb, var(--vp-c-brand-1) 14%, transparent);
  color: var(--vp-c-brand-1);
}

.arrow-out {
  background: color-mix(in srgb, #d97706 16%, transparent);
  color: #b45309;
}

.dark .arrow-out {
  color: #fbbf24;
}

.flow-text {
  margin: 0 !important;
  font-size: 0.88rem;
  line-height: 1.48;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .context-wrapper {
    padding: 1.1rem;
  }

  .layer {
    padding: 0.85rem 0.9rem;
  }

  .flows-grid {
    grid-template-columns: 1fr;
  }
}
</style>

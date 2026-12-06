<script setup>
</script>

<template>
  <div class="diamond-wrapper pa-6 mb-8">
    <div class="diamond-header text-center mb-4">
      <div class="diamond-badge">THE PTO PROCESS</div>
      <h4 class="diamond-title">The Triple Diamond Transformation Architecture</h4>
      <p class="diamond-subtitle">Problem Space &rarr; Transformation Space &rarr; Outcome Space</p>
    </div>

    <div class="w-100 max-width-700 mx-auto">
      <svg viewBox="0 0 720 220" class="diamond-svg w-100">
        <defs>
          <linearGradient id="diamondP" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ef4444" stop-opacity="0.15" />
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0.25" />
          </linearGradient>
          <linearGradient id="diamondT" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.15" />
            <stop offset="100%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.25" />
          </linearGradient>
          <linearGradient id="diamondO" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.15" />
            <stop offset="100%" stop-color="#10b981" stop-opacity="0.25" />
          </linearGradient>
        </defs>

        <!-- Diamond 1: Problems (Red) -->
        <polygon points="20,110 120,30 220,110 120,190" fill="url(#diamondP)" stroke="#ef4444" stroke-width="2" />
        <line x1="120" y1="30" x2="120" y2="190" stroke="#ef4444" stroke-dasharray="3,3" opacity="0.5" />
        <text x="120" y="105" text-anchor="middle" font-size="14" font-weight="900" fill="#ef4444">1. PROBLEMS</text>
        <text x="120" y="125" text-anchor="middle" font-size="11" fill="var(--vp-c-text-2)">Discover &rarr; Define</text>

        <!-- Connector 1 -->
        <path d="M 220,110 L 250,110" stroke="var(--vp-c-text-3)" stroke-width="2" marker-end="url(#arrow)" />

        <!-- Diamond 2: Transformations (Brand/Blue) -->
        <polygon points="250,110 350,30 450,110 350,190" fill="url(#diamondT)" stroke="var(--vp-c-brand-1)" stroke-width="2" />
        <line x1="350" y1="30" x2="350" y2="190" stroke="var(--vp-c-brand-1)" stroke-dasharray="3,3" opacity="0.5" />
        <text x="350" y="105" text-anchor="middle" font-size="14" font-weight="900" fill="var(--vp-c-brand-1)">2. TRANSFORMATIONS</text>
        <text x="350" y="125" text-anchor="middle" font-size="11" fill="var(--vp-c-text-2)">Develop &rarr; Deliver (R-ARSED)</text>

        <!-- Connector 2 -->
        <path d="M 450,110 L 480,110" stroke="var(--vp-c-text-3)" stroke-width="2" marker-end="url(#arrow)" />

        <!-- Diamond 3: Outcomes (Green) -->
        <polygon points="480,110 580,30 680,110 580,190" fill="url(#diamondO)" stroke="#10b981" stroke-width="2" />
        <line x1="580" y1="30" x2="580" y2="190" stroke="#10b981" stroke-dasharray="3,3" opacity="0.5" />
        <text x="580" y="105" text-anchor="middle" font-size="14" font-weight="900" fill="#10b981">3. OUTCOMES</text>
        <text x="580" y="125" text-anchor="middle" font-size="11" fill="var(--vp-c-text-2)">Realize &rarr; Evolve</text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.diamond-wrapper {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: 1.5rem;
  margin: 1.5rem 0;
}
.diamond-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 3px 10px;
  border-radius: 9999px;
  margin-bottom: 0.5rem;
}
.diamond-title {
  font-size: 1.25rem;
  font-weight: 800;
  margin: 0 0 0.25rem;
  color: var(--vp-c-text-1);
}
.diamond-subtitle {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin: 0;
}
.diamond-svg {
  filter: drop-shadow(0 4px 14px rgba(0,0,0,0.05));
}
</style>

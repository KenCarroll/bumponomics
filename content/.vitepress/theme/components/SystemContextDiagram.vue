<script setup>
</script>

<template>
  <div class="context-wrapper">
    <div class="context-header text-center">
      <span class="context-badge">System Architecture</span>
      <h3 class="context-title">The Economic System in Context</h3>
      <p class="context-subtitle">The dominant engine inside the boundary, surrounded by the living actors and host environment it interacts with</p>
    </div>

    <div class="svg-container">
      <svg viewBox="0 0 860 620" class="context-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- Central Glow & Gradients -->
          <radialGradient id="centerGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.12" />
            <stop offset="85%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.04" />
            <stop offset="100%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.0" />
          </radialGradient>

          <linearGradient id="centerBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--vp-c-brand-1)" />
            <stop offset="100%" stop-color="#3b82f6" />
          </linearGradient>

          <filter id="dropShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-opacity="0.08" />
          </filter>

          <!-- Marker arrows -->
          <marker id="arrowIn" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--vp-c-brand-1)" />
          </marker>
          <marker id="arrowOut" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b" />
          </marker>
          <marker id="arrowEco" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
          </marker>
        </defs>

        <!-- Background System Boundary Circle -->
        <circle cx="430" cy="310" r="160" fill="url(#centerGradient)" stroke="url(#centerBorderGrad)" stroke-width="2.5" stroke-dasharray="6,4" />

        <!-- Connecting Flow Lines -->
        <!-- Biosphere (Top) -->
        <line x1="430" y1="120" x2="430" y2="150" stroke="#10b981" stroke-width="2" marker-end="url(#arrowEco)" />
        <line x1="410" y1="150" x2="410" y2="120" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowOut)" stroke-dasharray="3,3" />

        <!-- Future Generations (Top-Left) -->
        <line x1="240" y1="110" x2="330" y2="200" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowOut)" stroke-dasharray="3,3" />

        <!-- Nation-States (Top-Right) -->
        <line x1="620" y1="110" x2="530" y2="200" stroke="var(--vp-c-brand-1)" stroke-width="2" marker-end="url(#arrowIn)" />

        <!-- Workers (Left) -->
        <line x1="210" y1="280" x2="270" y2="295" stroke="var(--vp-c-brand-1)" stroke-width="2" marker-end="url(#arrowIn)" />
        <line x1="270" y1="320" x2="210" y2="335" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowOut)" />

        <!-- Consumers (Bottom-Left) -->
        <line x1="240" y1="470" x2="330" y2="410" stroke="var(--vp-c-brand-1)" stroke-width="2" marker-end="url(#arrowIn)" />

        <!-- Public Sector (Bottom) -->
        <line x1="430" y1="500" x2="430" y2="470" stroke="var(--vp-c-brand-1)" stroke-width="2" marker-end="url(#arrowIn)" />

        <!-- Financial Institutions (Bottom-Right) -->
        <line x1="620" y1="470" x2="530" y2="410" stroke="var(--vp-c-brand-1)" stroke-width="2" marker-end="url(#arrowIn)" />

        <!-- Corporate Enterprises (Right) -->
        <line x1="650" y1="295" x2="590" y2="295" stroke="var(--vp-c-brand-1)" stroke-width="2" marker-end="url(#arrowIn)" />
        <line x1="590" y1="325" x2="650" y2="325" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowOut)" />

        <!-- ================= CENTRAL SYSTEM HUB ================= -->
        <circle cx="430" cy="310" r="135" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" stroke-width="1.5" filter="url(#dropShadow)" />
        
        <text x="430" y="245" text-anchor="middle" font-size="11" font-weight="700" fill="var(--vp-c-brand-1)" letter-spacing="0.1em">SYSTEM BOUNDARY</text>
        <text x="430" y="270" text-anchor="middle" font-size="17" font-weight="800" fill="var(--vp-c-text-1)">The Dominant</text>
        <text x="430" y="292" text-anchor="middle" font-size="17" font-weight="800" fill="var(--vp-c-text-1)">Economic System</text>
        
        <line x1="340" y1="312" x2="520" y2="312" stroke="var(--vp-c-divider)" stroke-width="1" />
        
        <text x="430" y="332" text-anchor="middle" font-size="11" font-weight="600" fill="var(--vp-c-text-2)">• Transaction Churn (GDP)</text>
        <text x="430" y="350" text-anchor="middle" font-size="11" font-weight="600" fill="var(--vp-c-text-2)">• Price Signals &amp; Markets</text>
        <text x="430" y="368" text-anchor="middle" font-size="11" font-weight="600" fill="var(--vp-c-text-2)">• Capital Accumulation &amp; Debt</text>
        <text x="430" y="386" text-anchor="middle" font-size="10" font-weight="700" fill="var(--vp-c-text-3)">Rules: Short-Term Growth Optimization</text>

        <!-- ================= EXTERNAL ACTORS (MACRO) ================= -->
        <!-- Biosphere -->
        <g class="actor-node" transform="translate(320, 20)">
          <rect width="220" height="75" rx="10" fill="var(--vp-c-bg)" stroke="#10b981" stroke-width="1.5" filter="url(#dropShadow)" />
          <text x="110" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981" letter-spacing="0.08em">MACRO / PLANETARY</text>
          <text x="110" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="var(--vp-c-text-1)">The Living Biosphere</text>
          <text x="110" y="62" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">Resources in &bull; Absorbs emissions &amp; waste</text>
        </g>

        <!-- Future Generations -->
        <g class="actor-node" transform="translate(40, 50)">
          <rect width="210" height="75" rx="10" fill="var(--vp-c-bg)" stroke="#f59e0b" stroke-width="1.5" filter="url(#dropShadow)" />
          <text x="105" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#f59e0b" letter-spacing="0.08em">LONG-TERM COMMONS</text>
          <text x="105" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="var(--vp-c-text-1)">Future Generations</text>
          <text x="105" y="62" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">Inherits debts, climate &amp; depleted soil</text>
        </g>

        <!-- Nation-States -->
        <g class="actor-node" transform="translate(610, 50)">
          <rect width="210" height="75" rx="10" fill="var(--vp-c-bg)" stroke="var(--vp-c-brand-1)" stroke-width="1.5" filter="url(#dropShadow)" />
          <text x="105" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--vp-c-brand-1)" letter-spacing="0.08em">SOVEREIGN GOVERNANCE</text>
          <text x="105" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="var(--vp-c-text-1)">Nation-States</text>
          <text x="105" y="62" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">Currencies, laws &bull; Zero-sum competition</text>
        </g>

        <!-- ================= EXTERNAL ACTORS (MICRO) ================= -->
        <!-- Workers & Professionals -->
        <g class="actor-node" transform="translate(20, 270)">
          <rect width="190" height="85" rx="10" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" stroke-width="1.5" filter="url(#dropShadow)" />
          <text x="95" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--vp-c-text-3)" letter-spacing="0.08em">MICRO / PERSONAL</text>
          <text x="95" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--vp-c-text-1)">Workers &amp; Talent</text>
          <text x="95" y="60" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">Provides labor, skill &amp; time</text>
          <text x="95" y="74" text-anchor="middle" font-size="9" fill="#f59e0b">Faces wage pressure &amp; burnout</text>
        </g>

        <!-- Consumers & Households -->
        <g class="actor-node" transform="translate(80, 470)">
          <rect width="210" height="80" rx="10" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" stroke-width="1.5" filter="url(#dropShadow)" />
          <text x="105" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--vp-c-text-3)" letter-spacing="0.08em">MICRO / HOUSEHOLD</text>
          <text x="105" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--vp-c-text-1)">Consumers &amp; Families</text>
          <text x="105" y="60" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">Absorbs goods &amp; services</text>
          <text x="105" y="72" text-anchor="middle" font-size="9" fill="var(--vp-c-text-3)">Carries mortgages &amp; living costs</text>
        </g>

        <!-- ================= EXTERNAL ACTORS (MESO) ================= -->
        <!-- Corporate Enterprises -->
        <g class="actor-node" transform="translate(650, 270)">
          <rect width="190" height="85" rx="10" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" stroke-width="1.5" filter="url(#dropShadow)" />
          <text x="95" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--vp-c-text-3)" letter-spacing="0.08em">MESO / ORGANIZATIONAL</text>
          <text x="95" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--vp-c-text-1)">Enterprises &amp; Firms</text>
          <text x="95" y="60" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">Produces market solutions</text>
          <text x="95" y="74" text-anchor="middle" font-size="9" fill="var(--vp-c-brand-1)">Optimizes margins &amp; returns</text>
        </g>

        <!-- Financial Institutions -->
        <g class="actor-node" transform="translate(570, 470)">
          <rect width="210" height="80" rx="10" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" stroke-width="1.5" filter="url(#dropShadow)" />
          <text x="105" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--vp-c-text-3)" letter-spacing="0.08em">MESO / CAPITAL</text>
          <text x="105" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--vp-c-text-1)">Financial Institutions</text>
          <text x="105" y="60" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">Issues credit &amp; manages liquidity</text>
          <text x="105" y="72" text-anchor="middle" font-size="9" fill="var(--vp-c-brand-1)">Compounds yield &amp; assets</text>
        </g>

        <!-- Public Sector -->
        <g class="actor-node" transform="translate(325, 520)">
          <rect width="210" height="75" rx="10" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" stroke-width="1.5" filter="url(#dropShadow)" />
          <text x="105" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="var(--vp-c-text-3)" letter-spacing="0.08em">MESO / REGULATORY</text>
          <text x="105" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--vp-c-text-1)">Public &amp; Civic Sector</text>
          <text x="105" y="58" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">Provides law, infra &amp; safety nets</text>
        </g>

      </svg>
    </div>

    <!-- Interactive / Accessible Legend -->
    <div class="context-legend">
      <div class="legend-item">
        <span class="legend-dot central-dot"></span>
        <span class="legend-label"><strong>Inside Boundary:</strong> The Economic Engine (Rules, Incentives, GDP Churn)</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot external-dot"></span>
        <span class="legend-label"><strong>Outside Boundary:</strong> External Participants &amp; the Host Biosphere</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot strain-dot"></span>
        <span class="legend-label"><strong>Divergent Flows:</strong> Value Extraction vs. Compounding Environmental Strains</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.context-wrapper {
  margin: 2rem 0;
  padding: 1.75rem 1.25rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}

.context-header {
  margin-bottom: 1.25rem;
}

.context-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 3px 10px;
  border-radius: 9999px;
  background: rgba(var(--vp-c-brand-rgb, 59, 130, 246), 0.12);
  color: var(--vp-c-brand);
  margin-bottom: 0.5rem;
}

.context-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
  margin: 0 0 0.35rem 0 !important;
  border: none !important;
  padding: 0 !important;
}

.context-subtitle {
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
  margin: 0 !important;
  max-width: 650px;
  margin-left: auto !important;
  margin-right: auto !important;
  line-height: 1.45;
}

.svg-container {
  width: 100%;
  max-width: 820px;
  margin: 1rem auto;
  overflow: hidden;
}

.context-svg {
  width: 100%;
  height: auto;
  display: block;
}

.actor-node {
  transition: transform 0.2s ease;
}

.actor-node:hover {
  transform: translateY(-2px);
}

.context-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.central-dot {
  background: var(--vp-c-brand-1);
}

.external-dot {
  background: #10b981;
}

.strain-dot {
  background: #f59e0b;
}

@media (max-width: 640px) {
  .context-wrapper {
    padding: 1.25rem 0.75rem;
  }
  .context-legend {
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;
  }
}
</style>

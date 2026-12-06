<script setup>
</script>

<template>
  <div class="s-curve-card pa-6 mb-8 d-flex flex-column align-center">
    <div class="s-curve-header text-center mb-4">
      <div class="curve-badge">S-CURVE & CURVE JUMPS</div>
      <h4 class="curve-title">The 6 Lifecycle States of Dynamic Systems</h4>
      <p class="curve-subtitle">Form &rarr; Survive &rarr; Thrive &rarr; Metamorphose (Curve Jump) &rarr; Demise &rarr; Die</p>
    </div>

    <div class="w-100 max-width-600 mb-4 position-relative">
      <svg
        viewBox="0 -18 500 245"
        class="s-curve-svg w-100"
      >
        <defs>
          <linearGradient id="curveGradient" x1="0%" y1="100%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#9e9e9e" />
            <stop offset="25%" stop-color="#4caf50" />
            <stop offset="50%" stop-color="var(--vp-c-brand-1)" />
            <stop offset="85%" stop-color="#ff9800" />
            <stop offset="100%" stop-color="#f44336" />
          </linearGradient>

          <linearGradient id="jumpGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ba68c8" />
            <stop offset="100%" stop-color="#ab47bc" />
          </linearGradient>
        </defs>

        <!-- Grid Lines -->
        <line x1="50" y1="30" x2="50" y2="180" stroke="currentColor" stroke-dasharray="3,3" opacity="0.15" />
        <line x1="150" y1="30" x2="150" y2="180" stroke="currentColor" stroke-dasharray="3,3" opacity="0.15" />
        <line x1="250" y1="30" x2="250" y2="180" stroke="currentColor" stroke-dasharray="3,3" opacity="0.15" />
        <line x1="350" y1="30" x2="350" y2="180" stroke="currentColor" stroke-dasharray="3,3" opacity="0.15" />
        <line x1="450" y1="30" x2="450" y2="180" stroke="currentColor" stroke-dasharray="3,3" opacity="0.15" />
        <line x1="40" y1="180" x2="470" y2="180" stroke="currentColor" opacity="0.3" />

        <!-- Main S-Curve Path (Form -> Survive -> Thrive -> Demise -> Die) -->
        <path
          d="M 50 180 C 120 180, 100 60, 220 60 C 340 60, 300 180, 420 180"
          fill="none"
          stroke="url(#curveGradient)"
          stroke-width="4"
        />

        <!-- Curve Jump Path (Metamorphosis) -->
        <path
          d="M 180 90 Q 220 60, 260 30 T 360 30"
          fill="none"
          stroke="url(#jumpGradient)"
          stroke-width="3"
          stroke-dasharray="4,4"
        />
        <!-- Arrowhead for Curve Jump -->
        <path
          d="M 360 30 L 350 26 M 360 30 L 354 38"
          fill="none"
          stroke="url(#jumpGradient)"
          stroke-width="2"
        />

        <!-- Nodes / Markers on the Curve -->
        <circle cx="50" cy="180" r="6" fill="#00bcd4" />
        <circle cx="120" cy="140" r="6" fill="#9e9e9e" />
        <circle cx="200" cy="70" r="7" fill="#4caf50" />
        <circle cx="220" cy="60" r="8" fill="var(--vp-c-brand-1)" />
        <circle cx="330" cy="130" r="6" fill="#ff9800" />
        <circle cx="420" cy="180" r="6" fill="#f44336" />

        <!-- Jump Node -->
        <circle cx="180" cy="90" r="6" fill="#ab47bc" />

        <!-- Labels -->
        <text x="50" y="200" font-size="11" fill="var(--vp-c-text-2)" text-anchor="middle" font-weight="700">1. Form</text>
        <text x="110" y="125" font-size="11" fill="var(--vp-c-text-2)" text-anchor="middle" font-weight="700">2. Survive</text>
        <text x="220" y="44" font-size="12" fill="var(--vp-c-brand-1)" text-anchor="middle" font-weight="800">3. Thrive</text>
        <text x="330" y="115" font-size="11" fill="var(--vp-c-text-2)" text-anchor="middle" font-weight="700">5. Demise</text>
        <text x="420" y="200" font-size="11" fill="var(--vp-c-text-2)" text-anchor="middle" font-weight="700">6. Die</text>

        <!-- Callout: Curve Jump -->
        <text x="270" y="18" font-size="11" fill="#ab47bc" font-weight="800" text-anchor="middle">
          4. Metamorphose (Curve Jump)
        </text>
      </svg>
    </div>

    <!-- 6 States Grid -->
    <div class="states-grid">
      <div class="state-pill state-form">
        <span class="state-dot dot-form"></span>
        <div>
          <strong>1. Form:</strong> Birth and initiation. Goals, boundaries, and participants are first identified.
        </div>
      </div>
      <div class="state-pill state-survive">
        <span class="state-dot dot-survive"></span>
        <div>
          <strong>2. Survive:</strong> Baseline stability and managing immediate friction. Growth remains flat.
        </div>
      </div>
      <div class="state-pill state-thrive">
        <span class="state-dot dot-thrive"></span>
        <div>
          <strong>3. Thrive:</strong> Peak performance, execution, and rapid expansion along current trajectory.
        </div>
      </div>
      <div class="state-pill state-jump">
        <span class="state-dot dot-jump"></span>
        <div>
          <strong>4. Metamorphose (Curve Jump):</strong> Reinventing the system at peak performance to launch a fresh curve.
        </div>
      </div>
      <div class="state-pill state-demise">
        <span class="state-dot dot-demise"></span>
        <div>
          <strong>5. Demise:</strong> Decay phase where accumulated friction goes unresolved and momentum turns negative.
        </div>
      </div>
      <div class="state-pill state-die">
        <span class="state-dot dot-die"></span>
        <div>
          <strong>6. Die:</strong> Natural dissolution of boundaries, releasing energy and resources back to seed future cycles.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.s-curve-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: 1.5rem;
  margin: 1.5rem 0;
}

.curve-badge {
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

.curve-title {
  font-size: 1.25rem;
  font-weight: 800;
  margin: 0 0 0.25rem;
  color: var(--vp-c-text-1);
}

.curve-subtitle {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin: 0;
}

.max-width-600 {
  max-width: 600px;
  margin: 0 auto;
}

.s-curve-svg {
  filter: drop-shadow(0 6px 16px rgba(0,0,0,0.06));
}

.states-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 0.75rem;
  width: 100%;
  margin-top: 1rem;
}

.state-pill {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 0.65rem 0.85rem;
  font-size: 0.85rem;
  line-height: 1.4;
  color: var(--vp-c-text-2);
}

.state-pill strong {
  color: var(--vp-c-text-1);
}

.state-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-top: 4px;
  flex-shrink: 0;
}

.dot-form { background: #00bcd4; }
.dot-survive { background: #9e9e9e; }
.dot-thrive { background: #4caf50; }
.dot-jump { background: #ab47bc; box-shadow: 0 0 8px #ab47bc; }
.dot-demise { background: #ff9800; }
.dot-die { background: #f44336; }
</style>

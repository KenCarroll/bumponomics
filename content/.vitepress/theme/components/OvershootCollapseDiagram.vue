<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

// Animation state: 0 to 100 progress
const progress = ref(0)
const isPlaying = ref(true)
let animationTimer = null

const steps = [
  {
    pct: 0,
    title: '1. Balanced Emergence',
    desc: 'The economic system starts small. The host environment provides abundant regenerative inputs through multiple ecological pathways, easily absorbing waste.',
    tag: 'Healthy / Intact',
    tagColor: '#10b981'
  },
  {
    pct: 35,
    title: '2. Rapid Growth & Extraction Network',
    desc: 'Multiple resource networks (freshwater, minerals, fossil energy, biomass) ramp up throughput to fuel industrial expansion. Waste streams begin crowding the buffer.',
    tag: 'Expanding Strain',
    tagColor: '#eab308'
  },
  {
    pct: 70,
    title: '3. Critical Overshoot & Input Choke',
    desc: 'The expanding economy crowds out the environment. Input arteries begin to sputter and starve from depletion, while multiple pollution vectors saturate the thin buffer.',
    tag: 'Ecological Squeeze',
    tagColor: '#f97316'
  },
  {
    pct: 95,
    title: '4. Multi-Vector Starvation & Collapse',
    desc: 'Depleted of inputs across its network and drowning in compounding waste, the brittle economic machine suffers systemic failure and collapses.',
    tag: 'System Collapse',
    tagColor: '#ef4444'
  }
]

// Current phase determined by progress
const currentPhaseIndex = computed(() => {
  if (progress.value < 25) return 0
  if (progress.value < 55) return 1
  if (progress.value < 85) return 2
  return 3
})

const currentPhase = computed(() => steps[currentPhaseIndex.value])

// Outer circle fixed radius
const outerRadius = 190

// Inner circle radius expands from 58 to 165, then at collapse drops sharply
const innerRadius = computed(() => {
  const p = progress.value
  if (p < 85) {
    // Smooth expansion from 58 to 165
    return 58 + (p / 85) * 107
  } else if (p < 93) {
    // Unstable oscillation at peak boundary
    const shudder = (p % 2 === 0 ? 3 : -3)
    return 165 + shudder
  } else {
    // Collapse phase: rapid implosion from 165 down to 48
    const collapseRatio = (p - 93) / 7
    return 165 - collapseRatio * 117
  }
})

// Unified Dynamic State Color: Goes from Green (Healthy) to Red (Collapse)
const stageColor = computed(() => {
  const p = progress.value
  if (p < 28) return '#10b981' // Lush Green (Healthy)
  if (p < 60) return '#eab308' // Amber / Yellow (Growing Strain)
  if (p < 85) return '#f97316' // Orange (Critical Overshoot)
  return '#ef4444' // Intense Red (Collapse)
})

// Inner Circle Gradient Start/End colors based on stage
const innerFillStart = computed(() => {
  const p = progress.value
  if (p < 28) return '#34d399'
  if (p < 60) return '#fde047'
  if (p < 85) return '#fb923c'
  return '#f87171'
})

const innerFillEnd = computed(() => {
  const p = progress.value
  if (p < 28) return '#059669'
  if (p < 60) return '#ca8a04'
  if (p < 85) return '#ea580c'
  return '#991b1b'
})

// Input flow health across the blue network (dries up during starvation)
const inputFlowOpacity = computed(() => {
  const p = progress.value
  if (p < 45) return 1
  if (p < 70) return 0.75
  if (p < 85) return 0.35 // Choking / sputtering
  if (p < 93) return 0.12 // Severely starved
  return 0.04 // Dried up
})

// Waste flow intensity across black output channels
const wasteFlowWidth = computed(() => {
  const p = progress.value
  if (p < 85) return 2.5 + (p / 85) * 6.5
  return 1.5 // Recedes on collapse
})

// Status message outside the outer circle
const bufferStatusMessage = computed(() => {
  const p = progress.value
  if (p < 28) return '🟢 Ecological Buffer: 100% Intact • High Carrying Capacity'
  if (p < 60) return '🟡 Buffer Compressing: Resource Strains Detected'
  if (p < 85) return '🟠 Critical Squeeze: Inputs Choking • Sinks Saturated'
  return '🔴 CARRYING CAPACITY EXCEEDED: SYSTEMIC COLLAPSE'
})

// Animation Loop
function startAnimation() {
  if (animationTimer) return
  animationTimer = setInterval(() => {
    if (!isPlaying.value) return
    progress.value += 0.4
    if (progress.value > 100) {
      progress.value = 0
    }
  }, 50)
}

function stopAnimation() {
  if (animationTimer) {
    clearInterval(animationTimer)
    animationTimer = null
  }
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
}

function setStep(pct) {
  progress.value = pct
}

function reset() {
  progress.value = 0
  isPlaying.value = true
}

onMounted(() => {
  startAnimation()
})

onUnmounted(() => {
  stopAnimation()
})
</script>

<template>
  <div class="overshoot-wrapper">
    <div class="overshoot-header text-center">
      <div class="overshoot-badge" :style="{ backgroundColor: stageColor + '20', color: stageColor }">
        Systemic Telemetry
      </div>
      <h3 class="overshoot-title">Network Overshoot &amp; Input Starvation</h3>
      <p class="overshoot-subtitle">The economic core drawing multiple input flows from the host environment while discharging waste streams until input starvation causes systemic collapse</p>
    </div>

    <!-- Active Stage Callout -->
    <div class="phase-indicator-card">
      <div class="phase-meta">
        <span class="phase-step-tag" :style="{ backgroundColor: currentPhase.tagColor + '20', color: currentPhase.tagColor, borderColor: currentPhase.tagColor + '40' }">
          {{ currentPhase.tag }}
        </span>
        <h4 class="phase-heading">{{ currentPhase.title }}</h4>
      </div>
      <p class="phase-desc">{{ currentPhase.desc }}</p>
    </div>

    <!-- Main SVG Diagram Canvas -->
    <div class="svg-stage">
      <svg viewBox="0 0 820 570" class="stage-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- Environment Radial Gradient (Transitions Green -> Red) -->
          <radialGradient id="envGradNet" cx="50%" cy="50%" r="50%">
            <stop offset="50%" :stop-color="stageColor" stop-opacity="0.04" />
            <stop offset="85%" :stop-color="stageColor" stop-opacity="0.18" />
            <stop offset="100%" :stop-color="stageColor" stop-opacity="0.32" />
          </radialGradient>

          <!-- Economic Engine Gradient (Transitions Green -> Red) -->
          <radialGradient id="econGradNet" cx="50%" cy="50%" r="50%">
            <stop offset="0%" :stop-color="innerFillStart" stop-opacity="0.95" />
            <stop offset="85%" :stop-color="innerFillEnd" stop-opacity="0.92" />
            <stop offset="100%" :stop-color="innerFillEnd" stop-opacity="1" />
          </radialGradient>

          <!-- Shadow Filter -->
          <filter id="netGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-opacity="0.12" />
          </filter>

          <!-- Flow Markers: Blue for Inputs, Black for Outputs -->
          <marker id="inBlueArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#3b82f6" />
          </marker>
          <marker id="outBlackArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#18181b" />
          </marker>
        </defs>

        <!-- ================= OUTER CIRCLE: THE ENVIRONMENT (Green -> Red) ================= -->
        <circle 
          cx="410" 
          cy="285" 
          :r="outerRadius" 
          fill="url(#envGradNet)" 
          :stroke="stageColor" 
          stroke-width="3" 
          stroke-dasharray="8,5" 
          class="outer-env-circle"
        />

        <!-- Outer Boundary Header (OUTSIDE THE CIRCLE AT TOP) -->
        <text x="410" y="62" text-anchor="middle" font-size="12" font-weight="800" :fill="stageColor" letter-spacing="0.12em">
          THE HOST ENVIRONMENT (BIOSPHERE CARRYING CAPACITY)
        </text>

        <!-- ================= MULTIPLE BLUE INPUT FLOW TUBES (NETWORK) ================= -->
        <g class="network-inputs" :style="{ opacity: inputFlowOpacity }">
          
          <!-- Input 1: Minerals & Metals (Left) -->
          <path d="M 220,285 C 270,285 310,285 350,285" fill="none" stroke="#3b82f6" stroke-width="4.5" stroke-linecap="round" marker-end="url(#inBlueArrow)" />
          <path d="M 220,285 C 270,285 310,285 350,285" fill="none" stroke="#bfdbfe" stroke-width="2" stroke-dasharray="6,4" class="flowing-dash-blue" />

          <!-- Input 2: Freshwater & Aquifers (Top-Left) -->
          <path d="M 270,150 C 310,185 335,215 365,245" fill="none" stroke="#3b82f6" stroke-width="4" stroke-linecap="round" marker-end="url(#inBlueArrow)" />
          <path d="M 270,150 C 310,185 335,215 365,245" fill="none" stroke="#bfdbfe" stroke-width="1.8" stroke-dasharray="6,4" class="flowing-dash-blue-fast" />

          <!-- Input 3: Fossil Energy & Power (Bottom-Left) -->
          <path d="M 270,420 C 310,385 335,355 365,325" fill="none" stroke="#3b82f6" stroke-width="4" stroke-linecap="round" marker-end="url(#inBlueArrow)" />
          <path d="M 270,420 C 310,385 335,355 365,325" fill="none" stroke="#bfdbfe" stroke-width="1.8" stroke-dasharray="6,4" class="flowing-dash-blue" />

          <!-- Input 4: Topsoil & Biomass (Top) -->
          <path d="M 410,105 C 410,145 410,180 410,225" fill="none" stroke="#3b82f6" stroke-width="4" stroke-linecap="round" marker-end="url(#inBlueArrow)" />
          <path d="M 410,105 C 410,145 410,180 410,225" fill="none" stroke="#bfdbfe" stroke-width="1.8" stroke-dasharray="6,4" class="flowing-dash-blue-fast" />

          <!-- Blue Input Badges / Nodes -->
          <g transform="translate(100, 130)">
            <rect width="140" height="32" rx="6" fill="var(--vp-c-bg)" stroke="#3b82f6" stroke-width="1.5" filter="url(#netGlow)" />
            <text x="70" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">💧 Freshwater &amp; Aquifers</text>
          </g>

          <g transform="translate(60, 269)">
            <rect width="135" height="32" rx="6" fill="var(--vp-c-bg)" stroke="#3b82f6" stroke-width="1.5" filter="url(#netGlow)" />
            <text x="67" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">⛏️ Minerals &amp; Metals</text>
          </g>

          <g transform="translate(95, 405)">
            <rect width="145" height="32" rx="6" fill="var(--vp-c-bg)" stroke="#3b82f6" stroke-width="1.5" filter="url(#netGlow)" />
            <text x="72" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">⚡ Energy &amp; Fuel Inputs</text>
          </g>

          <g transform="translate(330, 16)">
            <rect width="160" height="30" rx="6" fill="var(--vp-c-bg)" stroke="#3b82f6" stroke-width="1.5" filter="url(#netGlow)" />
            <text x="80" y="19" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">🌾 Topsoil &amp; Living Biomass</text>
          </g>
        </g>

        <!-- ================= MULTIPLE BLACK OUTPUT FLOW TUBES (NETWORK) ================= -->
        <g class="network-outputs">
          
          <!-- Output 1: Carbon & Greenhouse Gases (Top-Right) -->
          <path d="M 455,245 C 485,215 510,185 550,150" fill="none" stroke="#18181b" :stroke-width="wasteFlowWidth" stroke-linecap="round" marker-end="url(#outBlackArrow)" />
          <path d="M 455,245 C 485,215 510,185 550,150" fill="none" stroke="#71717a" stroke-width="1.8" stroke-dasharray="6,4" class="flowing-dash-black" />

          <!-- Output 2: Solid Waste & Plastics (Right) -->
          <path d="M 470,285 C 510,285 550,285 600,285" fill="none" stroke="#18181b" :stroke-width="wasteFlowWidth" stroke-linecap="round" marker-end="url(#outBlackArrow)" />
          <path d="M 470,285 C 510,285 550,285 600,285" fill="none" stroke="#71717a" stroke-width="1.8" stroke-dasharray="6,4" class="flowing-dash-black-fast" />

          <!-- Output 3: Chemical Effluents & Toxins (Bottom-Right) -->
          <path d="M 455,325 C 485,355 510,385 550,420" fill="none" stroke="#18181b" :stroke-width="wasteFlowWidth" stroke-linecap="round" marker-end="url(#outBlackArrow)" />
          <path d="M 455,325 C 485,355 510,385 550,420" fill="none" stroke="#71717a" stroke-width="1.8" stroke-dasharray="6,4" class="flowing-dash-black" />

          <!-- Output 4: Thermal & Electronic Waste (Bottom) -->
          <path d="M 410,345 C 410,385 410,420 410,465" fill="none" stroke="#18181b" :stroke-width="wasteFlowWidth" stroke-linecap="round" marker-end="url(#outBlackArrow)" />
          <path d="M 410,345 C 410,385 410,420 410,465" fill="none" stroke="#71717a" stroke-width="1.8" stroke-dasharray="6,4" class="flowing-dash-black-fast" />

          <!-- Black Output Badges / Nodes -->
          <g transform="translate(570, 130)">
            <rect width="150" height="32" rx="6" fill="var(--vp-c-bg)" stroke="#18181b" stroke-width="1.5" filter="url(#netGlow)" />
            <text x="75" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#18181b">💨 Carbon &amp; Emissions</text>
          </g>

          <g transform="translate(620, 269)">
            <rect width="145" height="32" rx="6" fill="var(--vp-c-bg)" stroke="#18181b" stroke-width="1.5" filter="url(#netGlow)" />
            <text x="72" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#18181b">🗑️ Plastics &amp; Solid Waste</text>
          </g>

          <g transform="translate(570, 405)">
            <rect width="155" height="32" rx="6" fill="var(--vp-c-bg)" stroke="#18181b" stroke-width="1.5" filter="url(#netGlow)" />
            <text x="77" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#18181b">☣️ Toxic Effluents &amp; Slag</text>
          </g>

          <g transform="translate(330, 485)">
            <rect width="160" height="30" rx="6" fill="var(--vp-c-bg)" stroke="#18181b" stroke-width="1.5" filter="url(#netGlow)" />
            <text x="80" y="19" text-anchor="middle" font-size="10" font-weight="700" fill="#18181b">🔥 Heat &amp; Electronic Waste</text>
          </g>
        </g>

        <!-- ================= INNER CIRCLE: THE ECONOMIC SYSTEM (Green -> Red) ================= -->
        <circle 
          cx="410" 
          cy="285" 
          :r="innerRadius" 
          fill="url(#econGradNet)" 
          :stroke="stageColor" 
          stroke-width="3.5" 
          class="inner-econ-circle"
        />

        <!-- Inner Economic Hub Centerpiece -->
        <g v-if="innerRadius >= 46" class="inner-hub-labels">
          <text x="410" y="274" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff" letter-spacing="0.03em">
            {{ progress > 88 ? 'SYSTEM' : 'ECONOMIC' }}
          </text>
          <text x="410" y="288" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff" letter-spacing="0.03em">
            {{ progress > 88 ? 'FAILURE' : 'SYSTEM' }}
          </text>
          <text x="410" y="303" text-anchor="middle" font-size="9" font-weight="600" fill="#ffffff" opacity="0.9">
            {{ progress > 88 ? 'Input Starvation' : 'GDP Engine' }}
          </text>
        </g>

        <!-- Warning Flash on Critical Limit -->
        <g v-if="progress > 80 && progress <= 92">
          <circle cx="410" cy="285" :r="innerRadius + 8" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6,4" class="warning-ring" />
        </g>

        <!-- ================= READABLE BUFFER STATUS BANNER (OUTSIDE AT BOTTOM) ================= -->
        <g class="buffer-status-banner" transform="translate(195, 524)">
          <rect width="430" height="36" rx="8" fill="var(--vp-c-bg)" :stroke="stageColor" stroke-width="1.8" filter="url(#netGlow)" />
          <text x="215" y="23" text-anchor="middle" font-size="11" font-weight="800" :fill="stageColor" letter-spacing="0.04em">
            {{ bufferStatusMessage }}
          </text>
        </g>
      </svg>
    </div>

    <!-- Interactive Scrubbing & Controls -->
    <div class="controls-bar">
      <div class="playback-buttons">
        <button @click="togglePlay" class="ctrl-btn play-btn" :title="isPlaying ? 'Pause' : 'Play'">
          <span v-if="isPlaying">⏸ Pause</span>
          <span v-else>▶ Play</span>
        </button>
        <button @click="reset" class="ctrl-btn reset-btn" title="Restart Animation">
          ↺ Reset
        </button>
      </div>

      <!-- Scrubber Slider -->
      <div class="scrubber-wrap">
        <input 
          type="range" 
          min="0" 
          max="100" 
          step="0.5" 
          v-model.number="progress" 
          class="progress-slider"
        />
        <div class="step-markers">
          <button 
            v-for="(st, idx) in steps" 
            :key="idx" 
            @click="setStep(st.pct)" 
            class="step-dot-btn"
            :class="{ active: currentPhaseIndex === idx }"
          >
            {{ idx + 1 }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overshoot-wrapper {
  margin: 2.25rem 0;
  padding: 1.75rem 1.25rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}

.overshoot-header {
  margin-bottom: 1.25rem;
}

.overshoot-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 3px 10px;
  border-radius: 9999px;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
}

.overshoot-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
  margin: 0 0 0.35rem 0 !important;
  border: none !important;
  padding: 0 !important;
}

.overshoot-subtitle {
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
  margin: 0 !important;
  max-width: 680px;
  margin-left: auto !important;
  margin-right: auto !important;
  line-height: 1.45;
}

/* Phase Callout Box */
.phase-indicator-card {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  margin: 1rem auto;
  max-width: 720px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.03);
}

.phase-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.35rem;
}

.phase-step-tag {
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid;
}

.phase-heading {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
}

.phase-desc {
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
  margin: 0 !important;
  line-height: 1.45;
}

/* SVG Container */
.svg-stage {
  width: 100%;
  max-width: 820px;
  margin: 0.5rem auto 1.25rem;
}

.stage-svg {
  width: 100%;
  height: auto;
  display: block;
}

.outer-env-circle {
  transition: stroke 0.3s ease;
}

.inner-econ-circle {
  transition: r 0.08s linear;
  filter: drop-shadow(0 6px 18px rgba(0,0,0,0.18));
}

.flowing-dash-blue {
  animation: flowBlueAnim 1s linear infinite;
}

.flowing-dash-blue-fast {
  animation: flowBlueAnim 0.75s linear infinite;
}

.flowing-dash-black {
  animation: flowBlackAnim 1s linear infinite;
}

.flowing-dash-black-fast {
  animation: flowBlackAnim 0.75s linear infinite;
}

@keyframes flowBlueAnim {
  to {
    stroke-dashoffset: -20;
  }
}

@keyframes flowBlackAnim {
  to {
    stroke-dashoffset: -20;
  }
}

.warning-ring {
  animation: pulseWarning 0.6s ease-in-out infinite alternate;
}

@keyframes pulseWarning {
  from { opacity: 0.3; transform: scale(0.99); transform-origin: 410px 285px; }
  to { opacity: 1; transform: scale(1.02); transform-origin: 410px 285px; }
}

/* Controls */
.controls-bar {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  max-width: 720px;
  margin: 0 auto;
  padding-top: 0.75rem;
  border-top: 1px solid var(--vp-c-divider);
}

.playback-buttons {
  display: flex;
  gap: 0.5rem;
}

.ctrl-btn {
  font-size: 0.82rem;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: all 0.2s ease;
}

.ctrl-btn:hover {
  background: var(--vp-c-bg-mute);
  border-color: var(--vp-c-brand-1);
}

.scrubber-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.progress-slider {
  width: 100%;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.step-markers {
  display: flex;
  justify-content: space-between;
  padding: 0 4px;
}

.step-dot-btn {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.step-dot-btn.active {
  background: var(--vp-c-brand-1);
  color: #ffffff;
  border-color: var(--vp-c-brand-1);
  transform: scale(1.15);
}

@media (max-width: 640px) {
  .controls-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
  }
}
</style>

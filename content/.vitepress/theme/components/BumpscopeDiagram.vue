<script setup>
import { ref, computed } from 'vue'

const hoveredScope = ref(null)
const selectedScope = ref(null)

const activeScopeKey = computed(() => hoveredScope.value || selectedScope.value)

const scopes = [
  {
    id: 'society',
    cx: 300,
    cy: 209,
    r: 142,
    labelX: 300,
    labelY: 165,
    title: 'Society',
    gradId: 'grad-scope-society',
    popupX: 300,
    popupY: 115,
    popupWidth: 430,
    popupHeight: 136,
    descLines: [
      'A system of people, organisations, and institutions',
      'working collectively to address common problems.',
      'BUMPS is built as a visual language to help',
      'communicate across boundaries and beliefs.'
    ]
  },
  {
    id: 'individuals',
    cx: 217,
    cy: 353,
    r: 142,
    labelX: 168,
    labelY: 380,
    title: 'People',
    gradId: 'grad-scope-individuals',
    popupX: 175,
    popupY: 345,
    popupWidth: 425,
    popupHeight: 136,
    descLines: [
      'Everyone has a unique perspective that collectively',
      'provides a picture of our rapidly changing world.',
      'BUMPS provides a place for sharing perspectives,',
      'sharing problems, and sharing ideas.'
    ]
  },
  {
    id: 'organisations',
    cx: 383,
    cy: 353,
    r: 142,
    labelX: 432,
    labelY: 380,
    title: 'Organisations',
    gradId: 'grad-scope-organisations',
    popupX: 425,
    popupY: 345,
    popupWidth: 435,
    popupHeight: 136,
    descLines: [
      'We organise around problems! Ways-of-Organising (WoO)',
      'depend upon the nature of problems and include:',
      'Coordination, Cooperation, Collaboration,',
      'Competition, and Coopetition.'
    ]
  }
]

const specialPopups = {
  world: {
    title: 'World',
    popupX: 300,
    popupY: 470,
    popupWidth: 410,
    popupHeight: 96,
    descLines: [
      'The overarching ecosystem framing our planetary',
      'future, climate, and interconnected civilization.'
    ]
  },
  bumps: {
    title: 'Common Concerns (BUMPS)',
    popupX: 300,
    popupY: 260,
    popupWidth: 430,
    popupHeight: 136,
    descLines: [
      'Shared focal points where personal perspectives,',
      'team initiatives, and societal priorities intersect —',
      'directing collective time, resources, and energy',
      'to transform meaningful problems into progress.'
    ]
  }
}

const activeScope = computed(() => {
  if (!activeScopeKey.value) return null
  if (activeScopeKey.value === 'world') return specialPopups.world
  if (activeScopeKey.value === 'bumps') return specialPopups.bumps
  return scopes.find((s) => s.id === activeScopeKey.value) || null
})

function selectScope(id) {
  selectedScope.value = selectedScope.value === id ? null : id
}
</script>

<template>
  <div class="bumpscope-stage-card my-8">
    <div class="text-center mb-6 px-4">
      <div class="scope-badge">THE BUMPSCOPE</div>
      <h3 class="bumpscope-heading">Connecting People with Problems</h3>
      <p class="bumpscope-subheading">
        <strong>BUMPS is on a mission to help transform the world’s problems into progress.</strong>
        We do this by helping people form networks that <em>amplify individual micro actions into macro movements</em> that can impact us
        <span class="narrative-chip">individually</span>,
        <span class="narrative-chip">collectively</span>, and
        <span class="narrative-chip">globally</span>.
        Use BUMPS to address your problems wherever they emerge:
        <span class="narrative-chip">personally</span>,
        <span class="narrative-chip">professionally</span>, and
        <span class="narrative-chip">socially</span>.
      </p>
      <p class="interactive-hint">Tap or hover over any circle or the center nexus to explore:</p>
    </div>

    <!-- SVG Graphic Canvas -->
    <div class="svg-stage">
      <svg
        viewBox="0 0 600 610"
        class="bumpscope-svg"
        role="img"
        aria-label="The BUMPSCOPE: Enclosing World circle containing Society at top, People on left, Organisations on right, and Common Concerns at the center nexus."
        @mouseleave="hoveredScope = null"
      >
        <defs>
          <radialGradient id="grad-scope-world" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.04" />
            <stop offset="100%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.12" />
          </radialGradient>
          <radialGradient id="grad-scope-society" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.14" />
            <stop offset="100%" stop-color="var(--vp-c-brand-1)" stop-opacity="0.03" />
          </radialGradient>
          <radialGradient id="grad-scope-individuals" cx="30%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.14" />
            <stop offset="100%" stop-color="#10b981" stop-opacity="0.03" />
          </radialGradient>
          <radialGradient id="grad-scope-organisations" cx="70%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.14" />
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.03" />
          </radialGradient>
        </defs>

        <!-- Outer Enclosing Sphere: World / Global -->
        <g
          class="scope-world cursor-pointer"
          :class="{
            'is-active': activeScopeKey === 'world',
            'is-dimmed': activeScopeKey && activeScopeKey !== 'world',
          }"
          tabindex="0"
          role="button"
          @mouseenter="hoveredScope = 'world'"
          @mouseleave="hoveredScope = null"
          @click="selectScope('world')"
        >
          <circle
            cx="300"
            cy="305"
            r="272"
            fill="url(#grad-scope-world)"
            stroke="var(--vp-c-text-3)"
            stroke-width="1.5"
            class="world-orbit"
          />
          <text
            x="300"
            y="545"
            text-anchor="middle"
            class="world-title"
          >
            World
          </text>
        </g>

        <!-- Three Overlapping Circles -->
        <g
          v-for="s in scopes"
          :key="s.id"
          class="scope-sector cursor-pointer"
          :class="{
            'is-active': activeScopeKey === s.id,
            'is-dimmed': activeScopeKey && activeScopeKey !== 'world' && activeScopeKey !== s.id,
          }"
          tabindex="0"
          role="button"
          @mouseenter="hoveredScope = s.id"
          @mouseleave="hoveredScope = null"
          @click="selectScope(s.id)"
        >
          <circle
            :cx="s.cx"
            :cy="s.cy"
            :r="s.r"
            :fill="`url(#${s.gradId})`"
            stroke="var(--vp-c-text-3)"
            stroke-width="2"
            class="sector-circle"
          />
          <text
            :x="s.labelX"
            :y="s.labelY"
            text-anchor="middle"
            class="scope-text-title"
          >
            {{ s.title }}
          </text>
        </g>

        <!-- Center Nexus: Common Concerns in the intersection -->
        <g
          class="scope-core cursor-pointer"
          :class="{ 'is-active': activeScopeKey === 'bumps' }"
          tabindex="0"
          role="button"
          @mouseenter="hoveredScope = 'bumps'"
          @mouseleave="hoveredScope = null"
          @click="selectScope('bumps')"
        >
          <circle
            cx="300"
            cy="305"
            r="48"
            fill="var(--vp-c-brand-1)"
            fill-opacity="0.18"
            stroke="var(--vp-c-brand-1)"
            stroke-width="2.5"
            class="core-circle"
          />
          <text
            x="300"
            y="300"
            text-anchor="middle"
            class="core-title"
          >
            Common
          </text>
          <text
            x="300"
            y="318"
            text-anchor="middle"
            class="core-title"
          >
            Concerns
          </text>
        </g>

        <!-- Floating Interactive Popup Overlay -->
        <g
          v-if="activeScope"
          class="scope-popup"
          :transform="`translate(${activeScope.popupX}, ${activeScope.popupY})`"
        >
          <rect
            :x="-activeScope.popupWidth / 2"
            :y="-activeScope.popupHeight / 2"
            :width="activeScope.popupWidth"
            :height="activeScope.popupHeight"
            rx="14"
            class="popup-card-bg"
          />
          <text
            x="0"
            :y="-activeScope.popupHeight / 2 + 28"
            text-anchor="middle"
            class="popup-title"
          >
            {{ activeScope.title }}
          </text>
          <text
            v-for="(line, idx) in activeScope.descLines"
            :key="idx"
            x="0"
            :y="-activeScope.popupHeight / 2 + 56 + idx * 20"
            text-anchor="middle"
            class="popup-desc"
          >
            {{ line }}
          </text>
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.bumpscope-stage-card {
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  padding: 2rem 1.5rem;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.06);
  margin-top: 2rem;
  margin-bottom: 2.5rem;
}

.scope-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 4px 12px;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
}

.bumpscope-heading {
  font-size: 1.75rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin: 0 0 1rem;
  color: var(--vp-c-text-1);
}

.bumpscope-subheading {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  max-width: 720px;
  margin: 0 auto 0.75rem;
}

.interactive-hint {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  margin-bottom: 1rem;
  font-style: italic;
}

.narrative-chip {
  display: inline-flex;
  align-items: center;
  padding: 0 8px;
  margin: 0 2px;
  border-radius: 9999px;
  background: var(--vp-c-bg-mute);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-brand-1);
  font-size: 0.9em;
  font-weight: 700;
}

.svg-stage {
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
}

.bumpscope-svg {
  width: 100%;
  height: auto;
  max-width: 600px;
  margin: 0 auto;
  overflow: visible;
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.08));
}

.cursor-pointer {
  cursor: pointer;
}

.scope-world,
.scope-sector,
.scope-core {
  outline: none;
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.scope-world:hover .world-orbit,
.scope-world.is-active .world-orbit {
  stroke: var(--vp-c-brand-1);
  stroke-width: 2.5;
}

.scope-sector:hover .sector-circle,
.scope-sector.is-active .sector-circle {
  stroke: var(--vp-c-brand-1);
  stroke-width: 3.5;
}

.scope-sector.is-dimmed,
.scope-world.is-dimmed {
  opacity: 0.35;
}

.scope-text-title,
.world-title,
.core-title {
  paint-order: stroke fill;
  stroke: var(--vp-c-bg);
  stroke-width: 4px;
  stroke-linejoin: round;
  user-select: none;
}

.scope-text-title {
  font-size: 24px;
  letter-spacing: 0.04em;
  font-weight: 900;
  fill: var(--vp-c-text-1);
  pointer-events: none;
}

.world-title {
  font-size: 24px;
  letter-spacing: 0.06em;
  font-weight: 900;
  fill: var(--vp-c-text-1);
  pointer-events: none;
}

.scope-core {
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.scope-core:hover,
.scope-core.is-active {
  transform: scale(1.1);
  transform-origin: 300px 305px;
}

.core-title {
  font-size: 14px;
  letter-spacing: 0.08em;
  font-weight: 900;
  fill: var(--vp-c-brand-1);
  pointer-events: none;
}

.scope-popup {
  pointer-events: none;
  animation: popup-fade-in 0.18s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes popup-fade-in {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: scale(1); }
}

.popup-card-bg {
  fill: var(--vp-c-bg);
  stroke: var(--vp-c-brand-1);
  stroke-width: 2;
  filter: drop-shadow(0 12px 28px rgba(0, 0, 0, 0.2));
}

.popup-title {
  font-size: 18px;
  letter-spacing: 0.04em;
  font-weight: 900;
  fill: var(--vp-c-brand-1);
}

.popup-desc {
  font-size: 14.5px;
  font-weight: 500;
  fill: var(--vp-c-text-1);
}
</style>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  size: {
    type: [Number, String],
    default: 20
  },
  badge: {
    type: Boolean,
    default: false
  },
  label: {
    type: String,
    default: ''
  }
})

const px = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <span
    class="bumps-icon-wrap"
    :class="{ 'is-badge': badge }"
    :aria-label="label || undefined"
    :aria-hidden="!label"
  >
    <svg
      class="bumps-icon-svg"
      :width="px"
      :height="px"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.85"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <!-- Problem: Stepping-stone bump wave -->
      <template v-if="name === 'problem'">
        <path d="M2 17c3 0 4.5-9 10-9s7 9 10 9" />
        <circle cx="12" cy="8" r="2.2" fill="currentColor" stroke="none" />
        <path d="M4 20h16" stroke-opacity="0.45" />
      </template>

      <!-- Situation: Context horizon / framing lens -->
      <template v-else-if="name === 'situation'">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 15c3-2 6-2 9 0s6 2 9 0" />
        <circle cx="8.5" cy="9.5" r="1.5" />
      </template>

      <!-- Trend / Force: Rising vector wave -->
      <template v-else-if="name === 'trend'">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M16 7h5v5" />
      </template>

      <!-- Perspective / WHO'S R-ARSED: Multi-viewpoint eye prism -->
      <template v-else-if="name === 'perspective'">
        <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" />
        <circle cx="12" cy="12" r="2.8" />
      </template>

      <!-- 4Ds: Non-linear 4-step escalation bars (1x -> 2x -> 4x -> 8x) -->
      <template v-else-if="name === 'fourds'">
        <rect x="3" y="16" width="3.2" height="5" rx="1" />
        <rect x="8.2" y="13" width="3.2" height="8" rx="1" />
        <rect x="13.4" y="8.5" width="3.2" height="12.5" rx="1" />
        <rect x="18.6" y="3.5" width="3.2" height="17.5" rx="1" fill="currentColor" fill-opacity="0.2" />
      </template>

      <!-- SPARRING: Recursive self-correcting loop -->
      <template v-else-if="name === 'sparring'">
        <path d="M20 12a8 8 0 0 1-13.6 5.7" />
        <path d="M4 12A8 8 0 0 1 17.6 6.3" />
        <polyline points="17 3 18 7 14 7.5" />
        <polyline points="7 21 6 17 10 16.5" />
        <circle cx="12" cy="12" r="2" />
      </template>

      <!-- Action: Directed forward move -->
      <template v-else-if="name === 'action'">
        <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
      </template>

      <!-- Solution: Precision blueprint / key -->
      <template v-else-if="name === 'solution'">
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.1 2.1-2-2 2.1-2.1z" />
      </template>

      <!-- Result: Observed outcome target -->
      <template v-else-if="name === 'result'">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </template>

      <!-- Review / Proof-of-Problem: Verified check lens -->
      <template v-else-if="name === 'review'">
        <path d="M9 11l2.2 2.2L15.5 9" />
        <circle cx="11.5" cy="11.5" r="7.5" />
        <path d="M17 17l4 4" />
      </template>

      <!-- TRADE-OFFS: Balanced multi-axis scales -->
      <template v-else-if="name === 'tradeoffs'">
        <path d="M12 3v18" />
        <path d="M5 7h14" />
        <path d="M5 7l-2.5 6h5L5 7z" />
        <path d="M19 7l-2.5 6h5L19 7z" />
        <path d="M8 21h8" />
      </template>

      <!-- Compass: Self-authored true north -->
      <template v-else-if="name === 'compass'">
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.2 7.8 14 14 7.8 16.2 10 10 16.2 7.8" fill="currentColor" fill-opacity="0.16" />
      </template>

      <!-- Swarm: Fluid Boids-like flocking nodes -->
      <template v-else-if="name === 'swarm'">
        <circle cx="12" cy="12" r="2.4" fill="currentColor" fill-opacity="0.2" />
        <circle cx="5.5" cy="7.5" r="1.8" />
        <circle cx="18.5" cy="7.5" r="1.8" />
        <circle cx="6.5" cy="17.5" r="1.8" />
        <circle cx="17.5" cy="17.5" r="1.8" />
        <path d="M7.1 8.5l3 2.2M16.9 8.5l-3 2.2M7.9 16.3l2.6-2.5M16.1 16.3l-2.6-2.5" stroke-opacity="0.6" />
      </template>

      <!-- Holon / Bumpstrata: Nested concentric scales & strata -->
      <template v-else-if="name === 'holon'">
        <circle cx="12" cy="12" r="9.2" />
        <circle cx="12" cy="13.5" r="5.6" />
        <circle cx="12" cy="15" r="2.2" fill="currentColor" fill-opacity="0.2" />
      </template>

      <!-- GIVE: Expanding living operating space / radiating variety -->
      <template v-else-if="name === 'give'">
        <path d="M12 21V11" />
        <path d="M12 13C7 13 4 9.5 4 4.5c5 0 8 3 8 8.5z" fill="currentColor" fill-opacity="0.14" />
        <path d="M12 11c0-5 3-7.5 8-7.5 0 5-3 7.5-8 7.5z" />
        <path d="M7 21h10" stroke-opacity="0.45" />
      </template>

      <!-- Human Sovereignty: Living human agency shield -->
      <template v-else-if="name === 'sovereignty'">
        <path d="M12 3l7.5 3v5.5c0 4.8-3.2 8.4-7.5 9.8-4.3-1.4-7.5-5-7.5-9.8V6L12 3z" />
        <circle cx="12" cy="10" r="2" />
        <path d="M8.8 15.8a3.6 3.6 0 0 1 6.4 0" />
      </template>

      <!-- Playbook: Pragmatic field manual / stepping path -->
      <template v-else-if="name === 'playbook'">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22V5.5z" />
        <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2V5.5z" />
      </template>

      <!-- Rules / Nine Rules: Three triad pillars -->
      <template v-else-if="name === 'rules'">
        <path d="M4 6h16M4 12h16M4 18h16" />
        <circle cx="7" cy="6" r="1.4" fill="currentColor" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
        <circle cx="17" cy="18" r="1.4" fill="currentColor" />
      </template>

      <!-- Fallback: Neutral compass node -->
      <template v-else>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      </template>
    </svg>
  </span>
</template>

<style scoped>
.bumps-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: -0.18em;
  color: var(--vp-c-brand-1, #3451b2);
  flex-shrink: 0;
}

.bumps-icon-wrap.is-badge {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--vp-c-brand-soft, rgba(52, 81, 178, 0.1));
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1, #3451b2) 22%, transparent);
  vertical-align: middle;
}

.bumps-icon-svg {
  display: block;
}
</style>

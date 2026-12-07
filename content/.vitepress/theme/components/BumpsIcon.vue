<script setup>
import { computed } from 'vue'
import {
  mdiCubeOutline,
  mdiCloudOutline,
  mdiTrendingUp,
  mdiAlertRhombusOutline,
  mdiAccountVoice,
  mdiAccountCircle,
  mdiPuzzleOutline,
  mdiLightningBoltOutline,
  mdiLightbulbOnOutline,
  mdiBullseyeArrow,
  mdiClipboardCheckOutline,
  mdiTools,
  mdiCompassOutline,
  mdiDotsHexagon,
  mdiScaleBalance,
  mdiLayersTripleOutline,
  mdiTerrain,
  mdiSproutOutline,
  mdiShieldCheckOutline,
  mdiHumanGreetingProximity,
  mdiHeartPulse,
  mdiRefresh,
  mdiMapClock,
  mdiVectorTriangle,
  mdiHandPeace,
  mdiCreationOutline,
  mdiHandshakeOutline,
  mdiWrenchOutline,
  mdiRotate3dVariant
} from '@mdi/js'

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
  },
  eyebrow: {
    type: String,
    default: ''
  }
})

// 1-to-1 aligned with the BUMPS Canonical Iconography Specification
const MDI_MAP = {
  space: mdiCubeOutline,
  situation: mdiCloudOutline,
  trend: mdiTrendingUp,
  fourds: mdiAlertRhombusOutline,
  perspective: mdiAccountVoice,
  participant: mdiAccountCircle,
  part: mdiPuzzleOutline,
  action: mdiLightningBoltOutline,
  solution: mdiLightbulbOnOutline,
  result: mdiBullseyeArrow,
  review: mdiClipboardCheckOutline,
  skill: mdiTools,
  compass: mdiCompassOutline,
  swarm: mdiDotsHexagon,
  tradeoffs: mdiScaleBalance,
  holon: mdiLayersTripleOutline,
  bumpstrata: mdiLayersTripleOutline,
  bumpscape: mdiTerrain,
  give: mdiSproutOutline,
  evolve: mdiSproutOutline,
  sovereignty: mdiShieldCheckOutline,
  boundary: mdiShieldCheckOutline,
  hiAiChat: mdiHumanGreetingProximity,
  stateOfBeing: mdiHeartPulse,
  sparring: mdiRefresh,
  iterate: mdiRefresh,
  playbook: mdiMapClock,
  rules: mdiVectorTriangle,
  absolve: mdiHandPeace,
  dissolve: mdiCreationOutline,
  resolve: mdiHandshakeOutline,
  solve: mdiWrenchOutline,
  revolve: mdiRotate3dVariant
}

const customBrandImg = computed(() => {
  if (props.name === 'problem') return '/bumps-logo.svg'
  if (props.name === 'hiAiChat') return '/chat-hi-ai.svg'
  return ''
})
const invertInDark = computed(() => props.name === 'problem')
const pathData = computed(() => MDI_MAP[props.name] || mdiCompassOutline)
const px = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <div v-if="eyebrow" class="bumps-eyebrow">
    <span class="bumps-icon-wrap" aria-hidden="true">
      <img
        v-if="customBrandImg"
        :src="customBrandImg"
        alt=""
        class="bumps-brand-mark"
        :class="{ 'invert-dark': invertInDark }"
        style="width: 18px; height: 18px"
      />
      <svg
        v-else
        class="bumps-icon-svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path :d="pathData" />
      </svg>
    </span>
    <span class="bumps-eyebrow-text">{{ eyebrow }}</span>
  </div>
  <span
    v-else
    class="bumps-icon-wrap"
    :class="{ 'is-badge': badge }"
    :aria-label="label || undefined"
    :aria-hidden="!label"
  >
    <img
      v-if="customBrandImg"
      :src="customBrandImg"
      alt=""
      class="bumps-brand-mark"
      :class="{ 'invert-dark': invertInDark }"
      :style="{ width: px, height: px }"
    />
    <svg
      v-else
      class="bumps-icon-svg"
      :width="px"
      :height="px"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path :d="pathData" />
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

.bumps-icon-svg,
.bumps-brand-mark {
  display: block;
}

.dark .bumps-brand-mark.invert-dark {
  filter: invert(1) brightness(1.1);
}

.bumps-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 0.55rem;
  color: var(--vp-c-brand-1, #3451b2);
}

.bumps-eyebrow-text {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1.2;
}
</style>

<script setup>
import { computed } from 'vue'
import {
  mdiCubeOutline,
  mdiCloudOutline,
  mdiTrendingUp,
  mdiArrowTopRightThick,
  mdiAxisArrow,
  mdiWrenchOutline,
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
  mdiClockOutline,
  mdiPackageVariantClosed,
  mdiEyeCircleOutline,
  mdiBatteryChargingOutline,
  mdiEarth,
  mdiTelescope,
  mdiAlertCircleOutline,
  mdiTrendingDown,
  mdiCogOffOutline,
  mdiAlertOctagonOutline,
  mdiHandHeartOutline,
  mdiBankOutline,
  mdiChartAreaspline,
  mdiAccountGroupOutline,
  mdiChip,
  mdiGavel,
  mdiMeditation,
  mdiAutorenew,
  mdiHandshakeOutline,
  mdiSnowflakeMelt,
  mdiHeadQuestionOutline,
  mdiSwordCross,
  mdiHandBackRightOutline,
  mdiAccountMusicOutline,
  mdiHeartBrokenOutline,
  mdiCalendarClockOutline,
  mdiShapePlus,
  mdiArrowExpandAll,
  mdiEyeOutline,
  mdiDoorOpen,
  mdiPlayCircleOutline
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
  fourds: mdiAxisArrow,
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
  give: mdiHandHeartOutline,
  evolve: mdiSproutOutline,
  sovereignty: mdiShieldCheckOutline,
  boundary: mdiShieldCheckOutline,
  hiAiChat: mdiHumanGreetingProximity,
  stateOfBeing: mdiHeartPulse,
  sparring: mdiRefresh,
  iterate: mdiRefresh,
  playbook: mdiMapClock,
  rules: mdiVectorTriangle,
  absolve: mdiMeditation,
  dissolve: mdiSnowflakeMelt,
  resolve: mdiHandshakeOutline,
  solve: mdiWrenchOutline,
  solving: mdiWrenchOutline,
  revolve: mdiAutorenew,
  deciding: mdiHeadQuestionOutline,
  weaponising: mdiSwordCross,
  hindering: mdiHandBackRightOutline,
  orchestrating: mdiAccountMusicOutline,
  suffering: mdiHeartBrokenOutline,
  time: mdiClockOutline,
  resources: mdiPackageVariantClosed,
  attention: mdiEyeCircleOutline,
  direction: mdiArrowTopRightThick,
  energy: mdiBatteryChargingOutline,
  environment: mdiEarth,
  future: mdiTelescope,
  fairness: mdiScaleBalance,
  discomfort: mdiAlertCircleOutline,
  disadvantage: mdiTrendingDown,
  dysfunction: mdiCogOffOutline,
  demise: mdiAlertOctagonOutline,
  political: mdiBankOutline,
  economic: mdiChartAreaspline,
  social: mdiAccountGroupOutline,
  technological: mdiChip,
  legal: mdiGavel,
  cooperate: mdiHandshakeOutline,
  coordinate: mdiCalendarClockOutline,
  collaborate: mdiAccountGroupOutline,
  coopete: mdiScaleBalance,
  compete: mdiSwordCross,
  what: mdiShapePlus,
  opportunity: mdiArrowExpandAll,
  visible: mdiEyeOutline,
  accessible: mdiDoorOpen,
  actionable: mdiPlayCircleOutline
}

const customBrandImg = computed(() => {
  if (props.name === 'problem') return '/bumps-logo.svg'
  if (props.name === 'hiAiChat') return '/chat-hi-ai.svg'
  return ''
})
const invertInDark = computed(() => props.name === 'problem')
const isSpiral = computed(() => props.name === 'ing' || props.name === 'spiral')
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
      v-else-if="isSpiral"
      class="bumps-icon-svg"
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.1"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M12.5 12.2c0-.9-.7-1.6-1.6-1.6-1.4 0-2.4 1.1-2.4 2.5 0 2.1 1.7 3.7 3.8 3.7 2.8 0 5-2.3 5-5.1 0-3.7-3-6.6-6.7-6.6-4.5 0-8.1 3.7-8.1 8.2 0 4.6 3.5 8.2 8.2 8.7" />
    </svg>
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
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1.2;
}
</style>

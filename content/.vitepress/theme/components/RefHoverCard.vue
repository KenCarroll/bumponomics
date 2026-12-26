<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vitepress'
import { data as refData } from '../../../references.data.mjs'

const CARD_ID = 'bumps-ref-hovercard'

const route = useRoute()
const router = useRouter()

const cardEl = ref(null)
const isOpen = ref(false)
const placement = ref('bottom')
const cardPos = ref({ top: 0, left: 0 })
const activeCard = ref(null)

let activeTrigger = null
let openTimer = null
let closeTimer = null
let lastTouchOpenKey = null

function clearTimers() {
  if (openTimer) {
    clearTimeout(openTimer)
    openTimer = null
  }
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

function lookupCard(trigger) {
  if (!trigger) return null
  const type = trigger.getAttribute('data-ref-type')
  const key = trigger.getAttribute('data-ref-key')
  if (!type || !key) return null

  if (type === 'chapter') {
    const ch = refData.chapters?.[key]
    if (!ch) return null
    return {
      type: 'chapter',
      key,
      eyebrow: `Chapter ${ch.num}`,
      title: ch.shortTitle,
      bodyHtml: ch.summaryHtml,
      href: ch.link,
      ctaLabel: `Read Chapter ${ch.num}`
    }
  }

  if (type === 'term') {
    const term = refData.glossary?.[key]
    if (!term) return null
    return {
      type: 'term',
      key,
      eyebrow: 'Glossary Reminder',
      title: term.term,
      bodyHtml: term.meaningHtml,
      href: term.link,
      ctaLabel: term.sourceLabel ? `Grounded in ${term.sourceLabel}` : 'Open Glossary'
    }
  }

  return null
}

function positionCard(trigger) {
  if (typeof window === 'undefined' || !trigger || !cardEl.value) return
  const rect = trigger.getBoundingClientRect()
  const vw = window.innerWidth
  const vh = window.innerHeight
  const margin = 12
  const gap = 8

  const cardWidth = Math.min(340, vw - margin * 2)
  const cardHeight = cardEl.value.offsetHeight || 140

  const spaceBelow = vh - rect.bottom - margin
  const spaceAbove = rect.top - margin

  let top
  if (spaceBelow >= cardHeight + gap || spaceBelow >= spaceAbove) {
    placement.value = 'bottom'
    top = Math.min(rect.bottom + gap, vh - cardHeight - margin)
  } else {
    placement.value = 'top'
    top = Math.max(margin, rect.top - cardHeight - gap)
  }

  let left = rect.left + rect.width / 2 - cardWidth / 2
  left = Math.max(margin, Math.min(left, vw - cardWidth - margin))

  cardPos.value = { top: Math.round(top), left: Math.round(left) }
}

function showPopoverSafe() {
  const el = cardEl.value
  if (!el) return
  if (typeof el.showPopover === 'function') {
    try {
      if (!el.matches(':popover-open')) el.showPopover()
    } catch {
      // Fallback handled by v-show / class
    }
  }
}

function hidePopoverSafe() {
  const el = cardEl.value
  if (!el) return
  if (typeof el.hidePopover === 'function') {
    try {
      if (el.matches(':popover-open')) el.hidePopover()
    } catch {
      // Ignore if already closed
    }
  }
}

async function openForTrigger(trigger) {
  const payload = lookupCard(trigger)
  if (!payload) return

  if (activeTrigger && activeTrigger !== trigger) {
    activeTrigger.removeAttribute('aria-describedby')
  }

  activeTrigger = trigger
  activeCard.value = payload
  isOpen.value = true
  trigger.setAttribute('aria-describedby', CARD_ID)

  await nextTick()
  showPopoverSafe()
  positionCard(trigger)
}

function closeCard() {
  clearTimers()
  if (activeTrigger) {
    activeTrigger.removeAttribute('aria-describedby')
    activeTrigger = null
  }
  lastTouchOpenKey = null
  isOpen.value = false
  hidePopoverSafe()
}

function scheduleOpen(trigger) {
  clearTimers()
  const delay = isOpen.value ? 0 : 160
  openTimer = setTimeout(() => {
    openForTrigger(trigger)
  }, delay)
}

function scheduleClose() {
  clearTimers()
  closeTimer = setTimeout(() => {
    closeCard()
  }, 160)
}

function findRefTrigger(target) {
  if (!target || typeof target.closest !== 'function') return null
  return target.closest('.vp-doc a[data-ref-type][data-ref-key]')
}

function onPointerOver(e) {
  if (e.pointerType === 'touch') return
  const trigger = findRefTrigger(e.target)
  if (trigger) {
    scheduleOpen(trigger)
  }
}

function onPointerOut(e) {
  if (e.pointerType === 'touch') return
  const trigger = findRefTrigger(e.target)
  if (trigger) {
    const related = e.relatedTarget
    if (related && cardEl.value && cardEl.value.contains(related)) return
    scheduleClose()
  }
}

function onFocusIn(e) {
  const trigger = findRefTrigger(e.target)
  if (trigger) {
    scheduleOpen(trigger)
  }
}

function onFocusOut(e) {
  const trigger = findRefTrigger(e.target)
  if (trigger) {
    const related = e.relatedTarget
    if (related && cardEl.value && cardEl.value.contains(related)) return
    scheduleClose()
  }
}

function onClick(e) {
  const trigger = findRefTrigger(e.target)
  if (!trigger) {
    if (isOpen.value && cardEl.value && !cardEl.value.contains(e.target)) {
      closeCard()
    }
    return
  }

  // On coarse/touch devices, first tap on a glossary term reveals the reminder card
  const isCoarse = typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches
  const refType = trigger.getAttribute('data-ref-type')
  const refKey = trigger.getAttribute('data-ref-key')
  const combo = `${refType}:${refKey}`

  if (isCoarse && refType === 'term' && (!isOpen.value || lastTouchOpenKey !== combo)) {
    e.preventDefault()
    lastTouchOpenKey = combo
    openForTrigger(trigger)
    return
  }

  closeCard()
}

function onKeyDown(e) {
  if (e.key === 'Escape' && isOpen.value) {
    closeCard()
  }
}

function onScrollOrResize() {
  if (isOpen.value) {
    closeCard()
  }
}

function onCardEnter() {
  clearTimers()
}

function onCardLeave() {
  scheduleClose()
}

function navigateToCard(e) {
  if (!activeCard.value?.href) return
  e.preventDefault()
  const dest = activeCard.value.href
  closeCard()
  router.go(dest)
}

watch(
  () => route.path,
  () => {
    closeCard()
  }
)

onMounted(() => {
  document.addEventListener('pointerover', onPointerOver)
  document.addEventListener('pointerout', onPointerOut)
  document.addEventListener('focusin', onFocusIn)
  document.addEventListener('focusout', onFocusOut)
  document.addEventListener('click', onClick, true)
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('scroll', onScrollOrResize, { passive: true })
  window.addEventListener('resize', onScrollOrResize, { passive: true })
})

onUnmounted(() => {
  closeCard()
  document.removeEventListener('pointerover', onPointerOver)
  document.removeEventListener('pointerout', onPointerOut)
  document.removeEventListener('focusin', onFocusIn)
  document.removeEventListener('focusout', onFocusOut)
  document.removeEventListener('click', onClick, true)
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('scroll', onScrollOrResize)
  window.removeEventListener('resize', onScrollOrResize)
})
</script>

<template>
  <div
    :id="CARD_ID"
    ref="cardEl"
    popover="manual"
    role="tooltip"
    class="bumps-hovercard"
    :class="{ 'is-open': isOpen, 'is-top': placement === 'top' }"
    :style="{ top: `${cardPos.top}px`, left: `${cardPos.left}px` }"
    @pointerenter="onCardEnter"
    @pointerleave="onCardLeave"
  >
    <template v-if="activeCard">
      <div class="bumps-hc-header">
        <span class="bumps-hc-eyebrow" :class="`is-${activeCard.type}`">{{ activeCard.eyebrow }}</span>
        <button
          type="button"
          class="bumps-hc-close"
          aria-label="Close preview"
          @click="closeCard"
        >
          &times;
        </button>
      </div>
      <div class="bumps-hc-title">{{ activeCard.title }}</div>
      <p class="bumps-hc-body" v-html="activeCard.bodyHtml" />
      <a
        :href="activeCard.href"
        class="bumps-hc-cta"
        @click="navigateToCard"
      >
        <span>{{ activeCard.ctaLabel }}</span>
        <span aria-hidden="true">&rarr;</span>
      </a>
    </template>
  </div>
</template>

<style>
.bumps-hovercard {
  position: fixed;
  inset: auto;
  margin: 0;
  padding: 13px 15px 12px;
  width: min(340px, calc(100vw - 24px));
  max-width: calc(100vw - 24px);
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-elv, #ffffff);
  color: var(--vp-c-text-1);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14), 0 2px 8px rgba(15, 23, 42, 0.08);
  z-index: 1200;
  font-family: var(--vp-font-family-base);
  line-height: 1.5;
  text-align: left;
  opacity: 0;
  transform: translateY(4px) scale(0.98);
  pointer-events: none;
}

.dark .bumps-hovercard {
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.5), 0 2px 10px rgba(0, 0, 0, 0.32);
}

.bumps-hovercard:not(.is-open) {
  display: none;
}

.bumps-hovercard.is-open {
  display: block;
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}

.bumps-hovercard.is-top {
  transform-origin: bottom center;
}

@starting-style {
  .bumps-hovercard.is-open {
    opacity: 0;
    transform: translateY(4px) scale(0.98);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .bumps-hovercard {
    transition: opacity 0.16s ease, transform 0.16s ease, display 0.16s ease, overlay 0.16s ease;
    transition-behavior: allow-discrete;
  }
}

.bumps-hc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}

.bumps-hc-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}

.bumps-hc-eyebrow.is-term {
  color: var(--vp-c-indigo-1, var(--vp-c-brand-1));
}

.bumps-hc-close {
  display: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-3);
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

@media (hover: none), (pointer: coarse) {
  .bumps-hc-close {
    display: inline-flex;
  }
}

.bumps-hc-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 5px;
  line-height: 1.3;
}

.bumps-hc-body {
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.52;
  color: var(--vp-c-text-2);
}

.bumps-hc-body strong {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.bumps-hc-cta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.bumps-hc-cta:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>

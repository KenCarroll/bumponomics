<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  label: {
    type: String,
    default: 'BUMPONOMICS®'
  },
  quote: {
    type: String,
    required: true
  },
  hashtag: {
    type: String,
    default: '#bumponomics'
  }
})

const copied = ref(false)
const menuOpen = ref(false)
const wrapRef = ref(null)

function getShareUrl() {
  return typeof window !== 'undefined' ? window.location.href : 'https://www.bumponomics.com/'
}

function getFormattedText() {
  return `“${props.quote}”\n\n— ${props.label} · BUMPONOMICS®\n${getShareUrl()}\n\n${props.hashtag}`
}

async function copyQuote() {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return
  try {
    await navigator.clipboard.writeText(getFormattedText())
    copied.value = true
    menuOpen.value = false
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    menuOpen.value = false
  }
}

async function handleShare() {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title: `${props.label} — BUMPONOMICS®`,
        text: `“${props.quote}” ${props.hashtag}`,
        url: getShareUrl()
      })
      return
    } catch (err) {
      if (err?.name === 'AbortError') return
    }
  }
  menuOpen.value = !menuOpen.value
}

function shareLinkedIn() {
  if (typeof window === 'undefined') return
  const u = encodeURIComponent(getShareUrl())
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${u}`, '_blank', 'noopener,noreferrer')
  menuOpen.value = false
}

function shareX() {
  if (typeof window === 'undefined') return
  const u = encodeURIComponent(getShareUrl())
  const t = encodeURIComponent(`“${props.quote}” ${props.hashtag}`)
  window.open(`https://twitter.com/intent/tweet?url=${u}&text=${t}`, '_blank', 'noopener,noreferrer')
  menuOpen.value = false
}

function handleOutsideClick(e) {
  if (menuOpen.value && wrapRef.value && !wrapRef.value.contains(e.target)) {
    menuOpen.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <aside class="share-quote-card" :aria-label="`Shareable idea: ${label}`">
    <div class="sq-top">
      <span class="sq-label">{{ label }}</span>
      <span class="sq-brand" aria-hidden="true">BUMPONOMICS®</span>
    </div>

    <p class="sq-text">“{{ quote }}”</p>

    <div class="sq-actions">
      <button
        type="button"
        class="sq-btn"
        :class="{ 'is-copied': copied }"
        @click="copyQuote"
        :aria-label="`Copy quote about ${label}`"
      >
        <svg v-if="copied" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <svg v-else viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <span>{{ copied ? 'Copied' : 'Copy' }}</span>
      </button>

      <div ref="wrapRef" class="sq-share-wrap">
        <button
          type="button"
          class="sq-btn sq-btn-primary"
          :class="{ 'is-open': menuOpen }"
          @click.stop="handleShare"
          :aria-expanded="menuOpen"
          aria-haspopup="menu"
          :aria-label="`Share quote about ${label}`"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          <span>Share</span>
        </button>

        <div v-if="menuOpen" class="sq-menu" role="menu">
          <button type="button" class="sq-menu-item" role="menuitem" @click="copyQuote">
            Copy quote &amp; link
          </button>
          <div class="sq-menu-row">
            <button type="button" class="sq-pill" role="menuitem" @click="shareLinkedIn">LinkedIn</button>
            <button type="button" class="sq-pill" role="menuitem" @click="shareX">X</button>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.share-quote-card {
  margin: 1.5rem 0;
  padding: 1.15rem 1.35rem 1rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  border-left: 3.5px solid var(--vp-c-brand-1, #3451b2);
  background: var(--vp-c-bg-soft);
}

.sq-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 0.55rem;
}

.sq-label {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1, #3451b2);
}

.sq-brand {
  font-size: 11px;
  font-weight: 600;
  color: var(--vp-c-text-3);
  letter-spacing: 0.04em;
}

.sq-text {
  margin: 0 0 0.9rem !important;
  font-family: var(--vp-font-family-serif, 'Source Serif 4', Georgia, serif);
  font-size: 1.06rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.sq-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.sq-share-wrap {
  position: relative;
}

.sq-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 32px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}

.sq-btn:hover,
.sq-btn.is-open {
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent);
  color: var(--vp-c-brand-1);
}

.sq-btn.is-copied {
  border-color: var(--vp-c-brand-1, #3451b2);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1, #3451b2);
}

.sq-btn-primary {
  background: var(--vp-c-brand-soft);
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 30%, transparent);
  color: var(--vp-c-brand-1);
}

.sq-btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.sq-menu {
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0;
  width: 196px;
  max-width: calc(100vw - 24px);
  padding: 6px;
  border-radius: 12px;
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.14);
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 80;
}

.sq-menu-item {
  width: 100%;
  min-height: 38px;
  padding: 6px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
}

.sq-menu-item:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

.sq-menu-row {
  display: flex;
  gap: 6px;
  padding: 2px 4px 4px;
}

.sq-pill {
  flex: 1;
  min-height: 34px;
  padding: 4px 8px;
  border-radius: 7px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.sq-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

@media (max-width: 560px) {
  .share-quote-card {
    padding: 1rem 1.1rem 0.9rem;
  }

  .sq-btn {
    min-height: 38px;
    padding: 0 13px;
    font-size: 13px;
  }

  .sq-menu-item {
    min-height: 44px;
  }

  .sq-pill {
    min-height: 40px;
  }
}
</style>

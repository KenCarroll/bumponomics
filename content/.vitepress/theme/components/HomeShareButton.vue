<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const menuOpen = ref(false)
const copied = ref(false)
const wrapRef = ref(null)

const SHARE_TITLE = 'BUMPONOMICS® — An Economy That Works for Life'
const SHARE_TEXT =
  'A new direction for economics and a pragmatic playbook for real change — turning today’s real-world problems into viable progress.'

function getShareUrl() {
  return typeof window !== 'undefined' ? window.location.href : 'https://www.bumponomics.com/'
}

async function handleShareClick() {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title: SHARE_TITLE,
        text: SHARE_TEXT,
        url: getShareUrl()
      })
      return
    } catch (err) {
      if (err?.name === 'AbortError') return
    }
  }
  menuOpen.value = !menuOpen.value
}

async function copyLink() {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return
  try {
    await navigator.clipboard.writeText(getShareUrl())
    copied.value = true
    setTimeout(() => {
      copied.value = false
      menuOpen.value = false
    }, 1000)
  } catch {
    menuOpen.value = false
  }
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
  const t = encodeURIComponent(SHARE_TITLE)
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
  <div ref="wrapRef" class="home-share-wrap">
    <button
      type="button"
      class="home-share-btn"
      :class="{ 'is-open': menuOpen }"
      @click.stop="handleShareClick"
      :aria-expanded="menuOpen"
      aria-haspopup="menu"
      aria-label="Share BUMPONOMICS"
      title="Share BUMPONOMICS®"
    >
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
      <span>{{ copied ? 'Copied ✓' : 'Share' }}</span>
    </button>

    <div v-if="menuOpen" class="home-share-menu" role="menu">
      <button type="button" class="hs-item" role="menuitem" @click="copyLink">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
        <span>{{ copied ? 'Link copied ✓' : 'Copy link' }}</span>
      </button>
      <div class="hs-social-row">
        <button type="button" class="hs-pill" role="menuitem" @click="shareLinkedIn">LinkedIn</button>
        <button type="button" class="hs-pill" role="menuitem" @click="shareX">X</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-share-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.home-share-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}

.home-share-btn:hover,
.home-share-btn.is-open {
  background: var(--vp-c-brand-soft);
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 40%, transparent);
  color: var(--vp-c-brand-1);
}

.home-share-btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.home-share-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 200px;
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

.hs-item {
  display: flex;
  align-items: center;
  gap: 8px;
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
  transition: background-color 0.15s, color 0.15s;
}

.hs-item:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

.hs-social-row {
  display: flex;
  gap: 6px;
  padding: 2px 4px 4px;
}

.hs-pill {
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
  transition: border-color 0.15s, color 0.15s;
}

.hs-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

@media (max-width: 560px) {
  .home-share-btn {
    min-height: 36px;
    padding: 0 13px;
    font-size: 13px;
  }

  .hs-item {
    min-height: 44px;
  }

  .hs-pill {
    min-height: 40px;
  }
}
</style>

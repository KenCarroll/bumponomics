<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useData, useRoute, useRouter } from 'vitepress'
import { isBookmarked, toggleBookmark } from '../bookmarks.js'
import { currentUser } from '../firebase.js'
import { normalizeForSpeech } from '../speechNormalize.js'
import UserModal from './UserModal.vue'
import FeedbackModal from './FeedbackModal.vue'

const emit = defineEmits(['open-discussions', 'open-chapters'])
const { theme, page } = useData()
const route = useRoute()
const router = useRouter()

// Build ordered flat reading list from Introduction -> sidebar Parts, Conclusion & Next Steps
const bookPages = computed(() => {
  const pages = [{ text: 'Introduction', link: '/introduction' }]
  const sidebar = theme.value.sidebar || []
  for (const group of sidebar) {
    if (group.link) pages.push({ text: group.text, link: group.link })
    if (group.items && group.items.length) {
      for (const item of group.items) {
        if (item.link) pages.push({ text: item.text, link: item.link })
        if (item.items && item.items.length) {
          for (const sub of item.items) {
            if (sub.link) pages.push({ text: sub.text, link: sub.link })
          }
        }
      }
    }
  }
  return pages
})

function normalise(p) {
  return (p || '').replace(/\.html$/, '').replace(/\/$/, '') || '/'
}

const currentIndex = computed(() => {
  const cur = normalise(route.path)
  return bookPages.value.findIndex((p) => normalise(p.link) === cur)
})

const prevPage = computed(() => (currentIndex.value > 0 ? bookPages.value[currentIndex.value - 1] : null))
const nextPage = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < bookPages.value.length - 1
    ? bookPages.value[currentIndex.value + 1]
    : null
)

// Overflow (...) menu state
const moreOpen = ref(false)
const moreWrapRef = ref(null)
const copied = ref(false)
const hasNativeShare = ref(false)
const showAuthModal = ref(false)
const showFeedbackModal = ref(false)

const bookmarked = computed(() => isBookmarked(route.path))
const currentTitle = computed(() => page.value?.title || 'BUMPONOMICS®')

function toggleMore() {
  moreOpen.value = !moreOpen.value
}

function closeMore() {
  moreOpen.value = false
}

async function handleBookmark() {
  closeMore()
  if (!currentUser.value) {
    showAuthModal.value = true
    return
  }
  await toggleBookmark(route.path, currentTitle.value)
}

function handleDiscussions() {
  closeMore()
  emit('open-discussions')
}

async function handleShare() {
  if (typeof window === 'undefined') return
  const url = window.location.href
  const title = `${currentTitle.value} — BUMPONOMICS®`
  if (navigator.share) {
    try {
      await navigator.share({ title, url })
      closeMore()
      return
    } catch {
      // User cancelled share sheet
      return
    }
  }
  await handleCopyLink()
}

async function handleCopyLink() {
  if (typeof window === 'undefined') return
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => {
      copied.value = false
      closeMore()
    }, 950)
  } catch {
    closeMore()
  }
}

function shareLinkedIn() {
  if (typeof window === 'undefined') return
  const u = encodeURIComponent(window.location.href)
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${u}`, '_blank', 'noopener,noreferrer')
  closeMore()
}

function shareX() {
  if (typeof window === 'undefined') return
  const u = encodeURIComponent(window.location.href)
  const t = encodeURIComponent(`${currentTitle.value} — BUMPONOMICS®`)
  window.open(`https://twitter.com/intent/tweet?url=${u}&text=${t}`, '_blank', 'noopener,noreferrer')
  closeMore()
}

function handleReportFeedback() {
  closeMore()
  showFeedbackModal.value = true
}

function handleTranslate() {
  if (typeof window === 'undefined') return
  const targetLang = (navigator.language || 'en').split('-')[0]
  const tl = targetLang && targetLang !== 'en' ? targetLang : 'nl'
  const u = encodeURIComponent(window.location.href)
  window.open(`https://translate.google.com/translate?sl=en&tl=${encodeURIComponent(tl)}&u=${u}`, '_blank', 'noopener,noreferrer')
  closeMore()
}

function handlePrint() {
  closeMore()
  if (typeof window !== 'undefined') window.print()
}

function handleOutsideClick(e) {
  if (moreOpen.value && moreWrapRef.value && !moreWrapRef.value.contains(e.target)) {
    moreOpen.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && moreOpen.value) {
    moreOpen.value = false
    return
  }
  if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
  const tag = e.target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return
  if (moreOpen.value || showAuthModal.value || showFeedbackModal.value) return
  if (typeof document !== 'undefined' && document.querySelector('.left-drawer.open, .right-drawer.open, .VPLocalSearchBox')) {
    return
  }
  if (e.key === 'ArrowLeft' && prevPage.value) {
    e.preventDefault()
    router.go(prevPage.value.link)
  } else if (e.key === 'ArrowRight' && nextPage.value) {
    e.preventDefault()
    router.go(nextPage.value.link)
  }
}

// Web Speech Read-Aloud engine
const supported = ref(false)
const status = ref('idle') // 'idle' | 'playing' | 'paused'
const rate = ref(1.0)
const chunks = ref([])
const currentChunk = ref(0)

let synth = null
let preferredVoice = null
let activeRunId = 0

const rates = [0.9, 1.0, 1.15, 1.3, 1.5]

const progressPercent = computed(() => {
  if (!chunks.value.length || status.value === 'idle') return 0
  return Math.min(100, Math.round(((currentChunk.value + 1) / chunks.value.length) * 100))
})

function pickBestVoice() {
  if (!synth) return null
  const voices = synth.getVoices() || []
  if (!voices.length) return null
  const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'))
  if (!enVoices.length) return voices[0]
  const preferredNames = [
    'Google UK English Male',
    'Google UK English Female',
    'Google US English',
    'Daniel',
    'Samantha',
    'Karen',
    'Moira',
    'Serena',
    'Arthur',
    'Martha'
  ]
  for (const name of preferredNames) {
    const match = enVoices.find((v) => v.name.includes(name))
    if (match) return match
  }
  return enVoices.find((v) => v.localService) || enVoices[0]
}

function extractReadableChunks() {
  if (typeof document === 'undefined') return []
  const docEl = document.querySelector('.vp-doc')
  if (!docEl) return []

  const clone = docEl.cloneNode(true)
  clone
    .querySelectorAll(
      'pre, code, svg, .mermaid-wrapper, .mermaid-diagram, .header-anchor, script, style, button, .bumps-eyebrow, .custom-block-title'
    )
    .forEach((el) => el.remove())

  const blocks = []
  clone.querySelectorAll('h1, h2, h3, h4, p, li, blockquote').forEach((el) => {
    if (el.parentElement && el.parentElement.closest('blockquote, li') && el.tagName === 'P') {
      return
    }
    const rawText = (el.textContent || '').replace(/\s+/g, ' ').trim()
    if (!rawText || /^Continue to:/i.test(rawText)) return
    const text = normalizeForSpeech(rawText)
    if (text) blocks.push(text)
  })

  const parts = []
  for (const block of blocks) {
    const sentences = block.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [block]
    let buffer = ''
    for (const rawSentence of sentences) {
      const sentence = rawSentence.trim()
      if (!sentence) continue
      if (buffer && buffer.length + sentence.length + 1 > 220) {
        parts.push(buffer)
        buffer = sentence
      } else {
        buffer = buffer ? `${buffer} ${sentence}` : sentence
      }
    }
    if (buffer) parts.push(buffer)
  }
  return parts
}

function stopPlayback() {
  activeRunId += 1
  if (synth) synth.cancel()
  status.value = 'idle'
  currentChunk.value = 0
}

function speakFrom(index, runId) {
  if (!synth || runId !== activeRunId) return
  if (index >= chunks.value.length) {
    status.value = 'idle'
    currentChunk.value = 0
    return
  }
  currentChunk.value = index
  const utterance = new SpeechSynthesisUtterance(chunks.value[index])
  if (!preferredVoice) preferredVoice = pickBestVoice()
  if (preferredVoice) utterance.voice = preferredVoice
  utterance.lang = preferredVoice?.lang || 'en-GB'
  utterance.rate = rate.value

  utterance.onend = () => {
    if (runId !== activeRunId) return
    if (status.value === 'playing') speakFrom(index + 1, runId)
  }
  utterance.onerror = (e) => {
    if (runId !== activeRunId) return
    if (e.error === 'interrupted' || e.error === 'canceled') return
    status.value = 'idle'
  }
  synth.speak(utterance)
}

function handlePlayPause() {
  if (!synth) return
  if (status.value === 'playing') {
    synth.pause()
    status.value = 'paused'
    return
  }
  if (status.value === 'paused') {
    synth.resume()
    status.value = 'playing'
    return
  }
  const parts = extractReadableChunks()
  if (!parts.length) return
  chunks.value = parts
  activeRunId += 1
  const runId = activeRunId
  synth.cancel()
  status.value = 'playing'
  speakFrom(0, runId)
}

function cycleRate() {
  const idx = rates.indexOf(rate.value)
  rate.value = rates[(idx + 1) % rates.length]
  if (status.value === 'playing' && synth) {
    const resumeIdx = currentChunk.value
    activeRunId += 1
    const runId = activeRunId
    synth.cancel()
    speakFrom(resumeIdx, runId)
  }
}

watch(
  () => route.path,
  async () => {
    stopPlayback()
    moreOpen.value = false
    await nextTick()
  }
)

onMounted(() => {
  if (typeof window !== 'undefined') {
    hasNativeShare.value = Boolean(navigator.share)
    if ('speechSynthesis' in window) {
      synth = window.speechSynthesis
      supported.value = true
      preferredVoice = pickBestVoice()
      synth.onvoiceschanged = () => {
        preferredVoice = pickBestVoice()
      }
    }
    document.addEventListener('click', handleOutsideClick)
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  stopPlayback()
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', handleOutsideClick)
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <nav class="reader-dock" aria-label="Book reader controls">
      <div v-if="status !== 'idle'" class="dock-progress" aria-hidden="true">
        <div class="dock-progress-fill" :style="{ width: `${progressPercent}%` }"></div>
      </div>

      <div class="dock-inner">
        <!-- Left corner: Previous page -->
        <div class="dock-group dock-left">
          <a
            v-if="prevPage"
            :href="prevPage.link"
            class="dock-nav-btn dock-nav-prev"
            :title="`Previous: ${prevPage.text}`"
            aria-label="Previous chapter"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span class="dock-nav-label">Prev</span>
          </a>
          <span v-else class="dock-nav-btn dock-nav-prev is-disabled" aria-disabled="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span class="dock-nav-label">Prev</span>
          </span>
        </div>

        <!-- Center zone: Page indicator · Listen · Overflow (...) menu -->
        <div class="dock-group dock-center" :class="{ 'is-audio-active': status !== 'idle' }">
          <button
            v-if="currentIndex >= 0"
            type="button"
            class="dock-page-btn"
            @click="emit('open-chapters')"
            :title="`Chapters · Page ${currentIndex + 1} of ${bookPages.length}`"
            :aria-label="`Open chapters menu, page ${currentIndex + 1} of ${bookPages.length}`"
          >
            <span>{{ currentIndex + 1 }}<span class="dock-page-sep">/</span>{{ bookPages.length }}</span>
            <svg class="dock-page-chevron" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <template v-if="supported">
            <button
              type="button"
              class="dock-icon-btn"
              :class="{ 'is-active': status === 'playing' }"
              @click="handlePlayPause"
              :title="status === 'playing' ? 'Pause audio' : status === 'paused' ? 'Resume audio' : 'Listen to page'"
              :aria-label="status === 'playing' ? 'Pause audio' : status === 'paused' ? 'Resume audio' : 'Listen to page'"
            >
              <svg v-if="status === 'playing'" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" rx="1"/>
                <rect x="14" y="4" width="4" height="16" rx="1"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
              </svg>
              <span class="dock-audio-label">{{ status === 'playing' ? 'Pause' : status === 'paused' ? 'Resume' : 'Listen' }}</span>
            </button>

            <button
              v-if="status !== 'idle'"
              type="button"
              class="dock-icon-btn dock-stop-btn"
              @click="stopPlayback"
              title="Stop audio"
              aria-label="Stop audio"
            >
              <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
                <rect x="5" y="5" width="14" height="14" rx="2"/>
              </svg>
            </button>

            <button
              v-if="status !== 'idle'"
              type="button"
              class="dock-rate-btn"
              @click="cycleRate"
              title="Playback speed"
              aria-label="Change playback speed"
            >
              {{ rate }}×
            </button>
          </template>

          <!-- Clean (...) Overflow Menu -->
          <div ref="moreWrapRef" class="dock-more-wrap">
            <button
              type="button"
              class="dock-icon-btn dock-more-btn"
              :class="{ 'is-active': moreOpen }"
              @click.stop="toggleMore"
              :aria-expanded="moreOpen"
              aria-haspopup="menu"
              title="More options (Bookmark, Discuss, Share, Feedback)"
              aria-label="More reader options"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <circle cx="5" cy="12" r="1.8" />
                <circle cx="12" cy="12" r="1.8" />
                <circle cx="19" cy="12" r="1.8" />
              </svg>
              <span v-if="bookmarked" class="dock-bm-dot" aria-hidden="true"></span>
            </button>

            <div v-if="moreOpen" class="dock-more-menu" role="menu">
              <button type="button" class="dm-item" role="menuitem" @click="handleBookmark">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path
                    d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                    :fill="bookmarked ? '#f59e0b' : 'none'"
                    :stroke="bookmarked ? '#f59e0b' : 'currentColor'"
                  />
                </svg>
                <span>{{ bookmarked ? 'Remove bookmark' : 'Bookmark page' }}</span>
              </button>

              <button type="button" class="dm-item" role="menuitem" @click="handleDiscussions">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <span>Discussions &amp; Notes</span>
              </button>

              <div class="dm-divider"></div>

              <button v-if="hasNativeShare" type="button" class="dm-item" role="menuitem" @click="handleShare">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="18" cy="5" r="3"/>
                  <circle cx="6" cy="12" r="3"/>
                  <circle cx="18" cy="19" r="3"/>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                </svg>
                <span>Share page</span>
              </button>

              <button type="button" class="dm-item" role="menuitem" @click="handleCopyLink">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
                <span>{{ copied ? 'Link copied ✓' : 'Copy link' }}</span>
              </button>

              <div class="dm-social-row">
                <button type="button" class="dm-social-pill" role="menuitem" @click="shareLinkedIn">LinkedIn</button>
                <button type="button" class="dm-social-pill" role="menuitem" @click="shareX">X</button>
              </div>

              <div class="dm-divider"></div>

              <button type="button" class="dm-item" role="menuitem" @click="handleTranslate">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                <span>Translate page</span>
              </button>

              <button type="button" class="dm-item" role="menuitem" @click="handlePrint">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 6 2 18 2 18 9"/>
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
                  <rect x="6" y="14" width="12" height="8"/>
                </svg>
                <span>Print / Save PDF</span>
              </button>

              <button type="button" class="dm-item" role="menuitem" @click="handleReportFeedback">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
                  <line x1="4" y1="22" x2="4" y2="15"/>
                </svg>
                <span>Report issue / Feedback</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right corner: Next page -->
        <div class="dock-group dock-right">
          <a
            v-if="nextPage"
            :href="nextPage.link"
            class="dock-nav-btn dock-nav-next"
            :title="`Next: ${nextPage.text}`"
            aria-label="Next chapter"
          >
            <span class="dock-nav-label">Next</span>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
          <span v-else class="dock-nav-btn dock-nav-next is-disabled" aria-disabled="true">
            <span class="dock-nav-label">Next</span>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>
        </div>
      </div>
    </nav>
    <UserModal :is-open="showAuthModal" @close="showAuthModal = false" />
    <FeedbackModal :is-open="showFeedbackModal" @close="showFeedbackModal = false" />
  </Teleport>
</template>

<style scoped>
.reader-dock {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  min-height: 52px;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  background: color-mix(in srgb, var(--vp-c-bg) 92%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid var(--vp-c-divider);
  z-index: 60;
  display: flex;
  flex-direction: column;
}

.dock-progress {
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: transparent;
}

.dock-progress-fill {
  height: 100%;
  background: var(--vp-c-brand-1, #3451b2);
  transition: width 0.25s ease;
}

.dock-inner {
  width: 100%;
  max-width: 960px;
  height: 52px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.dock-group {
  display: flex;
  align-items: center;
}

.dock-center {
  gap: 8px;
}

.dock-left,
.dock-right {
  flex: 0 0 auto;
}

.dock-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 10px;
  border: 1px solid color-mix(in srgb, var(--vp-c-text-1) 16%, transparent);
  background: var(--vp-c-bg-soft);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s, transform 0.1s;
}

.dock-nav-next:not(.is-disabled) {
  background: var(--vp-c-brand-soft);
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 35%, transparent);
  color: var(--vp-c-brand-1);
}

.dock-nav-btn:hover:not(.is-disabled) {
  background: var(--vp-c-brand-soft);
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent);
  color: var(--vp-c-brand-1);
}

.dock-nav-btn:active:not(.is-disabled) {
  transform: scale(0.96);
}

.dock-nav-btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.dock-nav-btn.is-disabled {
  background: transparent;
  border-color: var(--vp-c-divider);
  box-shadow: none;
  color: var(--vp-c-text-3);
  opacity: 0.45;
  cursor: default;
}

.dock-page-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  font-size: 12.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}

.dock-page-btn:hover {
  background: var(--vp-c-brand-soft);
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 35%, transparent);
  color: var(--vp-c-brand-1);
}

.dock-page-btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.dock-page-chevron {
  opacity: 0.65;
  flex-shrink: 0;
}

.dock-page-sep {
  color: var(--vp-c-text-3);
  margin: 0 2px;
}

.dock-icon-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 34px;
  padding: 0 9px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}

.dock-icon-btn:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

.dock-icon-btn.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.dock-stop-btn:hover {
  color: #dc2626;
}

.dock-rate-btn {
  padding: 3px 7px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.dock-rate-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.dock-more-wrap {
  position: relative;
}

.dock-bm-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f59e0b;
}

.dock-more-menu {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  width: 230px;
  padding: 6px;
  border-radius: 12px;
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 120;
  animation: dmPop 0.14s ease-out;
}

@keyframes dmPop {
  from {
    opacity: 0;
    transform: translate(-50%, 4px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

.dm-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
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

.dm-item:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

.dm-item svg {
  flex-shrink: 0;
  color: var(--vp-c-text-2);
}

.dm-item:hover svg {
  color: var(--vp-c-brand-1);
}

.dm-divider {
  height: 1px;
  background: var(--vp-c-divider);
  margin: 4px 6px;
}

.dm-social-row {
  display: flex;
  gap: 6px;
  padding: 2px 8px 4px;
}

.dm-social-pill {
  flex: 1;
  padding: 5px 8px;
  border-radius: 7px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.dm-social-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

@media (max-width: 560px) {
  .reader-dock {
    min-height: 60px;
  }

  .dock-nav-label,
  .dock-audio-label {
    display: none;
  }

  .dock-inner {
    min-height: 60px;
    height: auto;
    padding: 6px max(12px, env(safe-area-inset-right, 0px)) 6px max(12px, env(safe-area-inset-left, 0px));
    gap: 8px;
  }

  .dock-center {
    gap: 6px;
  }

  .dock-center.is-audio-active .dock-page-btn {
    display: none;
  }

  .dock-nav-btn {
    min-width: 52px;
    min-height: 44px;
    padding: 0 14px;
    border-radius: 12px;
    border-width: 1.5px;
  }

  .dock-nav-btn svg {
    width: 22px;
    height: 22px;
    stroke-width: 2.5;
  }

  .dock-icon-btn {
    min-width: 40px;
    min-height: 40px;
    padding: 6px;
  }

  .dock-page-btn {
    min-height: 38px;
    height: 38px;
    padding: 0 11px;
  }

  .dock-rate-btn {
    min-height: 40px;
    min-width: 44px;
    padding: 0 10px;
    border-radius: 10px;
    font-size: 13px;
  }

  .dock-stop-btn svg {
    width: 15px;
    height: 15px;
  }

  .dock-more-menu {
    position: fixed;
    bottom: calc(68px + env(safe-area-inset-bottom, 0px));
    right: max(12px, env(safe-area-inset-right, 0px));
    left: auto;
    transform: none;
    width: 248px;
    max-width: calc(100vw - 24px);
    animation: dmPopMobile 0.14s ease-out;
  }

  .dm-item {
    min-height: 44px;
    padding: 10px 12px;
    font-size: 14px;
  }

  .dm-social-pill {
    min-height: 40px;
    padding: 8px 10px;
    font-size: 13px;
  }
}

@keyframes dmPopMobile {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (pointer: coarse) {
  .dock-nav-btn {
    min-width: 48px;
    min-height: 44px;
  }

  .dm-item {
    min-height: 44px;
  }
}
</style>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useData, useRoute } from 'vitepress'
import BookmarkButton from './BookmarkButton.vue'

const emit = defineEmits(['open-discussions', 'open-chapters'])
const { theme } = useData()
const route = useRoute()

// Build ordered flat reading list from Introduction -> sidebar Parts & Chapters -> Conclusion
const bookPages = computed(() => {
  const pages = [{ text: 'Introduction', link: '/introduction' }]
  const sidebar = theme.value.sidebar || []
  for (const group of sidebar) {
    if (group.link) {
      pages.push({ text: group.text, link: group.link })
    }
    if (group.items && group.items.length) {
      for (const item of group.items) {
        if (item.link) {
          pages.push({ text: item.text, link: item.link })
        }
        if (item.items && item.items.length) {
          for (const sub of item.items) {
            if (sub.link) pages.push({ text: sub.text, link: sub.link })
          }
        }
      }
    }
  }
  pages.push({ text: 'Conclusion & Next Steps', link: '/conclusion' })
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
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim()
    if (!text || /^Continue to:/i.test(text)) return
    blocks.push(text)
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
    await nextTick()
  }
)

onMounted(() => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    synth = window.speechSynthesis
    supported.value = true
    preferredVoice = pickBestVoice()
    synth.onvoiceschanged = () => {
      preferredVoice = pickBestVoice()
    }
  }
})

onUnmounted(() => {
  stopPlayback()
})
</script>

<template>
  <Teleport to="body">
    <nav class="reader-dock" aria-label="Book reader controls">
      <div v-if="status !== 'idle'" class="dock-progress" aria-hidden="true">
        <div class="dock-progress-fill" :style="{ width: `${progressPercent}%` }"></div>
      </div>

      <div class="dock-inner">
        <!-- Left: Previous chapter -->
        <div class="dock-side dock-left">
          <a
            v-if="prevPage"
            :href="prevPage.link"
            class="dock-nav-btn"
            :title="`Previous: ${prevPage.text}`"
            aria-label="Previous chapter"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span class="dock-nav-label">Prev</span>
          </a>
          <span v-else class="dock-nav-btn is-disabled" aria-disabled="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span class="dock-nav-label">Prev</span>
          </span>
        </div>

        <!-- Centre: Page counter + Audio + Bookmark + Discussions -->
        <div class="dock-center">
          <button
            v-if="currentIndex >= 0"
            type="button"
            class="dock-page-btn"
            @click="emit('open-chapters')"
            :title="`Chapters · Page ${currentIndex + 1} of ${bookPages.length}`"
            :aria-label="`Open chapters menu, page ${currentIndex + 1} of ${bookPages.length}`"
          >
            {{ currentIndex + 1 }} <span class="dock-page-sep">/</span> {{ bookPages.length }}
          </button>

          <span v-if="currentIndex >= 0" class="dock-divider" aria-hidden="true"></span>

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

          <span class="dock-divider" aria-hidden="true"></span>

          <BookmarkButton />

          <button
            type="button"
            class="dock-icon-btn"
            @click="emit('open-discussions')"
            title="Discussions, notes & bookmarks"
            aria-label="Open discussions, notes and bookmarks"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>

        <!-- Right: Next chapter -->
        <div class="dock-side dock-right">
          <a
            v-if="nextPage"
            :href="nextPage.link"
            class="dock-nav-btn"
            :title="`Next: ${nextPage.text}`"
            aria-label="Next chapter"
          >
            <span class="dock-nav-label">Next</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
          <span v-else class="dock-nav-btn is-disabled" aria-disabled="true">
            <span class="dock-nav-label">Next</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>
        </div>
      </div>
    </nav>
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
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dock-side {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  min-width: 76px;
}

.dock-right {
  justify-content: flex-end;
}

.dock-center {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 0;
}

.dock-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: background-color 0.15s, color 0.15s;
}

.dock-nav-btn:hover:not(.is-disabled) {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

.dock-nav-btn.is-disabled {
  color: var(--vp-c-text-3);
  opacity: 0.45;
  cursor: default;
}

.dock-page-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 8px;
  border: none;
  border-radius: 8px;
  background: transparent;
  font-size: 12.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}

.dock-page-btn:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

.dock-page-sep {
  color: var(--vp-c-text-3);
  margin: 0 1px;
}

.dock-divider {
  width: 1px;
  height: 18px;
  background: var(--vp-c-divider);
  margin: 0 2px;
}

.dock-icon-btn {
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
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.dock-rate-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

@media (max-width: 560px) {
  .dock-nav-label,
  .dock-audio-label {
    display: none;
  }

  .dock-side {
    min-width: 38px;
  }

  .dock-inner {
    padding: 0 8px;
  }

  .dock-icon-btn,
  .dock-nav-btn {
    padding: 6px;
  }
}
</style>

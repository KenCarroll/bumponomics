<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vitepress'
import { normalizeForSpeech } from '../speechNormalize.js'

const route = useRoute()

const supported = ref(false)
const status = ref('idle') // 'idle' | 'playing' | 'paused'
const rate = ref(1.0)
const chunks = ref([])
const currentChunk = ref(0)
const estimatedMinutes = ref(0)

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
  if (typeof document === 'undefined') return { parts: [], words: 0 }
  const docEl = document.querySelector('.vp-doc')
  if (!docEl) return { parts: [], words: 0 }

  const clone = docEl.cloneNode(true)
  // Strip non-narrative elements: diagrams, code blocks, anchor hashes, scripts, buttons
  clone
    .querySelectorAll(
      'pre, code, svg, .mermaid-wrapper, .mermaid-diagram, .header-anchor, script, style, button, .read-aloud-bar, .custom-block-title'
    )
    .forEach((el) => el.remove())

  const blocks = []
  const selectors = 'h1, h2, h3, h4, p, li, blockquote'
  clone.querySelectorAll(selectors).forEach((el) => {
    // Avoid duplicating nested p inside blockquote or li
    if (el.parentElement && el.parentElement.closest('blockquote, li') && el.tagName === 'P') {
      return
    }
    const rawText = (el.textContent || '').replace(/\s+/g, ' ').trim()
    if (!rawText) return
    if (/^Continue to:/i.test(rawText)) return
    const text = normalizeForSpeech(rawText)
    if (text) blocks.push(text)
  })

  const fullText = blocks.join(' ')
  const wordCount = fullText ? fullText.split(/\s+/).length : 0

  // Split into sentence-sized chunks (<= 220 chars) to prevent Chrome's 15s Web Speech stall
  const parts = []
  for (const block of blocks) {
    const sentences = block.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [block]
    let buffer = ''
    for (const rawSentence of sentences) {
      const sentence = rawSentence.trim()
      if (!sentence) continue
      if (buffer && (buffer.length + sentence.length + 1) > 220) {
        parts.push(buffer)
        buffer = sentence
      } else {
        buffer = buffer ? `${buffer} ${sentence}` : sentence
      }
    }
    if (buffer) parts.push(buffer)
  }

  return { parts, words: wordCount }
}

function refreshEstimate() {
  const { words } = extractReadableChunks()
  estimatedMinutes.value = Math.max(1, Math.round(words / 155))
}

function stopPlayback() {
  activeRunId += 1
  if (synth) {
    synth.cancel()
  }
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
    if (status.value === 'playing') {
      speakFrom(index + 1, runId)
    }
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

  const { parts } = extractReadableChunks()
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

  // Apply new rate immediately from current sentence if currently playing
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
    setTimeout(refreshEstimate, 80)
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
    setTimeout(refreshEstimate, 80)
  }
})

onUnmounted(() => {
  stopPlayback()
})
</script>

<template>
  <div v-if="supported" class="read-aloud-bar" role="region" aria-label="Read aloud audio player">
    <button
      type="button"
      class="ra-play-btn"
      @click="handlePlayPause"
      :aria-label="status === 'playing' ? 'Pause reading' : status === 'paused' ? 'Resume reading' : 'Listen to this page'"
    >
      <svg v-if="status === 'playing'" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <rect x="6" y="4" width="4" height="16" rx="1"/>
        <rect x="14" y="4" width="4" height="16" rx="1"/>
      </svg>
      <svg v-else viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <polygon points="6 4 20 12 6 20 6 4"/>
      </svg>
      <span>
        {{ status === 'playing' ? 'Pause' : status === 'paused' ? 'Resume' : 'Listen' }}
      </span>
    </button>

    <button
      v-if="status !== 'idle'"
      type="button"
      class="ra-stop-btn"
      @click="stopPlayback"
      aria-label="Stop reading"
      title="Stop"
    >
      <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
        <rect x="5" y="5" width="14" height="14" rx="2"/>
      </svg>
    </button>

    <div class="ra-meta">
      <template v-if="status === 'idle'">
        <span class="ra-hint">Read aloud &middot; ~{{ estimatedMinutes }} min</span>
      </template>
      <template v-else>
        <div class="ra-progress-track" aria-hidden="true">
          <div class="ra-progress-fill" :style="{ width: `${progressPercent}%` }"></div>
        </div>
        <span class="ra-pct">{{ progressPercent }}%</span>
      </template>
    </div>

    <button
      type="button"
      class="ra-rate-btn"
      @click="cycleRate"
      title="Playback speed"
      aria-label="Change playback speed"
    >
      {{ rate }}×
    </button>
  </div>
</template>

<style scoped>
.read-aloud-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  margin-bottom: 20px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
}

.ra-play-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 9999px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}

.ra-play-btn:hover {
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.ra-stop-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.ra-stop-btn:hover {
  border-color: #dc2626;
  color: #dc2626;
}

.ra-meta {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.ra-hint {
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ra-progress-track {
  flex: 1;
  height: 5px;
  border-radius: 9999px;
  background: var(--vp-c-divider);
  overflow: hidden;
}

.ra-progress-fill {
  height: 100%;
  background: var(--vp-c-brand-1);
  border-radius: 9999px;
  transition: width 0.25s ease;
}

.ra-pct {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  min-width: 32px;
  text-align: right;
}

.ra-rate-btn {
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.ra-rate-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
</style>

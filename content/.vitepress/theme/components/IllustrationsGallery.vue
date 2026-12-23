<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { data as gallery } from '../../../illustrations.data.mjs'

const query = ref('')
const activePart = ref('all')
const copiedKey = ref('')
const activePlate = ref(null)
const dialogRef = ref(null)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return gallery.items.filter((item) => {
    if (activePart.value !== 'all' && item.partId !== activePart.value) return false
    if (!q) return true
    return (
      item.plateTitle.toLowerCase().includes(q) ||
      item.captionText.toLowerCase().includes(q) ||
      item.chapterTitle.toLowerCase().includes(q) ||
      item.partName.toLowerCase().includes(q)
    )
  })
})

function openLightbox(plate) {
  activePlate.value = plate
  if (dialogRef.value && typeof dialogRef.value.showModal === 'function') {
    dialogRef.value.showModal()
  }
}

function closeLightbox() {
  if (dialogRef.value && dialogRef.value.open) {
    dialogRef.value.close()
  }
}

function onDialogClose() {
  activePlate.value = null
}

// Fallback light-dismiss for Safari / browsers without native <dialog closedby="any">
function onDialogClick(event) {
  const dlg = dialogRef.value
  if (!dlg || event.target !== dlg) return
  if ('closedBy' in HTMLDialogElement.prototype) return
  const rect = dlg.getBoundingClientRect()
  const inside =
    rect.top <= event.clientY &&
    event.clientY <= rect.top + rect.height &&
    rect.left <= event.clientX &&
    event.clientX <= rect.left + rect.width
  if (!inside) dlg.close()
}

async function copyImageUrl(plate) {
  if (typeof window === 'undefined') return
  const url = `${window.location.origin}${plate.src}`
  try {
    await navigator.clipboard.writeText(url)
    copiedKey.value = `img-${plate.number}`
    setTimeout(() => {
      if (copiedKey.value === `img-${plate.number}`) copiedKey.value = ''
    }, 2000)
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}

function stepLightbox(delta) {
  if (!activePlate.value) return
  const list = filtered.value
  const idx = list.findIndex((i) => i.number === activePlate.value.number)
  if (idx === -1 || list.length < 2) return
  activePlate.value = list[(idx + delta + list.length) % list.length]
}

function onKeydown(e) {
  if (!dialogRef.value || !dialogRef.value.open) return
  if (e.key === 'ArrowRight') stepLightbox(1)
  if (e.key === 'ArrowLeft') stepLightbox(-1)
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="illustrations-gallery">
    <div class="ig-controls">
      <div class="ig-search-wrap">
        <input
          v-model="query"
          type="search"
          class="ig-search"
          placeholder="Filter by title, concept, or chapter…"
          aria-label="Filter illustrations"
        />
        <span class="ig-count">{{ filtered.length }} of {{ gallery.total }} plates</span>
      </div>

      <div class="ig-pills" role="tablist" aria-label="Filter illustrations by Part">
        <button
          type="button"
          class="ig-pill"
          :class="{ 'is-active': activePart === 'all' }"
          @click="activePart = 'all'"
        >
          All ({{ gallery.total }})
        </button>
        <button
          v-for="part in gallery.parts"
          :key="part.id"
          type="button"
          class="ig-pill"
          :class="{ 'is-active': activePart === part.id }"
          @click="activePart = part.id"
        >
          {{ part.label }} ({{ part.count }})
        </button>
      </div>
    </div>

    <div v-if="filtered.length === 0" class="ig-empty">
      No illustrations match "{{ query }}".
      <button type="button" class="ig-reset" @click="query = ''; activePart = 'all'">Reset filters</button>
    </div>

    <div v-else class="ig-grid">
      <article v-for="plate in filtered" :key="plate.number" class="ig-card">
        <button
          type="button"
          class="ig-thumb-btn"
          :aria-label="`Inspect full-size illustration: ${plate.plateTitle}`"
          @click="openLightbox(plate)"
        >
          <img :src="plate.src" :alt="plate.alt" loading="lazy" />
          <span class="ig-plate-badge">Plate {{ plate.number }}</span>
        </button>

        <div class="ig-meta">
          <div class="ig-chapter-row">
            <span class="ig-part-tag">{{ plate.partLabel }}</span>
            <a :href="plate.chapterLink" class="ig-chapter-link">{{ plate.chapterTitle }} →</a>
          </div>
          <h3 class="ig-title">{{ plate.plateTitle }}</h3>
          <p class="ig-caption">{{ plate.captionText }}</p>

          <div class="ig-actions">
            <button type="button" class="ig-btn ig-btn-primary" @click="openLightbox(plate)">
              Zoom
            </button>
            <button type="button" class="ig-btn" @click="copyImageUrl(plate)">
              {{ copiedKey === `img-${plate.number}` ? 'Copied ✓' : 'Copy image link' }}
            </button>
            <a :href="plate.src" :download="plate.filename" class="ig-btn">
              Download
            </a>
          </div>
        </div>
      </article>
    </div>

    <dialog
      ref="dialogRef"
      class="ig-lightbox"
      closedby="any"
      :aria-label="activePlate ? activePlate.plateTitle : 'Illustration preview'"
      @close="onDialogClose"
      @click="onDialogClick"
    >
      <div v-if="activePlate" class="ig-lb-inner">
        <div class="ig-lb-head">
          <div class="ig-lb-meta">
            <span class="ig-part-tag">Plate {{ activePlate.number }} · {{ activePlate.partLabel }}</span>
            <a :href="activePlate.chapterLink" class="ig-chapter-link" @click="closeLightbox">
              {{ activePlate.chapterTitle }} →
            </a>
          </div>
          <button type="button" class="ig-lb-close" aria-label="Close preview" @click="closeLightbox">
            ✕
          </button>
        </div>

        <div class="ig-lb-stage">
          <img :src="activePlate.src" :alt="activePlate.alt" />
        </div>

        <p class="ig-lb-caption">{{ activePlate.captionText }}</p>

        <div class="ig-lb-foot">
          <div class="ig-lb-nav">
            <button type="button" class="ig-btn" @click="stepLightbox(-1)">← Previous</button>
            <button type="button" class="ig-btn" @click="stepLightbox(1)">Next →</button>
          </div>
          <div class="ig-lb-share">
            <button type="button" class="ig-btn ig-btn-primary" @click="copyImageUrl(activePlate)">
              {{ copiedKey === `img-${activePlate.number}` ? 'Image URL copied ✓' : 'Copy image link' }}
            </button>
            <a :href="activePlate.src" :download="activePlate.filename" class="ig-btn">
              Download
            </a>
          </div>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.illustrations-gallery {
  margin-block-start: 1.5rem;
}

.ig-controls {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-block-end: 1.75rem;
}

.ig-search-wrap {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.ig-search {
  flex: 1 1 260px;
  padding: 0.6rem 0.9rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.95rem;
}

.ig-search:focus {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}

.ig-count {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.ig-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.ig-pill {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}

.ig-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.ig-pill.is-active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}

.ig-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

@media (max-width: 640px) {
  .ig-grid {
    grid-template-columns: 1fr;
  }
}

.ig-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.ig-card:hover {
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 45%, var(--vp-c-divider));
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
}

.ig-thumb-btn {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 0;
  border-bottom: 1px solid var(--vp-c-divider);
  background: #ffffff;
  overflow: hidden;
  cursor: zoom-in;
}

.ig-thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  padding: 0.35rem;
  box-sizing: border-box;
}

.ig-plate-badge {
  position: absolute;
  top: 0.55rem;
  left: 0.55rem;
  padding: 0.18rem 0.55rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.ig-meta {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0.95rem 1.05rem 1.05rem;
  gap: 0.45rem;
}

.ig-chapter-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  font-size: 0.78rem;
}

.ig-part-tag {
  padding: 0.12rem 0.5rem;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 700;
  font-size: 0.72rem;
}

.ig-chapter-link {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
}

.ig-chapter-link:hover {
  text-decoration: underline;
}

.ig-title {
  margin: 0 !important;
  font-size: 1rem;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.ig-caption {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.ig-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-block-start: 0.45rem;
}

.ig-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.34rem 0.72rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1) !important;
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none !important;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s;
}

.ig-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.ig-btn-primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff !important;
}

.ig-btn-primary:hover {
  background: var(--vp-c-brand-2);
}

.ig-empty {
  padding: 2rem;
  text-align: center;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 12px;
  color: var(--vp-c-text-2);
}

.ig-reset {
  margin-inline-start: 0.5rem;
  color: var(--vp-c-brand-1);
  font-weight: 600;
  background: none;
  border: 0;
  cursor: pointer;
  text-decoration: underline;
}

.ig-lightbox {
  max-width: min(960px, 94vw);
  max-height: 92vh;
  width: 100%;
  padding: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
}

.ig-lightbox::backdrop {
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(3px);
}

.ig-lb-inner {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.15rem 1.25rem;
  max-height: 92vh;
  box-sizing: border-box;
}

.ig-lb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.ig-lb-meta {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.ig-lb-close {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 1rem;
  cursor: pointer;
  flex-shrink: 0;
}

.ig-lb-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 0.5rem;
  overflow: hidden;
  min-height: 0;
}

.ig-lb-stage img {
  max-width: 100%;
  max-height: 58vh;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}

.ig-lb-caption {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.ig-lb-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.ig-lb-nav,
.ig-lb-share {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>

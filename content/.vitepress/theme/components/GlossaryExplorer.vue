<script setup>
import { ref, computed, onMounted } from 'vue'

const slotHost = ref(null)
const items = ref([])
const isEnhanced = ref(false)

const searchQuery = ref('')
const sortOrder = ref('asc') // 'asc' (A-Z) | 'desc' (Z-A)
const viewMode = ref('list') // 'list' | 'cards'
const activeLetter = ref('ALL')

function extractItems() {
  if (!slotHost.value) return
  const rows = slotHost.value.querySelectorAll('tbody tr')
  if (!rows.length) return

  const parsed = []
  rows.forEach((tr, idx) => {
    const cells = tr.querySelectorAll('td')
    if (cells.length < 2) return

    const termCell = cells[0]
    const meaningCell = cells[1]
    const linkCell = cells[2]

    const termText = (termCell.textContent || '').trim()
    const meaningText = (meaningCell.textContent || '').trim()
    const anchor = linkCell ? linkCell.querySelector('a') : null
    const linkText = anchor ? (anchor.textContent || '').trim() : (linkCell?.textContent || '').trim()
    const linkHref = anchor ? anchor.getAttribute('href') || '' : ''

    const firstChar = termText.charAt(0).toUpperCase()
    const letter = /[A-Z]/.test(firstChar) ? firstChar : '#'

    parsed.push({
      id: `term-${idx}`,
      termText,
      termHtml: termCell.innerHTML,
      meaningText,
      meaningHtml: meaningCell.innerHTML,
      linkText,
      linkHref,
      letter
    })
  })

  if (parsed.length > 0) {
    items.value = parsed
    isEnhanced.value = true
  }
}

onMounted(() => {
  extractItems()
})

const availableLetters = computed(() => {
  const set = new Set(items.value.map((item) => item.letter))
  const sorted = Array.from(set).sort((a, b) => {
    if (a === '#') return -1
    if (b === '#') return 1
    return a.localeCompare(b)
  })
  return sorted
})

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  let list = items.value.filter((item) => {
    if (activeLetter.value !== 'ALL' && item.letter !== activeLetter.value) {
      return false
    }
    if (!q) return true
    return (
      item.termText.toLowerCase().includes(q) ||
      item.meaningText.toLowerCase().includes(q) ||
      item.linkText.toLowerCase().includes(q)
    )
  })

  list = [...list].sort((a, b) => {
    const cmp = a.termText.localeCompare(b.termText, 'en', { sensitivity: 'base' })
    return sortOrder.value === 'asc' ? cmp : -cmp
  })

  return list
})

const hasActiveFilter = computed(() => {
  return searchQuery.value.trim().length > 0 || activeLetter.value !== 'ALL'
})

function resetFilters() {
  searchQuery.value = ''
  activeLetter.value = 'ALL'
}
</script>

<template>
  <div class="glossary-explorer">
    <!-- Progressive-enhancement fallback / markdown single source of truth -->
    <div ref="slotHost" class="glossary-source" :class="{ 'is-hidden': isEnhanced }">
      <slot />
    </div>

    <template v-if="isEnhanced">
      <!-- ListHeader Toolbar -->
      <div class="glossary-list-header" role="region" aria-label="Glossary search, sort, and view controls">
        <div class="glh-top-row">
          <search class="glh-search-wrap">
            <svg class="glh-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="glossary-search"
              v-model="searchQuery"
              name="glossary-search"
              type="search"
              class="glh-search-input"
              placeholder="Search terms or meanings…"
              aria-label="Search glossary terms"
              autocomplete="off"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="glh-clear-btn"
              aria-label="Clear search"
              @click="searchQuery = ''"
            >
              ×
            </button>
          </search>

          <div class="glh-controls">
            <!-- Sort A-Z / Z-A -->
            <div class="glh-segmented" role="group" aria-label="Sort order">
              <button
                type="button"
                class="glh-seg-btn"
                :class="{ active: sortOrder === 'asc' }"
                :aria-pressed="sortOrder === 'asc'"
                @click="sortOrder = 'asc'"
              >
                A–Z
              </button>
              <button
                type="button"
                class="glh-seg-btn"
                :class="{ active: sortOrder === 'desc' }"
                :aria-pressed="sortOrder === 'desc'"
                @click="sortOrder = 'desc'"
              >
                Z–A
              </button>
            </div>

            <!-- View Mode: List / Cards -->
            <div class="glh-segmented" role="group" aria-label="Display layout">
              <button
                type="button"
                class="glh-seg-btn"
                :class="{ active: viewMode === 'list' }"
                :aria-pressed="viewMode === 'list'"
                @click="viewMode = 'list'"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
                <span>List</span>
              </button>
              <button
                type="button"
                class="glh-seg-btn"
                :class="{ active: viewMode === 'cards' }"
                :aria-pressed="viewMode === 'cards'"
                @click="viewMode = 'cards'"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                <span>Cards</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Letter Filter Bar + Result Count -->
        <div class="glh-filter-row">
          <div class="glh-letters" role="group" aria-label="Filter by starting letter">
            <button
              type="button"
              class="glh-letter-pill"
              :class="{ active: activeLetter === 'ALL' }"
              :aria-pressed="activeLetter === 'ALL'"
              @click="activeLetter = 'ALL'"
            >
              All
            </button>
            <button
              v-for="letter in availableLetters"
              :key="letter"
              type="button"
              class="glh-letter-pill"
              :class="{ active: activeLetter === letter }"
              :aria-pressed="activeLetter === letter"
              @click="activeLetter = activeLetter === letter ? 'ALL' : letter"
            >
              {{ letter }}
            </button>
          </div>

          <div class="glh-meta">
            <span class="glh-count">
              {{ filteredItems.length }} of {{ items.length }} terms
            </span>
            <button
              v-if="hasActiveFilter"
              type="button"
              class="glh-reset-link"
              @click="resetFilters"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredItems.length === 0" class="glossary-empty">
        <p class="glossary-empty-text">
          No glossary terms match <strong>"{{ searchQuery || activeLetter }}"</strong>.
        </p>
        <button type="button" class="glossary-empty-btn" @click="resetFilters">
          Reset filters
        </button>
      </div>

      <!-- List View -->
      <div v-else-if="viewMode === 'list'" class="glossary-list" role="list">
        <article
          v-for="item in filteredItems"
          :key="item.id"
          class="glossary-list-item"
          role="listitem"
        >
          <div class="gli-head">
            <h2 class="gli-term" v-html="item.termHtml" />
            <a v-if="item.linkHref" :href="item.linkHref" class="gli-chapter-link">
              {{ item.linkText }} →
            </a>
          </div>
          <p class="gli-meaning" v-html="item.meaningHtml" />
        </article>
      </div>

      <!-- Cards View -->
      <div v-else class="glossary-cards" role="list">
        <article
          v-for="item in filteredItems"
          :key="item.id"
          class="glossary-card"
          role="listitem"
        >
          <h2 class="gc-term" v-html="item.termHtml" />
          <p class="gc-meaning" v-html="item.meaningHtml" />
          <div v-if="item.linkHref" class="gc-footer">
            <a :href="item.linkHref" class="gc-chapter-link">
              Read in {{ item.linkText }} →
            </a>
          </div>
        </article>
      </div>
    </template>
  </div>
</template>

<style scoped>
.glossary-explorer {
  margin: 1.5rem 0 2rem;
}

.glossary-source.is-hidden {
  display: none;
}

/* ListHeader Container */
.glossary-list-header {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  padding: 0.9rem 1rem;
  margin-bottom: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.glh-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.glh-search-wrap {
  position: relative;
  flex: 1 1 240px;
  display: flex;
  align-items: center;
}

.glh-search-icon {
  position: absolute;
  left: 0.75rem;
  color: var(--vp-c-text-3);
  pointer-events: none;
}

.glh-search-input {
  width: 100%;
  min-height: 40px;
  padding: 0.45rem 2rem 0.45rem 2.25rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.glh-search-input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1, #3451b2);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--vp-c-brand-1, #3451b2) 16%, transparent);
}

.glh-clear-btn {
  position: absolute;
  right: 0.4rem;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 1.15rem;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.glh-clear-btn:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.glh-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.glh-segmented {
  display: inline-flex;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  padding: 2px;
  gap: 2px;
}

.glh-seg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-height: 34px;
  padding: 0.25rem 0.65rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
  white-space: nowrap;
}

.glh-seg-btn:hover {
  color: var(--vp-c-text-1);
}

.glh-seg-btn.active {
  background: var(--vp-c-brand-1, #3451b2);
  color: #ffffff;
}

/* Filter Row */
.glh-filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--vp-c-divider);
}

.glh-letters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.28rem;
}

.glh-letter-pill {
  min-width: 28px;
  min-height: 28px;
  padding: 0 0.45rem;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.glh-letter-pill:hover {
  background: var(--vp-c-bg);
  border-color: var(--vp-c-border);
  color: var(--vp-c-text-1);
}

.glh-letter-pill.active {
  background: color-mix(in srgb, var(--vp-c-brand-1, #3451b2) 12%, transparent);
  border-color: color-mix(in srgb, var(--vp-c-brand-1, #3451b2) 35%, transparent);
  color: var(--vp-c-brand-1, #3451b2);
}

.glh-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.glh-reset-link {
  border: none;
  background: transparent;
  color: var(--vp-c-brand-1, #3451b2);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* Empty State */
.glossary-empty {
  text-align: center;
  padding: 2.25rem 1rem;
  border: 1px dashed var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.glossary-empty-text {
  margin: 0 0 0.9rem;
  color: var(--vp-c-text-2);
}

.glossary-empty-btn {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-brand-1, #3451b2);
  background: var(--vp-c-brand-1, #3451b2);
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

/* List View */
.glossary-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg);
}

.glossary-list-item {
  padding: 1rem 1.15rem;
  border-bottom: 1px solid var(--vp-c-divider);
  transition: background-color 0.15s ease;
}

.glossary-list-item:last-child {
  border-bottom: none;
}

.glossary-list-item:hover {
  background: var(--vp-c-bg-soft);
}

.gli-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.35rem 1rem;
  margin-bottom: 0.35rem;
}

.gli-term {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1rem !important;
  line-height: 1.35 !important;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.gli-chapter-link {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--vp-c-brand-1, #3451b2);
  text-decoration: none;
  white-space: nowrap;
}

.gli-chapter-link:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.gli-meaning {
  margin: 0 !important;
  font-size: 0.93rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

/* Cards View */
.glossary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(275px, 1fr));
  gap: 0.95rem;
}

.glossary-card {
  display: flex;
  flex-direction: column;
  padding: 1.1rem 1.15rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
}

.glossary-card:hover {
  border-color: color-mix(in srgb, var(--vp-c-brand-1, #3451b2) 45%, var(--vp-c-border));
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
}

.gc-term {
  margin: 0 0 0.5rem !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.02rem !important;
  line-height: 1.35 !important;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.gc-meaning {
  margin: 0 !important;
  flex: 1;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.gc-footer {
  margin-top: 0.85rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--vp-c-divider);
}

.gc-chapter-link {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--vp-c-brand-1, #3451b2);
  text-decoration: none;
}

.gc-chapter-link:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

@media (max-width: 640px) {
  .glh-controls {
    width: 100%;
    justify-content: space-between;
  }

  .glh-seg-btn {
    min-height: 40px;
    padding: 0.35rem 0.75rem;
  }

  .glh-search-input {
    min-height: 44px;
    font-size: 16px;
  }

  .glh-letter-pill {
    min-width: 34px;
    min-height: 34px;
  }

  .glossary-cards {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .glh-search-input,
  .glh-seg-btn,
  .glh-letter-pill,
  .glossary-list-item,
  .glossary-card {
    transition: none;
  }
}
</style>

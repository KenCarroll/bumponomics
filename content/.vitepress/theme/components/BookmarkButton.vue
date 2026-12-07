<script setup>
import { computed } from 'vue'
import { useRoute, useData } from 'vitepress'
import { isBookmarked, toggleBookmark } from '../bookmarks.js'

const route = useRoute()
const { page } = useData()

const active = computed(() => {
  return isBookmarked(route.path)
})

const tooltipText = computed(() => (active.value ? 'Remove bookmark' : 'Bookmark'))

async function handleClick() {
  const currentTitle = page.value?.title || document.title.replace(/ \| BUMPONOMICS[®™]/, '')
  await toggleBookmark(route.path, currentTitle)
}
</script>

<template>
  <button
    type="button"
    class="bookmark-toggle-btn"
    :class="{ 'is-active': active }"
    @click="handleClick"
    :title="tooltipText"
    :data-tooltip="tooltipText"
    :aria-label="tooltipText"
    :aria-pressed="active"
  >
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path
        d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
        :fill="active ? '#f59e0b' : 'none'"
        :stroke="active ? '#f59e0b' : 'currentColor'"
      />
    </svg>
  </button>
</template>

<style scoped>
.bookmark-toggle-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  margin-right: 0;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.bookmark-toggle-btn:hover {
  background: var(--vp-c-bg-soft);
  color: #d97706;
}

.bookmark-toggle-btn.is-active {
  color: #f59e0b;
}

.bookmark-toggle-btn::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(2px);
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s ease, transform 0.15s ease;
  z-index: 200;
}

.bookmark-toggle-btn:hover::after,
.bookmark-toggle-btn:focus-visible::after {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}
</style>

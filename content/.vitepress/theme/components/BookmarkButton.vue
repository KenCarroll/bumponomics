<script setup>
import { computed } from 'vue'
import { useRoute, useData } from 'vitepress'
import { isBookmarked, toggleBookmark } from '../bookmarks.js'

const route = useRoute()
const { page } = useData()

const active = computed(() => {
  return isBookmarked(route.path)
})

async function handleClick() {
  const currentTitle = page.value?.title || document.title.replace(' | BUMPONOMICS™', '')
  await toggleBookmark(route.path, currentTitle)
}
</script>

<template>
  <button 
    class="bookmark-toggle-btn" 
    :class="{ 'is-active': active }" 
    @click="handleClick"
    :title="active ? 'Remove bookmark' : 'Bookmark this chapter'"
    aria-label="Toggle Bookmark"
  >
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
      <path 
        d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" 
        :fill="active ? '#f59e0b' : 'none'" 
        :stroke="active ? '#f59e0b' : 'currentColor'"
      />
    </svg>
    <span class="bookmark-label">{{ active ? 'Bookmarked' : 'Bookmark' }}</span>
  </button>
</template>

<style scoped>
.bookmark-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--vp-c-bg-mute, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.1));
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2, #64748b);
  cursor: pointer;
  transition: all 0.2s ease;
  margin-right: 8px;
}

.bookmark-toggle-btn:hover {
  color: var(--vp-c-text-1, #0f172a);
  border-color: #f59e0b;
  background: rgba(245, 158, 11, 0.08);
}

.bookmark-toggle-btn.is-active {
  color: #d97706;
  border-color: #f59e0b;
  background: rgba(245, 158, 11, 0.12);
}

@media (max-width: 768px) {
  .bookmark-label {
    display: none;
  }
  .bookmark-toggle-btn {
    padding: 6px;
    border-radius: 50%;
  }
}
</style>

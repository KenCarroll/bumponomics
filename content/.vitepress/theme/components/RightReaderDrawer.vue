<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vitepress'
import { bookmarks, toggleBookmark } from '../bookmarks.js'
import { currentUser } from '../firebase.js'
import ChapterInteractions from './ChapterInteractions.vue'
import UserModal from './UserModal.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  initialTab: {
    type: String,
    default: 'discussions' // 'discussions' | 'notes' | 'bookmarks'
  }
})

const emit = defineEmits(['close'])
const route = useRoute()
const showAuthModal = ref(false)

const isDocPage = computed(() => {
  const p = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  return Boolean(p && p !== '' && p !== '/index')
})

const activeTab = ref(props.initialTab || 'discussions')

watch(
  () => [props.isOpen, props.initialTab, isDocPage.value],
  ([open, tab, doc]) => {
    if (open) {
      if (!doc && (tab === 'discussions' || tab === 'notes')) {
        activeTab.value = 'bookmarks'
      } else {
        activeTab.value = tab || (doc ? 'discussions' : 'bookmarks')
      }
    }
  },
  { immediate: true }
)

function formatTimestamp(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

async function removeBookmark(item, e) {
  e.preventDefault()
  e.stopPropagation()
  await toggleBookmark(item.path, item.title)
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.isOpen) {
    emit('close')
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div class="right-drawer-overlay" :class="{ open: isOpen }" @click="$emit('close')"></div>

    <aside class="right-drawer" :class="{ open: isOpen }" role="dialog" aria-label="Reader panel">
      <div class="rd-header">
        <span class="rd-title">Reader Panel</span>
        <button type="button" class="rd-close-btn" @click="$emit('close')" aria-label="Close reader panel">&times;</button>
      </div>

      <div class="rd-tabs" role="tablist">
        <button
          v-if="isDocPage"
          type="button"
          class="rd-tab"
          :class="{ active: activeTab === 'discussions' }"
          role="tab"
          :aria-selected="activeTab === 'discussions'"
          @click="activeTab = 'discussions'"
        >
          Discussions
        </button>
        <button
          v-if="isDocPage"
          type="button"
          class="rd-tab"
          :class="{ active: activeTab === 'notes' }"
          role="tab"
          :aria-selected="activeTab === 'notes'"
          @click="activeTab = 'notes'"
        >
          Notes
        </button>
        <button
          type="button"
          class="rd-tab"
          :class="{ active: activeTab === 'bookmarks' }"
          role="tab"
          :aria-selected="activeTab === 'bookmarks'"
          @click="activeTab = 'bookmarks'"
        >
          <span>Bookmarks</span>
          <span v-if="bookmarks.length" class="rd-badge">{{ bookmarks.length }}</span>
        </button>
      </div>

      <div class="rd-body">
        <template v-if="activeTab === 'bookmarks'">
          <div v-if="!currentUser" class="rd-empty">
            <p class="rd-empty-title">Sign in to save bookmarks</p>
            <p class="rd-empty-desc">
              Save chapters to your account and access them across devices.
            </p>
            <button type="button" class="rd-signin-btn" @click="showAuthModal = true">
              Sign in for Bookmarks
            </button>
          </div>
          <div v-else-if="bookmarks.length === 0" class="rd-empty">
            <p class="rd-empty-title">No bookmarks saved yet</p>
            <p class="rd-empty-desc">
              Use the ⋯ menu in the bottom reader bar on any chapter to bookmark it here.
            </p>
          </div>
          <div v-else class="rd-bookmarks-list">
            <a
              v-for="item in bookmarks"
              :key="item.id"
              :href="item.path"
              class="rd-bookmark-row"
              @click="$emit('close')"
            >
              <div class="rd-bookmark-info">
                <span class="rd-bookmark-title">{{ item.title || item.path }}</span>
                <span v-if="item.timestamp" class="rd-bookmark-date">{{ formatTimestamp(item.timestamp) }}</span>
              </div>
              <button
                type="button"
                class="rd-delete-btn"
                @click="(e) => removeBookmark(item, e)"
                title="Remove bookmark"
                aria-label="Remove bookmark"
              >
                &times;
              </button>
            </a>
          </div>
        </template>

        <template v-else-if="isDocPage">
          <ChapterInteractions :in-drawer="true" :external-tab="activeTab" />
        </template>
      </div>
    </aside>
    <UserModal :is-open="showAuthModal" @close="showAuthModal = false" />
  </Teleport>
</template>

<style scoped>
.right-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.25s ease;
  z-index: 100;
  backdrop-filter: blur(2px);
}

.right-drawer-overlay.open {
  opacity: 1;
  visibility: visible;
}

.right-drawer {
  position: fixed;
  top: 0;
  right: 0;
  transform: translateX(100%);
  visibility: hidden;
  width: min(410px, 92vw);
  height: 100vh;
  background: var(--vp-c-bg);
  box-shadow: none;
  transition: transform 0.28s cubic-bezier(0.25, 1, 0.5, 1), visibility 0.28s ease;
  z-index: 101;
  display: flex;
  flex-direction: column;
}

.right-drawer.open {
  transform: translateX(0);
  visibility: visible;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.14);
}

.rd-header {
  height: var(--vp-nav-height, 64px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  border-bottom: 1px solid var(--vp-c-divider);
  flex-shrink: 0;
}

.rd-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.rd-close-btn {
  background: none;
  border: none;
  font-size: 28px;
  line-height: 1;
  color: var(--vp-c-text-1);
  cursor: pointer;
  padding: 4px;
}

.rd-close-btn:hover {
  color: var(--vp-c-brand-1);
}

.rd-tabs {
  display: flex;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 0 12px;
  gap: 4px;
  flex-shrink: 0;
}

.rd-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 11px 12px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--vp-c-text-2);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;
}

.rd-tab:hover {
  color: var(--vp-c-text-1);
}

.rd-tab.active {
  color: var(--vp-c-brand-1);
  border-bottom-color: var(--vp-c-brand-1);
}

.rd-badge {
  background: #f59e0b;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 10px;
}

.rd-body {
  flex: 1;
  overflow-y: auto;
  padding: 18px 20px 28px;
}

.rd-empty {
  text-align: center;
  padding: 36px 12px;
}

.rd-empty-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin: 0 0 6px;
}

.rd-empty-desc {
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  margin: 0;
}

.rd-signin-btn {
  margin-top: 16px;
  padding: 9px 18px;
  border-radius: 9999px;
  border: none;
  background: var(--vp-c-brand-1, #3451b2);
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

.rd-signin-btn:hover {
  background: var(--vp-c-brand-2, #3a5ccc);
}

.rd-bookmarks-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rd-bookmark-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 11px 12px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s, background-color 0.15s;
}

.rd-bookmark-row:hover {
  border-color: #f59e0b;
  background: var(--vp-c-bg-mute);
}

.rd-bookmark-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.rd-bookmark-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.35;
}

.rd-bookmark-date {
  font-size: 11.5px;
  color: var(--vp-c-text-3);
}

.rd-delete-btn {
  background: none;
  border: none;
  font-size: 20px;
  line-height: 1;
  color: var(--vp-c-text-3);
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
}

.rd-delete-btn:hover {
  color: #dc2626;
  background: rgba(239, 68, 68, 0.1);
}
</style>

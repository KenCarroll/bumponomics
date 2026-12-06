<script setup>
import { bookmarks, toggleBookmark } from '../bookmarks.js'

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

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
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-backdrop" @click.self="$emit('close')">
      <div class="bookmarks-card">
        <div class="modal-header">
          <div class="header-left">
            <span class="bookmark-icon">🔖</span>
            <h2 class="modal-title">Saved Bookmarks</h2>
            <span class="count-badge">{{ bookmarks.length }}</span>
          </div>
          <button class="modal-close-btn" @click="$emit('close')" aria-label="Close modal">&times;</button>
        </div>

        <div v-if="bookmarks.length === 0" class="empty-state">
          <div class="empty-icon">📖</div>
          <h3>No bookmarks saved yet</h3>
          <p>Click the <strong>Bookmark</strong> button on any chapter or concept to save it here for quick access offline and on any device.</p>
        </div>

        <div v-else class="bookmarks-list">
          <a 
            v-for="item in bookmarks" 
            :key="item.id" 
            :href="item.path" 
            class="bookmark-row"
            @click="$emit('close')"
          >
            <div class="row-content">
              <span class="row-title">{{ item.title || item.path }}</span>
              <span class="row-date">{{ formatTimestamp(item.timestamp) }}</span>
            </div>
            <button 
              class="delete-btn" 
              @click="(e) => removeBookmark(item, e)"
              title="Remove bookmark"
              aria-label="Remove bookmark"
            >
              &times;
            </button>
          </a>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(6px);
  z-index: 999999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.bookmarks-card {
  position: relative;
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.12));
  border-radius: 16px;
  max-width: 480px;
  width: 100%;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  padding: 24px;
  box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.25);
  color: var(--vp-c-text-1, #1e293b);
  animation: scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes scaleUp {
  from { transform: scale(0.92); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.08));
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bookmark-icon {
  font-size: 20px;
}

.modal-title {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
}

.count-badge {
  background: rgba(245, 158, 11, 0.15);
  color: #d97706;
  font-weight: 700;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 12px;
}

.modal-close-btn {
  font-size: 24px;
  line-height: 1;
  background: none;
  border: none;
  color: var(--vp-c-text-2, #64748b);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
}

.modal-close-btn:hover {
  background: rgba(150, 150, 150, 0.1);
  color: var(--vp-c-text-1, #0f172a);
}

.empty-state {
  text-align: center;
  padding: 40px 16px;
  color: var(--vp-c-text-2, #64748b);
}

.empty-icon {
  font-size: 40px;
  margin-bottom: 12px;
}

.empty-state h3 {
  font-size: 18px;
  margin: 0 0 8px;
  color: var(--vp-c-text-1, #0f172a);
}

.empty-state p {
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
}

.bookmarks-list {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 4px;
}

.bookmark-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  background: var(--vp-c-bg-mute, #f8fafc);
  border: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.06));
  border-radius: 10px;
  text-decoration: none;
  color: inherit;
  transition: all 0.15s ease;
}

.bookmark-row:hover {
  background: var(--vp-c-bg-soft, #f1f5f9);
  border-color: #f59e0b;
  transform: translateX(2px);
}

.row-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.row-title {
  font-weight: 600;
  font-size: 14px;
  color: var(--vp-c-text-1, #0f172a);
}

.row-date {
  font-size: 12px;
  color: var(--vp-c-text-2, #64748b);
}

.delete-btn {
  background: none;
  border: none;
  font-size: 20px;
  line-height: 1;
  color: var(--vp-c-text-2, #94a3b8);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.2s;
}

.delete-btn:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}
</style>

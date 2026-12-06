<script setup>
import { ref } from 'vue'
import { currentUser, authLoading } from '../firebase.js'
import UserModal from './UserModal.vue'

const emit = defineEmits(['open-bookmarks'])
const showModal = ref(false)

function openModal() {
  showModal.value = true
}

function closeModal() {
  showModal.value = false
}
</script>

<template>
  <div class="user-auth-wrapper">
    <button 
      type="button"
      class="auth-trigger-btn" 
      @click="openModal" 
      :title="currentUser ? (currentUser.displayName || 'Account & Preferences') : 'Sign in, bookmarks & preferences'"
      :aria-label="currentUser ? 'Account and Preferences' : 'Sign in, bookmarks and preferences'"
    >
      <div v-if="authLoading" class="avatar-skeleton"></div>
      <div v-else-if="currentUser" class="user-avatar-badge">
        <img 
          v-if="currentUser.photoURL" 
          :src="currentUser.photoURL" 
          :alt="currentUser.displayName || 'User'" 
          class="user-avatar-img"
        />
        <div v-else class="user-avatar-fallback">
          {{ (currentUser.displayName || currentUser.email || 'U')[0].toUpperCase() }}
        </div>
        <span class="online-indicator"></span>
      </div>
      <div v-else class="signin-pill">
        <svg class="account-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
        <span class="signin-label">Sign in</span>
      </div>
    </button>

    <UserModal :is-open="showModal" @close="closeModal" @open-bookmarks="emit('open-bookmarks')" />
  </div>
</template>

<style scoped>
.user-auth-wrapper {
  display: inline-flex;
  align-items: center;
  margin-right: 8px;
}

.auth-trigger-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  transition: transform 0.15s ease, opacity 0.2s ease;
}

.auth-trigger-btn:hover {
  transform: scale(1.05);
}

.signin-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1, #1e293b);
  transition: background-color 0.2s;
}

.signin-pill:hover {
  background: rgba(16, 185, 129, 0.2);
}

.user-avatar-badge {
  position: relative;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: visible;
}

.user-avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #10b981;
}

.user-avatar-fallback {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
}

.online-indicator {
  position: absolute;
  bottom: -1px;
  right: -1px;
  width: 9px;
  height: 9px;
  background: #10b981;
  border: 2px solid white;
  border-radius: 50%;
}

.avatar-skeleton {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(150, 150, 150, 0.2);
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 0.9; }
}

@media (max-width: 640px) {
  .signin-label {
    display: none;
  }
  .signin-pill {
    padding: 6px;
  }
}
</style>

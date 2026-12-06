<script setup>
import { ref } from 'vue'
import { currentUser, authLoading } from '../firebase.js'
import UserModal from './UserModal.vue'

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
      class="auth-trigger-btn" 
      @click="openModal" 
      :title="currentUser ? currentUser.displayName || 'Profile' : 'Sign In'"
      aria-label="Account and Settings"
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
        <svg class="google-icon" viewBox="0 0 24 24" width="16" height="16">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
        </svg>
        <span class="signin-label">Login</span>
      </div>
    </button>

    <UserModal :is-open="showModal" @close="closeModal" />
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

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useData } from 'vitepress'
import { currentUser, authLoading, logoutUser } from '../firebase.js'
import { bookmarks } from '../bookmarks.js'
import UserModal from './UserModal.vue'
import PwaInstallButton from './PwaInstallButton.vue'

const emit = defineEmits(['open-bookmarks'])
const { isDark } = useData()

const wrapperRef = ref(null)
const showMenu = ref(false)
const showAuthModal = ref(false)

function toggleMenu() {
  showMenu.value = !showMenu.value
}

function closeMenu() {
  showMenu.value = false
}

function openAuthModal() {
  showMenu.value = false
  showAuthModal.value = true
}

function closeAuthModal() {
  showAuthModal.value = false
}

function handleOpenBookmarks() {
  showMenu.value = false
  emit('open-bookmarks')
}

function toggleTheme() {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

async function handleSignOut() {
  showMenu.value = false
  await logoutUser()
}

function handleOutsideClick(e) {
  if (showMenu.value && wrapperRef.value && !wrapperRef.value.contains(e.target)) {
    showMenu.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && showMenu.value) {
    showMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="wrapperRef" class="user-auth-wrapper">
    <button
      type="button"
      class="auth-trigger-btn"
      @click.stop="toggleMenu"
      :aria-expanded="showMenu"
      aria-haspopup="menu"
      :title="currentUser ? (currentUser.displayName || 'Account menu') : 'Sign in, bookmarks & preferences'"
      :aria-label="currentUser ? 'Account menu' : 'Sign in, bookmarks and preferences'"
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

    <!-- Anchored Profile & Preferences Dropdown -->
    <div v-if="showMenu" class="profile-dropdown" role="menu">
      <template v-if="currentUser">
        <div class="dropdown-identity">
          <div class="identity-name">{{ currentUser.displayName || 'BUMPONOMICS Reader' }}</div>
          <div class="identity-email">{{ currentUser.email }}</div>
        </div>
        <div class="dropdown-divider"></div>
      </template>

      <template v-else>
        <button type="button" class="dropdown-item dropdown-item-primary" role="menuitem" @click="openAuthModal">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
            <polyline points="10 17 15 12 10 7"/>
            <line x1="15" y1="12" x2="3" y2="12"/>
          </svg>
          <span>Sign in</span>
        </button>
        <div class="dropdown-divider"></div>
      </template>

      <button type="button" class="dropdown-item" role="menuitem" @click="handleOpenBookmarks">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
        <span class="item-label">Saved Bookmarks</span>
        <span v-if="bookmarks.length" class="item-badge">{{ bookmarks.length }}</span>
      </button>

      <button type="button" class="dropdown-item" role="menuitem" @click="toggleTheme">
        <svg v-if="isDark" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
        <span class="item-label">Appearance</span>
        <span class="item-value">{{ isDark ? 'Dark' : 'Light' }}</span>
      </button>

      <PwaInstallButton @installed="closeMenu" />

      <template v-if="currentUser">
        <div class="dropdown-divider"></div>
        <button type="button" class="dropdown-item dropdown-item-danger" role="menuitem" @click="handleSignOut">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span>Sign out</span>
        </button>
      </template>
    </div>

    <UserModal :is-open="showAuthModal" @close="closeAuthModal" />
  </div>
</template>

<style scoped>
.user-auth-wrapper {
  position: relative;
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

/* Anchored Profile Dropdown */
.profile-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 248px;
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.12));
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14);
  padding: 6px;
  z-index: 200;
  animation: dropdownIn 0.14s ease-out;
}

@keyframes dropdownIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-identity {
  padding: 8px 10px 6px;
}

.identity-name {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.identity-email {
  font-size: 12px;
  color: var(--vp-c-text-2);
  line-height: 1.3;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dropdown-divider {
  height: 1px;
  background: var(--vp-c-divider);
  margin: 5px 4px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 13.5px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}

.dropdown-item:hover {
  background: var(--vp-c-bg-soft);
}

.dropdown-item svg {
  flex-shrink: 0;
  color: var(--vp-c-text-2);
}

.dropdown-item-primary {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.dropdown-item-primary svg {
  color: var(--vp-c-brand-1);
}

.dropdown-item-danger {
  color: #dc2626;
}

.dropdown-item-danger svg {
  color: #dc2626;
}

.dropdown-item-danger:hover {
  background: rgba(239, 68, 68, 0.08);
}

.item-label {
  flex: 1;
}

.item-value {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.item-badge {
  background: #f59e0b;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 10px;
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

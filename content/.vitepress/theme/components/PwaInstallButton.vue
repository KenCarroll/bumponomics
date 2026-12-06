<script setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits(['installed'])

const deferredPrompt = ref(null)
const canInstall = ref(false)
const isInstalled = ref(false)

onMounted(() => {
  if (typeof window === 'undefined') return

  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
    isInstalled.value = true
    return
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt.value = e
    canInstall.value = true
  })

  window.addEventListener('appinstalled', () => {
    deferredPrompt.value = null
    canInstall.value = false
    isInstalled.value = true
    emit('installed')
  })
})

async function installPwa() {
  if (!deferredPrompt.value) return
  deferredPrompt.value.prompt()
  const { outcome } = await deferredPrompt.value.userChoice
  if (outcome === 'accepted') {
    canInstall.value = false
    emit('installed')
  }
  deferredPrompt.value = null
}
</script>

<template>
  <button v-if="canInstall" type="button" class="install-menu-item" role="menuitem" @click="installPwa">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
    <span>Install Offline App</span>
  </button>
</template>

<style scoped>
.install-menu-item {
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

.install-menu-item svg {
  flex-shrink: 0;
  color: var(--vp-c-text-2);
}

.install-menu-item:hover {
  background: var(--vp-c-bg-soft);
}
</style>

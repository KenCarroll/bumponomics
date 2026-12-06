<script setup>
import { ref, onMounted } from 'vue'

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
  })
})

async function installPwa() {
  if (!deferredPrompt.value) return
  deferredPrompt.value.prompt()
  const { outcome } = await deferredPrompt.value.userChoice
  if (outcome === 'accepted') {
    canInstall.value = false
  }
  deferredPrompt.value = null
}
</script>

<template>
  <div v-if="canInstall" class="pwa-install-container">
    <button type="button" class="install-pwa-btn" @click="installPwa">
      <span class="install-label">Install Offline App</span>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
    </button>
  </div>
</template>

<style scoped>
.pwa-install-container {
  width: 100%;
}

.install-pwa-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 10px 12px;
  background: var(--vp-c-bg-mute, #f8fafc);
  color: var(--vp-c-text-1, #0f172a);
  border: 1px solid var(--vp-c-divider, #e2e8f0);
  border-radius: 8px;
  font-weight: 600;
  font-size: 13.5px;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s, color 0.2s;
}

.install-pwa-btn:hover {
  border-color: var(--vp-c-brand-1, #10b981);
  background: var(--vp-c-bg-soft, #f1f5f9);
  color: var(--vp-c-brand-1, #059669);
}

.install-pwa-btn:active {
  transform: scale(0.99);
}
</style>

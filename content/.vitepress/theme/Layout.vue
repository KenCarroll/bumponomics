<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ReloadPrompt from './components/ReloadPrompt.vue'
import UserAuthButton from './components/UserAuthButton.vue'
import BookmarkButton from './components/BookmarkButton.vue'
import BookmarksModal from './components/BookmarksModal.vue'
import ChapterInteractions from './components/ChapterInteractions.vue'
import PwaInstallButton from './components/PwaInstallButton.vue'
import { currentUser, initFirebase } from './firebase.js'
import { initBookmarks, syncBookmarksWithUser, bookmarks } from './bookmarks.js'

const { Layout } = DefaultTheme
const { theme, isDark } = useData()
const route = useRoute()
const isDrawerOpen = ref(false)
const isBookmarksModalOpen = ref(false)
const isHome = computed(() => route.path === '/' || route.path === '/index.html')

function toggleDrawer() {
  isDrawerOpen.value = !isDrawerOpen.value
}

function openDrawer() {
  isDrawerOpen.value = true
}

function openBookmarks() {
  isBookmarksModalOpen.value = true
}

function closeBookmarks() {
  isBookmarksModalOpen.value = false
}

function handleGlobalClick(e) {
  const trigger = e.target.closest('[data-open-drawer], a[href="#toc"], a[href="#drawer"]')
  if (trigger) {
    e.preventDefault()
    openDrawer()
  }
}

onMounted(() => {
  initFirebase()
  initBookmarks()
  watch(currentUser, (u) => {
    syncBookmarksWithUser(u)
  }, { immediate: true })

  window.addEventListener('open-drawer', openDrawer)
  window.addEventListener('click', handleGlobalClick)
})

onUnmounted(() => {
  window.removeEventListener('open-drawer', openDrawer)
  window.removeEventListener('click', handleGlobalClick)
})

function isActive(link) {
  if (!link) return false
  // Normalize VitePress paths for comparison
  const currentPath = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  const linkPath = link.replace(/\.html$/, '').replace(/\/$/, '')
  return currentPath === linkPath
}

function hasActiveChild(items) {
  if (!items) return false
  return items.some(i => isActive(i.link) || hasActiveChild(i.items))
}

function toggleTheme() {
  isDark.value = !isDark.value
  // Force adding/removing dark class to HTML
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}
</script>

<template>
  <Layout>
    <template #nav-bar-title-before>
      <button type="button" class="custom-hamburger" @click.stop.prevent="toggleDrawer" aria-label="Open book menu" title="Chapters & Menu">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
        </svg>
      </button>
    </template>
    <template #nav-bar-content-after>
      <BookmarkButton v-if="!isHome" />
      <UserAuthButton @open-bookmarks="openBookmarks" />
    </template>
    <template #doc-after>
      <ChapterInteractions />
    </template>
    <template #layout-bottom>
      <ReloadPrompt />
      <BookmarksModal :is-open="isBookmarksModalOpen" @close="closeBookmarks" />
    </template>
  </Layout>

  <Teleport to="body">
    <div class="left-drawer-overlay" :class="{ open: isDrawerOpen }" @click="toggleDrawer"></div>
    
    <div class="left-drawer" :class="{ open: isDrawerOpen }" role="dialog" aria-label="Book navigation">
      <div class="drawer-header">
        <a href="/" class="drawer-brand" @click="toggleDrawer">BUMPONOMICS®</a>
        <button class="close-btn" @click="toggleDrawer" aria-label="Close menu">&times;</button>
      </div>
      
      <div class="drawer-content">
        <div class="drawer-section-label">Navigation</div>
        <div class="drawer-top-actions">
          <a href="/" @click="toggleDrawer" class="drawer-standalone-link" :class="{ 'is-active': isHome }">Home</a>
          <a href="/contents" @click="toggleDrawer" class="drawer-standalone-link" :class="{ 'is-active': isActive('/contents') }">Table of Contents</a>
          <a href="/connect" @click="toggleDrawer" class="drawer-standalone-link" :class="{ 'is-active': isActive('/connect') }">Contact &amp; Ecosystem</a>
          <button class="drawer-bookmark-btn" @click="() => { toggleDrawer(); openBookmarks(); }">
            <span>Saved Bookmarks</span>
            <span v-if="bookmarks.length" class="drawer-badge">{{ bookmarks.length }}</span>
          </button>
        </div>

        <div class="drawer-section-label">The Book</div>
        
        <!-- Render Sidebar Contents (expanded by default for instant scannability) -->
        <template v-for="(group, idx) in theme.sidebar" :key="idx">
          <details v-if="group.items && group.items.length" class="drawer-group" :open="true">
            <summary class="drawer-main-summary" :class="{ 'has-active-child': hasActiveChild(group.items) }">
              <span class="group-title">{{ group.text }}</span>
            </summary>
            <ul class="drawer-main-ul">
              <li v-if="group.link">
                <a :href="group.link" :class="{ 'is-active': isActive(group.link) }" @click="toggleDrawer" class="drawer-overview-link">Overview</a>
              </li>
              <li v-for="item in group.items" :key="item.text || item.link">
                <template v-if="item.items && item.items.length">
                   <details class="nested-details" :open="hasActiveChild(item.items) || isActive(item.link)">
                     <summary class="nested-summary" :class="{ 'has-active-child': hasActiveChild(item.items) }">
                        <span class="nested-title">{{ item.text }}</span>
                     </summary>
                     <ul class="nested-ul">
                       <li v-if="item.link">
                         <a :href="item.link" :class="{ 'is-active': isActive(item.link) }" @click="toggleDrawer" class="drawer-overview-link">Overview</a>
                       </li>
                       <li v-for="subitem in item.items" :key="subitem.link">
                         <a :href="subitem.link" :class="{ 'is-active': isActive(subitem.link) }" @click="toggleDrawer">{{ subitem.text }}</a>
                       </li>
                     </ul>
                   </details>
                </template>
                <a v-else :href="item.link" :class="{ 'is-active': isActive(item.link) }" @click="toggleDrawer">{{ item.text }}</a>
              </li>
            </ul>
          </details>
          <div v-else class="drawer-group">
            <a :href="group.link" class="drawer-standalone-link" :class="{ 'is-active': isActive(group.link) }" @click="toggleDrawer">
              {{ group.text }}
            </a>
          </div>
        </template>
      </div>
      
      <!-- Bottom Appearance Switcher & PWA Install -->
      <div class="drawer-footer">
        <button class="theme-toggle" @click="toggleTheme">
          <span v-if="isDark">Light Mode</span>
          <span v-else>Dark Mode</span>
        </button>
        <PwaInstallButton />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* Hidden default hamburger, we bring our own! */
:global(.VPNavBarHamburger) {
  display: none !important;
}

/* Hide native desktop menu / appearance to enforce the drawer logic */
:global(.VPNavBarMenu),
:global(.VPNavBarAppearance),
:global(.VPNavBarExtra) {
  display: none !important;
}

/* Push search box to the far right next to hamburger */
:global(.VPNavBarSearch) {
  position: static !important;
  transform: none !important;
  margin-left: auto !important;
  flex-grow: 0 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: flex-end !important;
}

/* Ensure consistent icon-only search button format across all screen sizes */
:global(.DocSearch-Button) {
  display: flex !important;
  justify-content: center !important;
  align-items: center !important;
  margin: 0 !important;
  padding: 0 !important;
  width: 48px !important;
  height: 48px !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  border-radius: 8px !important;
  color: var(--vp-c-text-1) !important;
  cursor: pointer !important;
  transition: color 0.2s, background-color 0.2s !important;
}

:global(.DocSearch-Button:hover) {
  background: transparent !important;
  color: var(--vp-c-brand) !important;
}

:global(.DocSearch-Button .DocSearch-Button-Placeholder),
:global(.DocSearch-Button .DocSearch-Button-Keys) {
  display: none !important;
}

:global(.DocSearch-Button .DocSearch-Button-Container) {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 0 !important;
  margin: 0 !important;
}

:global(.DocSearch-Button .DocSearch-Search-Icon) {
  position: static !important;
  width: 22px !important;
  height: 22px !important;
  margin: 0 !important;
  color: inherit !important;
  fill: currentColor !important;
  transition: color 0.2s !important;
}

/* 
  Hide permanent left sidebar on desktop to avoid weird layout collisions 
  since we use a right drawer for everything.
*/
:global(.VPSidebar) {
  display: none !important;
}
:global(.VPContent) {
  padding-left: 0 !important;
}

.custom-hamburger {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: var(--vp-c-text-1);
  margin-right: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s;
}
.custom-hamburger:hover {
  color: var(--vp-c-brand);
  background-color: var(--vp-c-bg-soft);
}

.left-drawer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.35);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.25s ease;
  z-index: 100;
  backdrop-filter: blur(2px);
}
.left-drawer-overlay.open {
  opacity: 1;
  visibility: visible;
}

.left-drawer {
  position: fixed;
  top: 0;
  left: 0;
  transform: translateX(-100%);
  visibility: hidden;
  width: min(330px, 88vw);
  height: 100vh;
  background: var(--vp-c-bg);
  box-shadow: none;
  transition: transform 0.28s cubic-bezier(0.25, 1, 0.5, 1), visibility 0.28s ease;
  z-index: 101;
  display: flex;
  flex-direction: column;
}
.left-drawer.open {
  transform: translateX(0);
  visibility: visible;
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.12);
}

.drawer-header {
  height: var(--vp-nav-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.drawer-brand {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.drawer-section-label {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--vp-c-text-3);
  margin: 4px 0 10px;
}

.close-btn {
  font-size: 28px;
  color: var(--vp-c-text-1);
  cursor: pointer;
}
.close-btn:hover {
  color: var(--vp-c-brand);
}

.drawer-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}

.drawer-group {
  margin-bottom: 24px;
}

.drawer-top-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.drawer-bookmark-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg-mute, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.1));
  font-weight: 700;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: all 0.2s;
}

.drawer-bookmark-btn:hover {
  border-color: #f59e0b;
  background: rgba(245, 158, 11, 0.08);
}

.drawer-badge {
  background: #f59e0b;
  color: white;
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 10px;
}

.drawer-standalone-link {
  font-weight: 600;
  color: var(--vp-c-text-1) !important;
  font-size: 14.5px;
  display: block;
  text-decoration: none !important;
  padding: 4px 0;
  transition: color 0.2s;
}
.drawer-standalone-link:hover {
  color: var(--vp-c-brand) !important;
}
.drawer-standalone-link.is-active {
  color: var(--vp-c-brand) !important;
  font-weight: 700 !important;
  background-color: var(--vp-c-brand-soft);
  padding: 6px 12px 6px 8px !important;
  margin-left: -8px;
  border-left: 3px solid var(--vp-c-brand);
  border-radius: 0 6px 6px 0;
}

.drawer-main-summary {
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 6px;
  font-size: 14.5px;
  line-height: 1.35;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  list-style: none;
  transition: color 0.2s;
}
.drawer-main-summary::-webkit-details-marker {
  display: none;
}
.drawer-main-summary:hover {
  color: var(--vp-c-brand);
}
.drawer-main-summary::before {
  content: "▶";
  font-size: 10px;
  transition: transform 0.2s;
  color: var(--vp-c-text-3);
}
details[open] > .drawer-main-summary::before {
  transform: rotate(90deg);
}
.drawer-main-ul {
  padding-left: 12px;
  border-left: 2px solid var(--vp-c-divider);
  padding-top: 8px;
  margin-bottom: 16px;
}
.drawer-content ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.drawer-content li {
  margin-bottom: 8px;
}
.drawer-content a {
  color: var(--vp-c-text-2);
  text-decoration: none;
  font-size: 15px;
  transition: color 0.2s;
  display: block;
  padding: 4px 0;
}
.drawer-content a:hover {
  color: var(--vp-c-brand);
}

.nested-summary {
  color: var(--vp-c-text-2);
  font-size: 15px;
  cursor: pointer;
  padding: 4px 0;
  transition: color 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
  list-style: none;
}
.nested-summary::-webkit-details-marker {
  display: none;
}
.nested-summary:hover {
  color: var(--vp-c-brand);
}
.nested-summary::before {
  content: "▶";
  font-size: 10px;
  transition: transform 0.2s;
  color: var(--vp-c-text-3);
}
details[open] .nested-summary::before {
  transform: rotate(90deg);
}
.nested-ul {
  padding-left: 16px !important;
  margin-top: 4px !important;
  border-left: 2px solid var(--vp-c-divider);
}

.drawer-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--vp-c-divider);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.theme-toggle {
  width: 100%;
  padding: 12px;
  background: var(--vp-c-bg-mute);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}
.theme-toggle:hover {
  background: var(--vp-c-bg-alt);
  border-color: var(--vp-c-brand);
}

/* ====================================
   ROUTER ACTIVE HIGHLIGHTING (DRAWER)
   ==================================== */
   
/* Active file link highlight */
.drawer-content a.is-active {
  color: var(--vp-c-brand) !important;
  font-weight: 800 !important;
  background-color: var(--vp-c-brand-soft);
  padding: 6px 12px !important;
  margin-left: -16px;
  border-left: 4px solid var(--vp-c-brand);
  border-radius: 0 6px 6px 0;
}

/* Make parent folders light up slightly to indicate active location */
.drawer-main-summary.has-active-child,
.nested-summary.has-active-child {
  color: var(--vp-c-text-1) !important;
  font-weight: 800 !important;
}
.drawer-main-summary.has-active-child::before,
.nested-summary.has-active-child::before {
  color: var(--vp-c-brand) !important;
}

/* Treat active folders exactly like active files */
.drawer-main-summary.is-active,
.nested-summary.is-active {
  color: var(--vp-c-brand) !important;
  font-weight: 800 !important;
  background-color: var(--vp-c-brand-soft);
  padding: 6px 12px 6px 4px !important;
  margin-left: -4px;
  border-left: 4px solid var(--vp-c-brand);
  border-radius: 0 6px 6px 0;
}

/* Remove default link styling from the router-aware headers so they fit inside flexbox */
.group-link-header {
  color: inherit !important;
  text-decoration: none !important;
  display: block;
  flex: 1;
}
</style>

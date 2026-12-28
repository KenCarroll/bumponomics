<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ReloadPrompt from './components/ReloadPrompt.vue'
import UserAuthButton from './components/UserAuthButton.vue'
import RightReaderDrawer from './components/RightReaderDrawer.vue'
import ReaderDock from './components/ReaderDock.vue'
import HomeShareButton from './components/HomeShareButton.vue'
import RefHoverCard from './components/RefHoverCard.vue'
import { currentUser, initFirebase } from './firebase.js'
import { initBookmarks, syncBookmarksWithUser } from './bookmarks.js'

const { Layout } = DefaultTheme
const { theme, isDark } = useData()
const route = useRoute()
const isDrawerOpen = ref(false)
const isRightDrawerOpen = ref(false)
const rightDrawerTab = ref('discussions')
const isHome = computed(() => route.path === '/' || route.path === '/index.html')
const showReaderDock = computed(() => {
  const p = route.path.replace(/\.html$/, '').replace(/\/$/, '') || '/'
  return !['/', '/contents', '/about', '/connect', '/changelog'].includes(p)
})

function toggleDrawer() {
  isDrawerOpen.value = !isDrawerOpen.value
}

function openSignInFromDrawer() {
  isDrawerOpen.value = false
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-auth-modal'))
  }
}

function toggleDrawerTheme() {
  isDark.value = !isDark.value
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', isDark.value)
  }
}

function openDrawer() {
  isDrawerOpen.value = true
}

function openRightDrawer(tab = 'discussions') {
  rightDrawerTab.value = tab
  isRightDrawerOpen.value = true
}

function closeRightDrawer() {
  isRightDrawerOpen.value = false
}

function handleGlobalClick(e) {
  const trigger = e.target.closest('[data-open-drawer], a[href="#toc"], a[href="#drawer"]')
  if (trigger) {
    e.preventDefault()
    openDrawer()
  }
}

function handleGlobalKeydown(e) {
  if (e.key === 'Escape') {
    if (isDrawerOpen.value) isDrawerOpen.value = false
    if (isRightDrawerOpen.value) isRightDrawerOpen.value = false
  }
}

function annotateResponsiveTables() {
  if (typeof document === 'undefined') return
  document.querySelectorAll('.vp-doc table').forEach((table) => {
    const headers = Array.from(table.querySelectorAll('thead th')).map((th) =>
      (th.textContent || '').replace(/\s+/g, ' ').trim()
    )
    if (!headers.length) return
    table.querySelectorAll('tbody tr').forEach((tr) => {
      Array.from(tr.children).forEach((cell, idx) => {
        if (cell.tagName === 'TD' && headers[idx]) {
          cell.setAttribute('data-label', headers[idx])
        }
      })
    })
  })
}

onMounted(() => {
  initFirebase()
  initBookmarks()
  watch(currentUser, (u) => {
    syncBookmarksWithUser(u)
  }, { immediate: true })

  annotateResponsiveTables()
  watch(
    () => route.path,
    async () => {
      await nextTick()
      annotateResponsiveTables()
    }
  )

  window.addEventListener('open-drawer', openDrawer)
  window.addEventListener('click', handleGlobalClick)
  window.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  window.removeEventListener('open-drawer', openDrawer)
  window.removeEventListener('click', handleGlobalClick)
  window.removeEventListener('keydown', handleGlobalKeydown)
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
    <template #nav-bar-title-after>
      <span class="navbar-brand-stack">
        <span class="navbar-brand-main" translate="no">BUMPONOMICS®</span>
        <span class="navbar-brand-sub">An Economy That Works for Life.</span>
      </span>
    </template>
    <template #nav-bar-content-after>
      <UserAuthButton @open-bookmarks="openRightDrawer('bookmarks')" />
    </template>
    <template #home-hero-after>
      <div class="home-top-bumpscape-band">
        <figure class="home-top-bumpscape">
          <img
            src="/images/homepage-bumpscape.jpg"
            alt="Editorial pen-and-ink and royal-blue watercolour illustration showing personal and business hills (Education, Health, Family, Employment, Business) above a broad Solutionism base, scaling into Macro mountain peaks (Clean Water, Polarisation, Demographics, Energy Security, Wars, Climate Change, AI, Food Security, Inequality) beneath a colossal Human Relationship with Nature massif opening into The Horizon of Possibility, with people walking along a royal-blue dashed pathway towards a sunlit green valley."
            width="1344"
            height="756"
            loading="eager"
            fetchpriority="high"
          />
          <figcaption>
            In a landscape of constant surprise, how can we think and act better?
          </figcaption>
        </figure>
      </div>
      <div class="home-cover-action-band">
        <div class="home-cover-action-inner">
          <p class="home-cover-tagline">
            A practical guide to evolving your own progress engine — for yourself, your business, or your nation.
            <strong class="hero-punch">When you hit bumps, think <span translate="no" class="notranslate">BUMPONOMICS</span>.</strong>
          </p>
          <div class="home-cover-cta-row">
            <a href="/introduction" class="home-cover-cta-btn">Read the Book →</a>
          </div>
          <div v-if="theme.bookMeta" class="hero-edition-bar">
            <span>{{ theme.bookMeta.edition }}</span>
            <span class="hero-edition-dot" aria-hidden="true">·</span>
            <span>Updated {{ theme.bookMeta.updated }}</span>
            <a
              href="/changelog"
              class="hero-edition-info"
              title="View version history and change log"
              aria-label="View version history and change log"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </a>
            <HomeShareButton />
          </div>
        </div>
      </div>
    </template>
    <template #layout-bottom>
      <ReloadPrompt />
      <ReaderDock
        v-if="showReaderDock"
        @open-discussions="openRightDrawer('discussions')"
        @open-chapters="openDrawer"
      />
      <RightReaderDrawer
        :is-open="isRightDrawerOpen"
        :initial-tab="rightDrawerTab"
        @close="closeRightDrawer"
      />
      <RefHoverCard />
    </template>
  </Layout>

  <Teleport to="body">
    <div class="left-drawer-overlay" :class="{ open: isDrawerOpen }" @click="toggleDrawer"></div>
    
    <div class="left-drawer" :class="{ open: isDrawerOpen }" role="dialog" aria-label="Book navigation">
      <div class="drawer-header">
        <a href="/" class="drawer-brand" @click="toggleDrawer">
          <img src="/bumps-logo.svg" alt="" class="drawer-brand-logo" width="28" height="28" />
          <span class="drawer-brand-stack">
            <span class="drawer-brand-main" translate="no">BUMPONOMICS®</span>
            <span class="drawer-brand-sub">An Economy That Works for Life.</span>
          </span>
        </a>
        <button type="button" class="close-btn" @click="toggleDrawer" aria-label="Close menu">&times;</button>
      </div>
      
      <div class="drawer-content">
        <div class="drawer-section-label">Contents</div>
        <div class="drawer-top-actions">
          <a href="/" @click="toggleDrawer" class="drawer-standalone-link" :class="{ 'is-active': isHome }">Home</a>
          <a href="/contents" @click="toggleDrawer" class="drawer-standalone-link" :class="{ 'is-active': isActive('/contents') }">Table of Contents</a>
        </div>

        <div class="drawer-section-label">The Book</div>

        <div class="drawer-group">
          <a href="/introduction" class="drawer-standalone-link" :class="{ 'is-active': isActive('/introduction') }" @click="toggleDrawer">
            Introduction
          </a>
        </div>
        
        <!-- Render Sidebar Contents (collapsed by default; active Part auto-expands) -->
        <template v-for="(group, idx) in theme.sidebar" :key="idx">
          <details v-if="group.items && group.items.length" class="drawer-group" :open="hasActiveChild(group.items) || isActive(group.link)">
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
                       <li v-for="subitem in item.items" :key="subitem.text || subitem.link">
                         <template v-if="subitem.items && subitem.items.length">
                           <details class="nested-details" :open="hasActiveChild(subitem.items) || isActive(subitem.link)">
                             <summary class="nested-summary" :class="{ 'has-active-child': hasActiveChild(subitem.items) }">
                               <span class="nested-title">{{ subitem.text }}</span>
                             </summary>
                             <ul class="nested-ul">
                               <li v-if="subitem.link">
                                 <a :href="subitem.link" :class="{ 'is-active': isActive(subitem.link) }" @click="toggleDrawer" class="drawer-overview-link">Overview</a>
                               </li>
                               <li v-for="leaf in subitem.items" :key="leaf.link">
                                 <a :href="leaf.link" :class="{ 'is-active': isActive(leaf.link) }" @click="toggleDrawer">{{ leaf.text }}</a>
                               </li>
                             </ul>
                           </details>
                         </template>
                         <a v-else :href="subitem.link" :class="{ 'is-active': isActive(subitem.link) }" @click="toggleDrawer">{{ subitem.text }}</a>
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

        <div class="drawer-section-label">Reference &amp; Guides</div>

        <details
          class="drawer-group"
          :open="['/glossary', '/illustrations', '/playbook', '/key-takeaways', '/principles', '/scenarios', '/foundations'].some(p => isActive(p))"
        >
          <summary
            class="drawer-main-summary"
            :class="{ 'has-active-child': ['/glossary', '/illustrations', '/playbook', '/key-takeaways', '/principles', '/scenarios', '/foundations'].some(p => isActive(p)) }"
          >
            <span class="group-title">Quick Reference</span>
          </summary>
          <ul class="drawer-main-ul">
            <li><a href="/glossary" :class="{ 'is-active': isActive('/glossary') }" @click="toggleDrawer">Glossary of Terms</a></li>
            <li><a href="/illustrations" :class="{ 'is-active': isActive('/illustrations') }" @click="toggleDrawer">Illustrations</a></li>
            <li><a href="/playbook" :class="{ 'is-active': isActive('/playbook') }" @click="toggleDrawer">Playbook (1 Page)</a></li>
            <li><a href="/key-takeaways" :class="{ 'is-active': isActive('/key-takeaways') }" @click="toggleDrawer">Key Points</a></li>
            <li><a href="/principles" :class="{ 'is-active': isActive('/principles') }" @click="toggleDrawer">Principles &amp; Constraints</a></li>
            <li><a href="/scenarios" :class="{ 'is-active': isActive('/scenarios') }" @click="toggleDrawer">Illustrative Scenarios</a></li>
            <li><a href="/foundations" :class="{ 'is-active': isActive('/foundations') }" @click="toggleDrawer">Intellectual Foundations</a></li>
          </ul>
        </details>

        <details
          class="drawer-group"
          :open="['/for-individuals', '/for-business-leaders', '/for-policymakers'].some(p => isActive(p))"
        >
          <summary
            class="drawer-main-summary"
            :class="{ 'has-active-child': ['/for-individuals', '/for-business-leaders', '/for-policymakers'].some(p => isActive(p)) }"
          >
            <span class="group-title">Reader Guides</span>
          </summary>
          <ul class="drawer-main-ul">
            <li><a href="/for-individuals" :class="{ 'is-active': isActive('/for-individuals') }" @click="toggleDrawer">For Individuals (Micro)</a></li>
            <li><a href="/for-business-leaders" :class="{ 'is-active': isActive('/for-business-leaders') }" @click="toggleDrawer">For Business Leaders (Meso)</a></li>
            <li><a href="/for-policymakers" :class="{ 'is-active': isActive('/for-policymakers') }" @click="toggleDrawer">For Policymakers (Macro)</a></li>
          </ul>
        </details>
      </div>
      
      <!-- Quiet Navigation Footer -->
      <div class="drawer-footer">
        <div class="drawer-footer-links">
          <a href="/about" @click="toggleDrawer" class="drawer-footer-link" :class="{ 'is-active': isActive('/about') }">
            About
          </a>
          <a href="/changelog" @click="toggleDrawer" class="drawer-footer-link" :class="{ 'is-active': isActive('/changelog') }">
            Change Log
          </a>
          <a href="/connect" @click="toggleDrawer" class="drawer-footer-link" :class="{ 'is-active': isActive('/connect') }">
            Contact
          </a>
        </div>
        <div class="drawer-footer-utils">
          <button
            v-if="!currentUser"
            type="button"
            class="drawer-util-btn"
            @click="openSignInFromDrawer"
          >
            Sign in
          </button>
          <button
            type="button"
            class="drawer-util-btn"
            @click="toggleDrawerTheme"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            {{ isDark ? 'Light mode' : 'Dark mode' }}
          </button>
        </div>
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
:global(.VPDoc) {
  padding-bottom: calc(84px + env(safe-area-inset-bottom, 0px)) !important;
}
:global(.VPDocFooter .prev-next) {
  display: none !important;
}

.hero-edition-bar {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;
  font-size: 12.5px;
  font-weight: 500;
  color: #d8e7ff;
}

.hero-edition-dot {
  opacity: 0.7;
}

.hero-edition-info {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-left: 1px;
  border-radius: 50%;
  color: #e6f0ff;
  transition: color 0.15s, background-color 0.15s;
}

.hero-edition-info:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.16);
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

/* Replace default single-line navbar title text with two-line brand + subtitle stack */
:global(.VPNavBarTitle .title > span:not(.navbar-brand-stack)) {
  display: none !important;
}

.navbar-brand-stack {
  display: flex;
  flex-direction: column;
  justify-content: center;
  line-height: 1.15;
  text-align: left;
}

.navbar-brand-main {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--vp-c-text-1);
}

.navbar-brand-sub {
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  margin-top: 1px;
  white-space: nowrap;
}

@media (max-width: 480px) {
  .navbar-brand-sub {
    display: none;
  }
}

.reader-panel-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  margin-right: 6px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.reader-panel-btn:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

.reader-panel-btn::after {
  content: attr(data-tooltip);
  position: absolute;
  top: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%) translateY(-2px);
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s ease, transform 0.15s ease;
  z-index: 200;
}

.reader-panel-btn:hover::after,
.reader-panel-btn:focus-visible::after {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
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
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.drawer-brand-logo {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
}

.drawer-brand-stack {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.drawer-brand-main {
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: var(--vp-c-text-1);
}

.drawer-brand-sub {
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

.drawer-section-label {
  font-size: 12px;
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
  gap: 8px;
  margin-bottom: 24px;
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
  font-size: 12px;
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
  font-size: 12px;
  transition: transform 0.2s;
  color: var(--vp-c-text-3);
}
details[open] > .nested-summary::before {
  transform: rotate(90deg);
}
.nested-ul {
  padding-left: 16px !important;
  margin-top: 4px !important;
  border-left: 2px solid var(--vp-c-divider);
}

.drawer-footer {
  padding: 14px 24px;
  border-top: 1px solid var(--vp-c-divider);
  display: flex;
  align-items: center;
  gap: 20px;
}

.drawer-footer-link {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.2s;
}

.drawer-footer-link:hover,
.drawer-footer-link.is-active {
  color: var(--vp-c-brand);
}

.drawer-footer {
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}

.drawer-footer-links {
  display: flex;
  align-items: center;
  gap: 18px;
}

.drawer-footer-utils {
  display: flex;
  align-items: center;
  gap: 8px;
}

.drawer-util-btn {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s, background-color 0.15s;
}

.drawer-util-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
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

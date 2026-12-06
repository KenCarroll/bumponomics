<script setup>
import { ref } from 'vue'

const email = 'contact@bumpconductor.com'
const copied = ref(false)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    const input = document.createElement('input')
    input.value = email
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}
</script>

<template>
  <div class="contact-card">
    <div class="contact-main">
      <div class="contact-info">
        <span class="contact-label">Direct Email</span>
        <a :href="`mailto:${email}`" class="contact-email">{{ email }}</a>
      </div>
      <div class="contact-actions">
        <a :href="`mailto:${email}?subject=BUMPONOMICS%20Inquiry`" class="action-btn action-btn-primary">
          Send Email
        </a>
        <button type="button" class="action-btn action-btn-secondary" @click="copyEmail">
          {{ copied ? 'Copied' : 'Copy' }}
        </button>
      </div>
    </div>
    <p class="contact-topics">
      Manuscript critique &amp; research &middot; Speaking &amp; collaborations &middot; Licensing &amp; privacy
    </p>
  </div>
</template>

<style scoped>
.contact-card {
  margin: 1.5rem 0 2rem;
  padding: 1.25rem 1.5rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.contact-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.contact-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--vp-c-text-3);
}

.contact-email {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.contact-email:hover {
  text-decoration: underline;
}

.contact-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none !important;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.action-btn-primary {
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text) !important;
  border: 1px solid var(--vp-button-brand-border);
}

.action-btn-primary:hover {
  background: var(--vp-button-brand-hover-bg);
  color: var(--vp-button-brand-hover-text) !important;
}

.action-btn-secondary {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}

.action-btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.contact-topics {
  margin: 0.9rem 0 0;
  padding-top: 0.85rem;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}
</style>

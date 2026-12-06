<template>
  <div class="contact-shell">
    <div class="contact-email-bar">
      <div class="contact-email-meta">
        <span class="contact-eyebrow">Canonical Contact</span>
        <a href="mailto:contact@bumpconductor.com" class="contact-email-link">contact@bumpconductor.com</a>
      </div>
      <button type="button" class="copy-email-btn" @click="copyEmail">
        {{ copied ? 'Copied!' : 'Copy Email' }}
      </button>
    </div>

    <div class="contact-grid">
      <a
        v-for="channel in channels"
        :key="channel.title"
        :href="channel.href"
        class="contact-card"
      >
        <div class="contact-card-title">{{ channel.title }}</div>
        <p class="contact-card-desc">{{ channel.description }}</p>
        <span class="contact-card-action">Email this channel &rarr;</span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const copied = ref(false)

const channels = [
  {
    title: 'Support & Feedback',
    description: 'Manuscript feedback, Living Ontology Atlas questions, BUMPS® platform accounts, or bug reports.',
    href: 'mailto:contact@bumpconductor.com?subject=BUMPS%20Support'
  },
  {
    title: 'Enterprise & Partnerships',
    description: 'Speaking, research collaborations, multi-space federation, industry coalitions, and enterprise plans.',
    href: 'mailto:contact@bumpconductor.com?subject=BUMPS%20Enterprise%20%26%20Partnerships'
  },
  {
    title: 'Billing, Privacy & Legal',
    description: 'GDPR and data requests, trademark inquiries, CC BY-NC-ND 4.0 licensing, invoicing, and policy questions.',
    href: 'mailto:contact@bumpconductor.com?subject=BUMPS%20Billing%20%26%20Legal'
  }
]

async function copyEmail() {
  try {
    await navigator.clipboard.writeText('contact@bumpconductor.com')
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}
</script>

<style scoped>
.contact-shell {
  margin: 1.5rem 0 2rem;
}

.contact-email-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  margin-bottom: 1.25rem;
}

.contact-email-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.contact-eyebrow {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--vp-c-text-2);
}

.contact-email-link {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.copy-email-btn {
  padding: 0.5rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.copy-email-btn:hover {
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.contact-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.25rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: inherit !important;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.contact-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.contact-card-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 0.5rem;
}

.contact-card-desc {
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  margin: 0 0 1rem;
}

.contact-card-action {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>

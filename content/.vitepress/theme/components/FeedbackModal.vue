<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute, useData } from 'vitepress'
import { collection, addDoc } from 'firebase/firestore'
import { currentUser, getDb, initFirebase } from '../firebase.js'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])
const route = useRoute()
const { page } = useData()

const category = ref('content')
const message = ref('')
const email = ref('')
const submitting = ref(false)
const submitted = ref(false)
const errorMsg = ref('')

const categories = [
  { id: 'content', label: 'Content / Typo' },
  { id: 'critique', label: 'Economic Critique' },
  { id: 'bug', label: 'Bug / UI' },
  { id: 'general', label: 'General Feedback' }
]

const pageTitle = computed(() => page.value?.title || 'BUMPONOMICS®')
const pageUrl = computed(() => (typeof window !== 'undefined' ? window.location.href : route.path))

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      submitted.value = false
      errorMsg.value = ''
      if (currentUser.value?.email && !email.value) {
        email.value = currentUser.value.email
      }
    }
  }
)

async function handleSubmit() {
  errorMsg.value = ''
  const trimmed = message.value.trim()
  if (trimmed.length < 5) {
    errorMsg.value = 'Please enter at least a short note (5+ characters).'
    return
  }

  submitting.value = true
  try {
    initFirebase()
    const db = getDb()
    if (!db) throw new Error('Feedback service unavailable')

    await addDoc(collection(db, 'feedback'), {
      pagePath: route.path.slice(0, 300),
      pageTitle: pageTitle.value.slice(0, 300),
      pageUrl: pageUrl.value.slice(0, 500),
      category: category.value,
      message: trimmed.slice(0, 2000),
      email: email.value.trim().slice(0, 200),
      userId: currentUser.value ? currentUser.value.uid : null,
      createdAt: Date.now()
    })

    submitted.value = true
    message.value = ''
  } catch (err) {
    console.error('[FeedbackModal] submit error:', err)
    errorMsg.value = 'Could not send directly right now. You can email contact@bumpconductor.com below.'
  } finally {
    submitting.value = false
  }
}

function openMailFallback() {
  const subject = encodeURIComponent(`Feedback on "${pageTitle.value}" (BUMPONOMICS®)`)
  const body = encodeURIComponent(`Page: ${pageUrl.value}\nCategory: ${category.value}\n\n${message.value}`)
  window.location.href = `mailto:contact@bumpconductor.com?subject=${subject}&body=${body}`
}
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fb-overlay" @click.self="emit('close')">
      <div class="fb-modal" role="dialog" aria-modal="true" aria-label="Report page issue or send feedback">
        <div class="fb-header">
          <h3>Report Issue / Feedback</h3>
          <button type="button" class="fb-close" @click="emit('close')" aria-label="Close">&times;</button>
        </div>

        <div v-if="submitted" class="fb-success">
          <div class="fb-success-icon">✓</div>
          <h4>Thank you for your feedback</h4>
          <p>Your note on <strong>{{ pageTitle }}</strong> has been recorded for review.</p>
          <button type="button" class="fb-primary-btn" @click="emit('close')">Done</button>
        </div>

        <form v-else class="fb-form" @submit.prevent="handleSubmit">
          <div class="fb-context">
            <span class="fb-context-label">Page</span>
            <span class="fb-context-title">{{ pageTitle }}</span>
          </div>

          <div class="fb-field">
            <label class="fb-label">Category</label>
            <div class="fb-cats">
              <button
                v-for="cat in categories"
                :key="cat.id"
                type="button"
                class="fb-cat-pill"
                :class="{ active: category === cat.id }"
                @click="category = cat.id"
              >
                {{ cat.label }}
              </button>
            </div>
          </div>

          <div class="fb-field">
            <label class="fb-label" for="fb-msg">What should we look at?</label>
            <textarea
              id="fb-msg"
              v-model="message"
              rows="4"
              maxlength="2000"
              required
              placeholder="Describe the typo, critique, broken link, or UI issue on this page..."
              class="fb-textarea"
            ></textarea>
          </div>

          <div class="fb-field">
            <label class="fb-label" for="fb-email">Your email <span class="fb-opt">(optional, if you'd like a reply)</span></label>
            <input
              id="fb-email"
              v-model="email"
              type="email"
              maxlength="200"
              placeholder="name@example.com"
              class="fb-input"
            />
          </div>

          <p v-if="errorMsg" class="fb-error">{{ errorMsg }}</p>

          <div class="fb-actions">
            <button type="button" class="fb-link-btn" @click="openMailFallback">Email instead</button>
            <button type="submit" class="fb-primary-btn" :disabled="submitting">
              {{ submitting ? 'Sending...' : 'Submit Feedback' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.fb-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 250;
}

.fb-modal {
  width: min(480px, 100%);
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.22);
  overflow: hidden;
}

.fb-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.fb-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.fb-close {
  background: none;
  border: none;
  font-size: 26px;
  line-height: 1;
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.fb-form {
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.fb-context {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  font-size: 12.5px;
}

.fb-context-label {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--vp-c-text-3);
  font-size: 10.5px;
}

.fb-context-title {
  color: var(--vp-c-text-1);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fb-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fb-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.fb-opt {
  font-weight: 400;
  color: var(--vp-c-text-3);
}

.fb-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.fb-cat-pill {
  padding: 5px 11px;
  border-radius: 9999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.fb-cat-pill.active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.fb-textarea,
.fb-input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13.5px;
  font-family: inherit;
  box-sizing: border-box;
}

.fb-textarea:focus,
.fb-input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

.fb-error {
  margin: 0;
  font-size: 12.5px;
  color: #dc2626;
}

.fb-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
}

.fb-link-btn {
  background: none;
  border: none;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  cursor: pointer;
  padding: 4px 0;
}

.fb-link-btn:hover {
  color: var(--vp-c-brand-1);
}

.fb-primary-btn {
  padding: 9px 18px;
  border-radius: 9999px;
  border: none;
  background: var(--vp-c-brand-1, #3451b2);
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

.fb-primary-btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2, #3a5ccc);
}

.fb-primary-btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.fb-success {
  padding: 28px 24px;
  text-align: center;
}

.fb-success-icon {
  width: 44px;
  height: 44px;
  margin: 0 auto 12px;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 22px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fb-success h4 {
  margin: 0 0 6px;
  font-size: 16px;
  color: var(--vp-c-text-1);
}

.fb-success p {
  margin: 0 0 18px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}
</style>

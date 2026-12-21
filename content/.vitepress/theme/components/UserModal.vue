<script setup>
import { ref, watch } from 'vue'
import {
  currentUser,
  authError,
  loginWithGoogle,
  loginWithEmail,
  registerWithEmail,
  sendMagicLink,
  sendResetEmail
} from '../firebase.js'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

// Mode: 'signin' | 'register' | 'magiclink'
const authMode = ref('signin')
const email = ref('')
const password = ref('')
const displayName = ref('')
const isSubmitting = ref(false)
const successNotice = ref('')

// Auto-close sign-in modal as soon as user becomes authenticated
watch(currentUser, (user) => {
  if (user && props.isOpen) {
    emit('close')
  }
})

async function handleGoogleSignIn() {
  isSubmitting.value = true
  successNotice.value = ''
  try {
    await loginWithGoogle()
    emit('close')
  } catch (err) {
    console.error('Google sign-in failed:', err)
  } finally {
    isSubmitting.value = false
  }
}

async function handleEmailAuth() {
  successNotice.value = ''
  if (!email.value.trim()) return

  isSubmitting.value = true
  try {
    if (authMode.value === 'signin') {
      await loginWithEmail(email.value, password.value)
      emit('close')
    } else if (authMode.value === 'register') {
      await registerWithEmail(email.value, password.value, displayName.value)
      emit('close')
    } else if (authMode.value === 'magiclink') {
      await sendMagicLink(email.value)
      successNotice.value = `Magic link sent to ${email.value}. Click the link in your email to sign in.`
    }
  } catch (err) {
    console.error('Auth action failed:', err)
  } finally {
    isSubmitting.value = false
  }
}

async function handleForgotPassword() {
  if (!email.value.trim()) {
    authError.value = 'Please enter your email address to reset password.'
    return
  }
  isSubmitting.value = true
  successNotice.value = ''
  try {
    await sendResetEmail(email.value)
    successNotice.value = `Password reset email sent to ${email.value}.`
  } catch (err) {
    console.error('Password reset failed:', err)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen && !currentUser" class="modal-backdrop" @click.self="$emit('close')">
      <div class="user-modal-card" role="dialog" aria-label="Sign in to BUMPONOMICS">
        <button type="button" class="modal-close-btn" @click="$emit('close')" aria-label="Close modal">&times;</button>

        <div class="auth-box">
          <div class="modal-brand-badge">
            <span class="pwa-dot"></span> BUMPONOMICS® Reader Account
          </div>
          <h2 class="modal-title">Sign in to BUMPONOMICS®</h2>
          <p class="modal-desc">
            Sync bookmarks, save private study notes, and join chapter discussions across your devices.
          </p>

          <!-- 1. Google 1-Click Sign-In -->
          <button
            type="button"
            class="google-signin-btn"
            @click="handleGoogleSignIn"
            :disabled="isSubmitting"
          >
            <svg class="google-icon" viewBox="0 0 24 24" width="20" height="20">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div class="auth-divider">
            <span>or with email</span>
          </div>

          <!-- 2. Email Auth Options -->
          <div class="auth-mode-selector">
            <button
              type="button"
              class="mode-pill"
              :class="{ active: authMode === 'signin' }"
              @click="authMode = 'signin'; authError = null; successNotice = ''"
            >
              Sign In
            </button>
            <button
              type="button"
              class="mode-pill"
              :class="{ active: authMode === 'register' }"
              @click="authMode = 'register'; authError = null; successNotice = ''"
            >
              Create Account
            </button>
            <button
              type="button"
              class="mode-pill"
              :class="{ active: authMode === 'magiclink' }"
              @click="authMode = 'magiclink'; authError = null; successNotice = ''"
            >
              Magic Link
            </button>
          </div>

          <form class="email-form" @submit.prevent="handleEmailAuth">
            <div v-if="authMode === 'register'" class="form-group">
              <label for="displayName">Your Name</label>
              <input
                id="displayName"
                v-model="displayName"
                type="text"
                autocomplete="name"
                placeholder="e.g. Jane Doe"
                class="form-input"
                required
              />
            </div>

            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                id="email"
                v-model="email"
                type="email"
                autocomplete="email"
                placeholder="reader@example.com"
                class="form-input"
                required
              />
            </div>

            <div v-if="authMode !== 'magiclink'" class="form-group">
              <div class="password-label-row">
                <label for="password">Password</label>
                <button
                  v-if="authMode === 'signin'"
                  type="button"
                  class="forgot-link"
                  @click="handleForgotPassword"
                >
                  Forgot?
                </button>
              </div>
              <input
                id="password"
                v-model="password"
                type="password"
                :autocomplete="authMode === 'register' ? 'new-password' : 'current-password'"
                placeholder="••••••••"
                class="form-input"
                minlength="6"
                required
              />
            </div>

            <p v-if="authMode === 'magiclink'" class="magic-link-hint">
              No password required. We'll send a one-click sign-in link to your inbox.
            </p>

            <button
              type="submit"
              class="submit-email-btn"
              :disabled="isSubmitting"
            >
              <span v-if="isSubmitting">Processing...</span>
              <span v-else-if="authMode === 'signin'">Sign In with Email</span>
              <span v-else-if="authMode === 'register'">Create Reader Account</span>
              <span v-else-if="authMode === 'magiclink'">Send Magic Link</span>
            </button>
          </form>

          <p class="auth-legal-note">
            By continuing, you agree to Bumpconductor B.V.’s
            <a href="https://www.bumps.app/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>
            and
            <a href="https://www.bumps.app/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy (EU GDPR)</a>.
          </p>

          <p v-if="authError" class="auth-error-msg">{{ authError }}</p>
          <p v-if="successNotice" class="auth-success-msg">{{ successNotice }}</p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(4px);
  z-index: 999999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  animation: fadeIn 0.18s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.user-modal-card {
  position: relative;
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.12));
  border-radius: 16px;
  max-width: 420px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 28px 24px;
  box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.25);
  color: var(--vp-c-text-1, #1e293b);
  animation: scaleUp 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes scaleUp {
  from { transform: scale(0.94); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.modal-close-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  font-size: 24px;
  line-height: 1;
  background: none;
  border: none;
  color: var(--vp-c-text-2, #64748b);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
}

.modal-close-btn:hover {
  background: rgba(150, 150, 150, 0.1);
  color: var(--vp-c-text-1, #0f172a);
}

.modal-brand-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--vp-c-brand-1, #3451b2);
  margin-bottom: 6px;
}

.pwa-dot {
  width: 8px;
  height: 8px;
  background: var(--vp-c-brand-1, #3451b2);
  border-radius: 50%;
}

.modal-title {
  font-size: 20px;
  font-weight: 800;
  margin: 0 0 6px;
  color: var(--vp-c-text-1, #0f172a);
}

.modal-desc {
  font-size: 13px;
  line-height: 1.45;
  color: var(--vp-c-text-2, #64748b);
  margin: 0 0 18px;
}

.google-signin-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 11px 16px;
  border-radius: 10px;
  background: var(--vp-c-bg-mute, #f8fafc);
  border: 1px solid var(--vp-c-divider, #e2e8f0);
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1, #0f172a);
  cursor: pointer;
  transition: all 0.2s ease;
}

.google-signin-btn:hover {
  background: var(--vp-c-bg-soft, #f1f5f9);
  border-color: #cbd5e1;
}

.google-signin-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.auth-divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 18px 0;
  color: var(--vp-c-text-3, #94a3b8);
  font-size: 12px;
}

.auth-divider::before,
.auth-divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.1));
}

.auth-divider span {
  padding: 0 10px;
}

.auth-mode-selector {
  display: flex;
  background: var(--vp-c-bg-mute, #f8fafc);
  padding: 4px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider, #e2e8f0);
  margin-bottom: 16px;
  gap: 4px;
}

.mode-pill {
  flex: 1;
  padding: 6px 4px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--vp-c-text-2, #64748b);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.mode-pill.active {
  background: var(--vp-c-bg, #ffffff);
  color: var(--vp-c-brand-1, #3451b2);
  font-weight: 700;
  box-shadow: 0 2px 4px rgba(0,0,0,0.06);
}

.email-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-group label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-1, #1e293b);
}

.password-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.forgot-link {
  background: none;
  border: none;
  font-size: 12px;
  color: var(--vp-c-brand-1, #3451b2);
  cursor: pointer;
  padding: 0;
}

.forgot-link:hover {
  text-decoration: underline;
}

.form-input {
  width: 100%;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider, #cbd5e1);
  background: var(--vp-c-bg, #ffffff);
  color: var(--vp-c-text-1, #0f172a);
  font-size: 14px;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1, #3451b2);
  box-shadow: 0 0 0 3px rgba(52, 81, 178, 0.15);
}

.magic-link-hint {
  font-size: 12px;
  line-height: 1.4;
  color: var(--vp-c-brand-2, #3a5ccc);
  background: rgba(52, 81, 178, 0.08);
  padding: 8px 10px;
  border-radius: 6px;
  margin: 0;
}

.submit-email-btn {
  width: 100%;
  padding: 10px;
  background: var(--vp-c-brand-1, #3451b2);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 4px;
  transition: background-color 0.2s;
}

.submit-email-btn:hover {
  background: var(--vp-c-brand-2, #3a5ccc);
}

.submit-email-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.auth-legal-note {
  font-size: 12px;
  line-height: 1.45;
  color: var(--vp-c-text-2, #64748b);
  text-align: center;
  margin: 12px 0 0;
}

.auth-legal-note a {
  color: var(--vp-c-brand-1, #3451b2);
  text-decoration: underline;
  font-weight: 500;
}

.auth-error-msg {
  color: #ef4444;
  font-size: 12px;
  margin: 10px 0 0;
  text-align: center;
  background: rgba(239, 68, 68, 0.08);
  padding: 8px;
  border-radius: 6px;
}

.auth-success-msg {
  color: var(--vp-c-brand-2, #3a5ccc);
  font-size: 12px;
  margin: 10px 0 0;
  text-align: center;
  background: rgba(52, 81, 178, 0.1);
  padding: 8px;
  border-radius: 6px;
}
</style>

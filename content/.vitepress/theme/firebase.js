import { ref } from 'vue'
import { initializeApp, getApps, getApp } from 'firebase/app'
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  browserLocalPersistence,
  setPersistence,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink
} from 'firebase/auth'
import { 
  initializeFirestore, 
  persistentLocalCache, 
  persistentMultipleTabManager,
  getFirestore
} from 'firebase/firestore'

export const firebaseConfig = {
  apiKey: "AIzaSyAbsjJ38mdXazSfnk_V2rapYVcTD8fCNvM",
  authDomain: "bumponomics-10c97.firebaseapp.com",
  projectId: "bumponomics-10c97",
  storageBucket: "bumponomics-10c97.firebasestorage.app",
  messagingSenderId: "617482110520",
  appId: "1:617482110520:web:7cb9e05014dd8bb0b848cd"
}

export const currentUser = ref(null)
export const authLoading = ref(true)
export const authError = ref(null)

let app = null
let auth = null
let db = null
let googleProvider = null

export function initFirebase() {
  if (typeof window === 'undefined') return { app: null, auth: null, db: null }
  
  if (!app) {
    if (!getApps().length) {
      app = initializeApp(firebaseConfig)
    } else {
      app = getApp()
    }

    try {
      auth = getAuth(app)
      googleProvider = new GoogleAuthProvider()
      googleProvider.setCustomParameters({ prompt: 'select_account' })

      setPersistence(auth, browserLocalPersistence).catch(() => {})

      // Check if user is completing Email Magic Link sign in
      if (isSignInWithEmailLink(auth, window.location.href)) {
        let email = window.localStorage.getItem('emailForSignIn')
        if (!email) {
          email = window.prompt('Please provide your email for confirmation')
        }
        if (email) {
          signInWithEmailLink(auth, email, window.location.href)
            .then((result) => {
              window.localStorage.removeItem('emailForSignIn')
              currentUser.value = result.user
              window.history.replaceState({}, document.title, window.location.pathname)
            })
            .catch((err) => {
              console.error('Email link sign-in error:', err)
              authError.value = err.message || 'Failed to complete sign-in with email link'
            })
        }
      }

      onAuthStateChanged(auth, (user) => {
        currentUser.value = user
        authLoading.value = false
      })
    } catch (err) {
      console.warn('[Bumponomics PWA] Auth init notice:', err)
      authLoading.value = false
    }

    try {
      // Enable multi-tab offline IndexedDB cache for PWA
      db = initializeFirestore(app, {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager()
        })
      })
    } catch (err) {
      // Fallback to standard firestore instance if cache already initialized
      db = getFirestore(app)
    }
  }

  return { app, auth, db }
}

export async function loginWithGoogle() {
  authError.value = null
  const { auth } = initFirebase()
  if (!auth) throw new Error('Firebase Auth not available')

  try {
    const result = await signInWithPopup(auth, googleProvider)
    currentUser.value = result.user
    return result.user
  } catch (err) {
    authError.value = err.message || 'Failed to sign in with Google'
    throw err
  }
}

export async function loginWithEmail(email, password) {
  authError.value = null
  const { auth } = initFirebase()
  if (!auth) throw new Error('Firebase Auth not available')

  try {
    const result = await signInWithEmailAndPassword(auth, email.trim(), password)
    currentUser.value = result.user
    return result.user
  } catch (err) {
    authError.value = formatAuthError(err)
    throw err
  }
}

export async function registerWithEmail(email, password, displayName) {
  authError.value = null
  const { auth } = initFirebase()
  if (!auth) throw new Error('Firebase Auth not available')

  try {
    const result = await createUserWithEmailAndPassword(auth, email.trim(), password)
    if (displayName && displayName.trim()) {
      await updateProfile(result.user, { displayName: displayName.trim() })
    }
    currentUser.value = result.user
    return result.user
  } catch (err) {
    authError.value = formatAuthError(err)
    throw err
  }
}

export async function sendMagicLink(email) {
  authError.value = null
  const { auth } = initFirebase()
  if (!auth) throw new Error('Firebase Auth not available')

  const actionCodeSettings = {
    url: window.location.href,
    handleCodeInApp: true
  }

  try {
    await sendSignInLinkToEmail(auth, email.trim(), actionCodeSettings)
    window.localStorage.setItem('emailForSignIn', email.trim())
    return true
  } catch (err) {
    authError.value = formatAuthError(err)
    throw err
  }
}

export async function sendResetEmail(email) {
  authError.value = null
  const { auth } = initFirebase()
  if (!auth) throw new Error('Firebase Auth not available')

  try {
    await sendPasswordResetEmail(auth, email.trim())
    return true
  } catch (err) {
    authError.value = formatAuthError(err)
    throw err
  }
}

function formatAuthError(err) {
  const code = err.code || ''
  if (code.includes('user-not-found') || code.includes('wrong-password') || code.includes('invalid-credential')) {
    return 'Invalid email or password.'
  }
  if (code.includes('email-already-in-use')) {
    return 'An account already exists with this email address. Please sign in.'
  }
  if (code.includes('weak-password')) {
    return 'Password is too weak. Please use at least 6 characters.'
  }
  if (code.includes('invalid-email')) {
    return 'Please enter a valid email address.'
  }
  return err.message || 'Authentication failed'
}

export async function logoutUser() {
  authError.value = null
  const { auth } = initFirebase()
  if (!auth) return
  await firebaseSignOut(auth)
  currentUser.value = null
}

export function getDb() {
  if (!db) {
    initFirebase()
  }
  return db
}

export function getAuthInstance() {
  if (!auth) {
    initFirebase()
  }
  return auth
}

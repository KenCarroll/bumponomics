import { ref, computed } from 'vue'
import { currentUser, getDb, initFirebase } from './firebase.js'
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  onSnapshot,
  query,
  orderBy 
} from 'firebase/firestore'

const LOCAL_STORAGE_KEY = 'bumponomics_pwa_bookmarks'

export const bookmarks = ref([])
export const bookmarksLoading = ref(false)

let unsubscribeSnapshot = null

function getLocalBookmarks() {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

function saveLocalBookmarks(list) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list))
  } catch (e) {}
}

export function initBookmarks() {
  if (typeof window === 'undefined') return
  
  // 1. Initial local load for instant PWA offline availability
  bookmarks.value = getLocalBookmarks()

  // 2. Setup watcher on currentUser
  initFirebase()
}

export function syncBookmarksWithUser(user) {
  if (unsubscribeSnapshot) {
    unsubscribeSnapshot()
    unsubscribeSnapshot = null
  }

  if (!user) {
    bookmarks.value = getLocalBookmarks()
    return
  }

  const db = getDb()
  if (!db) return

  bookmarksLoading.value = true
  const bookmarksRef = collection(db, 'users', user.uid, 'bookmarks')
  const q = query(bookmarksRef, orderBy('timestamp', 'desc'))

  unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
    const cloudBookmarks = []
    snapshot.forEach(docSnap => {
      cloudBookmarks.push({ id: docSnap.id, ...docSnap.data() })
    })

    // Merge local bookmarks into cloud if any existed prior to login
    const local = getLocalBookmarks()
    if (local.length > 0 && cloudBookmarks.length === 0) {
      local.forEach(async (item) => {
        try {
          await setDoc(doc(db, 'users', user.uid, 'bookmarks', item.id), item)
        } catch (e) {}
      })
      bookmarks.value = local
    } else {
      bookmarks.value = cloudBookmarks
      saveLocalBookmarks(cloudBookmarks)
    }
    bookmarksLoading.value = false
  }, (err) => {
    console.warn('[Bumponomics PWA] Bookmarks snapshot notice:', err)
    bookmarks.value = getLocalBookmarks()
    bookmarksLoading.value = false
  })
}

function sanitizePathToId(path) {
  return (path || '')
    .replace(/^\//, '')
    .replace(/\.html$/, '')
    .replace(/\//g, '__') || 'home'
}

export function isBookmarked(path) {
  const id = sanitizePathToId(path)
  return bookmarks.value.some(b => b.id === id)
}

export async function toggleBookmark(path, title, chapter = '') {
  if (!path) return
  const id = sanitizePathToId(path)
  const existingIndex = bookmarks.value.findIndex(b => b.id === id)

  const db = getDb()
  const user = currentUser.value

  if (existingIndex >= 0) {
    // Remove
    const next = bookmarks.value.filter(b => b.id !== id)
    bookmarks.value = next
    saveLocalBookmarks(next)

    if (user && db) {
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'bookmarks', id))
      } catch (err) {
        console.error('Error removing bookmark from cloud:', err)
      }
    }
  } else {
    // Add
    const newBookmark = {
      id,
      path: path.replace(/\.html$/, ''),
      title: title || path,
      chapter: chapter || '',
      timestamp: Date.now()
    }
    const next = [newBookmark, ...bookmarks.value]
    bookmarks.value = next
    saveLocalBookmarks(next)

    if (user && db) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'bookmarks', id), newBookmark)
      } catch (err) {
        console.error('Error saving bookmark to cloud:', err)
      }
    }
  }
}

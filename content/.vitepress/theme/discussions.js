import { ref } from 'vue'
import { currentUser, getDb } from './firebase.js'
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  addDoc,
  getDoc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp 
} from 'firebase/firestore'

export function sanitizeSlug(path) {
  return (path || '')
    .replace(/^\//, '')
    .replace(/\.html$/, '')
    .replace(/\//g, '__') || 'home'
}

export function subscribeChapterComments(chapterSlug, onUpdate) {
  if (typeof window === 'undefined') return () => {}
  const db = getDb()
  if (!db) return () => {}

  const slug = sanitizeSlug(chapterSlug)
  const commentsRef = collection(db, 'chapters', slug, 'comments')
  const q = query(commentsRef, orderBy('createdAt', 'desc'))

  return onSnapshot(q, (snapshot) => {
    const list = []
    snapshot.forEach((docSnap) => {
      list.push({ id: docSnap.id, ...docSnap.data() })
    })
    onUpdate(list)
  }, (err) => {
    console.warn('[Bumponomics PWA] Comments snapshot notice:', err)
    onUpdate([])
  })
}

export async function addChapterComment(chapterSlug, text, parentId = null, replyToName = null) {
  const db = getDb()
  const user = currentUser.value
  if (!db) throw new Error('Database not initialized')
  if (!user) throw new Error('Sign in required to post a comment')

  const trimmed = (text || '').trim()
  if (!trimmed) throw new Error('Comment cannot be empty')

  const slug = sanitizeSlug(chapterSlug)
  const commentsRef = collection(db, 'chapters', slug, 'comments')

  // Extract hashtags (#tag) and mentions (@user)
  const tags = (trimmed.match(/#[a-zA-Z0-9_\-]+/g) || []).map(t => t.slice(1).toLowerCase())
  const mentions = (trimmed.match(/@[a-zA-Z0-9_\-]+/g) || []).map(m => m.slice(1))

  return await addDoc(commentsRef, {
    text: trimmed,
    userId: user.uid,
    userName: user.displayName || 'Reader',
    userPhoto: user.photoURL || '',
    parentId: parentId || null,
    replyToName: replyToName || null,
    likesCount: 0,
    likedBy: [],
    tags,
    mentions,
    createdAt: Date.now(),
    updatedAt: serverTimestamp()
  })
}

export async function toggleCommentLike(chapterSlug, commentId) {
  const db = getDb()
  const user = currentUser.value
  if (!db || !user) throw new Error('Sign in required to like comments')

  const slug = sanitizeSlug(chapterSlug)
  const commentDocRef = doc(db, 'chapters', slug, 'comments', commentId)
  const snapshot = await getDoc(commentDocRef)
  if (!snapshot.exists()) return

  const data = snapshot.data()
  const likedBy = Array.isArray(data.likedBy) ? [...data.likedBy] : []
  const userIndex = likedBy.indexOf(user.uid)

  if (userIndex >= 0) {
    likedBy.splice(userIndex, 1)
  } else {
    likedBy.push(user.uid)
  }

  await updateDoc(commentDocRef, {
    likedBy,
    likesCount: likedBy.length
  })
}

export async function deleteChapterComment(chapterSlug, commentId) {
  const db = getDb()
  const user = currentUser.value
  if (!db || !user) return

  const slug = sanitizeSlug(chapterSlug)
  const commentDocRef = doc(db, 'chapters', slug, 'comments', commentId)
  await deleteDoc(commentDocRef)
}

// Private reader notes (stored under users/{uid}/notes/{slug})
export function subscribePrivateNote(chapterSlug, onUpdate) {
  if (typeof window === 'undefined') return () => {}
  const db = getDb()
  const user = currentUser.value
  const slug = sanitizeSlug(chapterSlug)

  // Local fallback
  const localKey = `bumponomics_note_${slug}`
  const localNote = typeof window !== 'undefined' ? localStorage.getItem(localKey) || '' : ''

  if (!db || !user) {
    onUpdate(localNote)
    return () => {}
  }

  const noteRef = doc(db, 'users', user.uid, 'notes', slug)
  return onSnapshot(noteRef, (docSnap) => {
    if (docSnap.exists()) {
      const data = docSnap.data()
      const content = data.content || ''
      localStorage.setItem(localKey, content)
      onUpdate(content)
    } else {
      onUpdate(localNote)
    }
  }, () => {
    onUpdate(localNote)
  })
}

export async function savePrivateNote(chapterSlug, content) {
  const slug = sanitizeSlug(chapterSlug)
  const localKey = `bumponomics_note_${slug}`
  if (typeof window !== 'undefined') {
    localStorage.setItem(localKey, content || '')
  }

  const db = getDb()
  const user = currentUser.value
  if (!db || !user) return

  const noteRef = doc(db, 'users', user.uid, 'notes', slug)
  await setDoc(noteRef, {
    slug,
    content: content || '',
    updatedAt: Date.now()
  }, { merge: true })
}

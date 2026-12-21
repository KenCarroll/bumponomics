<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vitepress'
import { currentUser } from '../firebase.js'
import UserModal from './UserModal.vue'
import { 
  subscribeChapterComments, 
  addChapterComment, 
  deleteChapterComment,
  toggleCommentLike,
  subscribePrivateNote,
  savePrivateNote 
} from '../discussions.js'

const props = defineProps({
  inDrawer: {
    type: Boolean,
    default: false
  },
  externalTab: {
    type: String,
    default: null
  }
})

const route = useRoute()
const activeTab = ref('discussions') // 'discussions' | 'notes'
const effectiveTab = computed(() => props.externalTab || activeTab.value)
const showAuthModal = ref(false)

// Comments state
const comments = ref([])
const newCommentText = ref('')
const isSubmitting = ref(false)
const commentError = ref(null)

// Threaded reply state
const activeReplyParentId = ref(null)
const replyText = ref('')
const replyingToName = ref('')
const isSubmittingReply = ref(false)
const expandedReplies = ref({})

// Private notes state
const noteContent = ref('')
const noteSaveStatus = ref('')
const noteDirty = ref(false)
const isSavingNote = ref(false)
let noteSaveTimeout = null

let unsubscribeComments = null
let unsubscribeNote = null

const chapterSlug = computed(() => {
  return route.path.replace(/\.html$/, '').replace(/^\//, '').replace(/\//g, '__') || 'home'
})

const isDocPage = computed(() => {
  const p = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  return p && p !== '' && p !== '/index'
})

// Organize comments into root comments and replies
const rootComments = computed(() => {
  return comments.value.filter(c => !c.parentId)
})

const repliesByParentId = computed(() => {
  const map = {}
  for (const c of comments.value) {
    if (c.parentId) {
      if (!map[c.parentId]) map[c.parentId] = []
      map[c.parentId].push(c)
    }
  }
  for (const parentId in map) {
    map[parentId].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
  }
  return map
})

function setupSubscriptions() {
  if (unsubscribeComments) unsubscribeComments()
  if (unsubscribeNote) unsubscribeNote()

  if (typeof window === 'undefined' || !isDocPage.value) return

  unsubscribeComments = subscribeChapterComments(chapterSlug.value, (list) => {
    comments.value = list
  })

  unsubscribeNote = subscribePrivateNote(chapterSlug.value, (content) => {
    noteContent.value = content || ''
    noteDirty.value = false
  })
}

onMounted(() => {
  setupSubscriptions()
})

watch(() => route.path, () => {
  setupSubscriptions()
  cancelReply()
})

watch(currentUser, () => {
  setupSubscriptions()
})

onUnmounted(() => {
  if (unsubscribeComments) unsubscribeComments()
  if (unsubscribeNote) unsubscribeNote()
})

async function submitComment() {
  commentError.value = null
  if (!newCommentText.value.trim()) return

  isSubmitting.value = true
  try {
    await addChapterComment(chapterSlug.value, newCommentText.value)
    newCommentText.value = ''
  } catch (err) {
    commentError.value = err.message || 'Failed to post comment'
  } finally {
    isSubmitting.value = false
  }
}

function startReply(parentComment) {
  if (!currentUser.value) {
    showAuthModal.value = true
    return
  }
  activeReplyParentId.value = parentComment.id
  replyingToName.value = parentComment.userName || 'Reader'
  replyText.value = `@${(parentComment.userName || 'Reader').replace(/\s+/g, '')} `
  expandedReplies.value[parentComment.id] = true
}

function cancelReply() {
  activeReplyParentId.value = null
  replyText.value = ''
  replyingToName.value = ''
}

async function submitReply(parentId) {
  if (!replyText.value.trim()) return
  isSubmittingReply.value = true
  try {
    await addChapterComment(chapterSlug.value, replyText.value, parentId, replyingToName.value)
    cancelReply()
  } catch (err) {
    alert(err.message || 'Failed to submit reply')
  } finally {
    isSubmittingReply.value = false
  }
}

function toggleReplies(parentId) {
  expandedReplies.value[parentId] = !expandedReplies.value[parentId]
}

async function handleLike(comment) {
  if (!currentUser.value) {
    showAuthModal.value = true
    return
  }
  try {
    await toggleCommentLike(chapterSlug.value, comment.id)
  } catch (err) {
    console.error('Like toggle failed:', err)
  }
}

function hasLiked(comment) {
  if (!currentUser.value) return false
  const list = Array.isArray(comment.likedBy) ? comment.likedBy : []
  return list.includes(currentUser.value.uid)
}

function getLikeCount(comment) {
  if (comment.likesCount !== undefined && comment.likesCount !== null) {
    return comment.likesCount
  }
  if (Array.isArray(comment.likedBy)) {
    return comment.likedBy.length
  }
  return 0
}

async function removeComment(commentId) {
  if (!confirm('Are you sure you want to delete this comment?')) return
  await deleteChapterComment(chapterSlug.value, commentId)
}

function handleNoteInput() {
  if (!currentUser.value) return
  noteDirty.value = true
  noteSaveStatus.value = 'Unsaved changes'
  if (noteSaveTimeout) clearTimeout(noteSaveTimeout)
  noteSaveTimeout = setTimeout(() => {
    saveNoteNow()
  }, 1500)
}

async function saveNoteNow() {
  if (!currentUser.value) {
    showAuthModal.value = true
    return
  }
  if (noteSaveTimeout) {
    clearTimeout(noteSaveTimeout)
    noteSaveTimeout = null
  }
  isSavingNote.value = true
  noteSaveStatus.value = 'Saving...'
  try {
    await savePrivateNote(chapterSlug.value, noteContent.value)
    noteDirty.value = false
    noteSaveStatus.value = 'Saved ✓'
    setTimeout(() => {
      if (!noteDirty.value) noteSaveStatus.value = ''
    }, 2500)
  } catch (err) {
    noteSaveStatus.value = 'Could not save — try again'
  } finally {
    isSavingNote.value = false
  }
}

function formatDate(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  return d.toLocaleDateString(undefined, { 
    month: 'short', 
    day: 'numeric',
    year: d.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
  }) + ' at ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
}

function renderRichComment(text) {
  if (!text) return ''
  let escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')

  // Highlight @mentions in emerald
  escaped = escaped.replace(/@([a-zA-Z0-9_\-]+)/g, '<span class="mention-chip">@$1</span>')

  // Highlight #hashtags in indigo
  escaped = escaped.replace(/#([a-zA-Z0-9_\-]+)/g, '<span class="hashtag-chip">#$1</span>')

  return escaped
}

function isAuthor(item) {
  return (item.userName || '').toLowerCase().includes('ken carroll')
}
</script>

<template>
  <div v-if="isDocPage" class="chapter-interactions-wrapper" :class="{ 'in-drawer': inDrawer }">
    <div class="interactions-container">
      <!-- Tabs Navigation (hidden when hosted inside RightReaderDrawer) -->
      <div v-if="!inDrawer" class="tabs-header">
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'discussions' }"
          @click="activeTab = 'discussions'"
        >
          <span class="tab-icon">💬</span>
          <span class="tab-title">Community Discussions</span>
          <span class="badge" v-if="comments.length">{{ comments.length }}</span>
        </button>

        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'notes' }"
          @click="activeTab = 'notes'"
        >
          <span class="tab-icon">📝</span>
          <span class="tab-title">My Private Notes</span>
          <span class="save-status" v-if="noteSaveStatus">{{ noteSaveStatus }}</span>
        </button>
      </div>

      <!-- Discussions Tab Content -->
      <div v-if="effectiveTab === 'discussions'" class="tab-content">
        <!-- New Comment Box -->
        <div v-if="currentUser" class="comment-input-card">
          <div class="user-row">
            <img 
              v-if="currentUser.photoURL" 
              :src="currentUser.photoURL" 
              class="avatar-tiny" 
              alt="Avatar" 
            />
            <span class="user-name-small">{{ currentUser.displayName || 'Reader' }}</span>
          </div>
          <textarea
            v-model="newCommentText"
            placeholder="Share insights, mention other readers (@username), or tag themes (#dissolve, #progress)..."
            rows="3"
            class="comment-textarea"
          ></textarea>
          <div class="comment-footer">
            <span v-if="commentError" class="error-text">{{ commentError }}</span>
            <button 
              class="post-btn" 
              @click="submitComment" 
              :disabled="isSubmitting || !newCommentText.trim()"
            >
              {{ isSubmitting ? 'Posting...' : 'Post Comment' }}
            </button>
          </div>
        </div>

        <!-- Prompt to sign in if unauthenticated -->
        <div v-else class="signin-prompt-card">
          <div class="prompt-text">
            <strong>Join the BUMPONOMICS conversation</strong>
            <p>Sign in with Google or Email to post questions, discuss concepts, and collaborate with readers.</p>
          </div>
          <button class="google-btn-small" @click="showAuthModal = true">
            Sign in to comment
          </button>
        </div>

        <UserModal :is-open="showAuthModal" @close="showAuthModal = false" />

        <!-- Comments Feed -->
        <div class="comments-feed">
          <div v-if="rootComments.length === 0" class="no-comments-msg">
            No discussions yet on this chapter. Be the first to start the conversation!
          </div>

          <!-- Root Comments -->
          <div v-for="item in rootComments" :key="item.id" class="comment-bubble">
            <div class="bubble-header">
              <div class="author-info">
                <img 
                  v-if="item.userPhoto" 
                  :src="item.userPhoto" 
                  class="comment-avatar" 
                  alt="Avatar" 
                />
                <div v-else class="comment-avatar-fallback">
                  {{ (item.userName || 'R')[0].toUpperCase() }}
                </div>
                <div class="name-date">
                  <div class="name-badge-row">
                    <span class="author-name">{{ item.userName || 'Reader' }}</span>
                    <span v-if="isAuthor(item)" class="author-verified-badge">Author</span>
                  </div>
                  <span class="comment-date">{{ formatDate(item.createdAt) }}</span>
                </div>
              </div>

              <button 
                v-if="currentUser && currentUser.uid === item.userId" 
                class="delete-comment-btn"
                @click="removeComment(item.id)"
                title="Delete comment"
              >
                &times;
              </button>
            </div>

            <!-- Comment Body with Highlighted Mentions and Tags -->
            <div class="comment-body" v-html="renderRichComment(item.text)"></div>

            <!-- Action Bar: Likes, Reply, and View Replies -->
            <div class="comment-action-bar">
              <button 
                class="action-pill-btn" 
                :class="{ 'is-liked': hasLiked(item) }"
                @click="handleLike(item)"
                title="Like comment"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <path 
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" 
                    :fill="hasLiked(item) ? '#ef4444' : 'none'" 
                    :stroke="hasLiked(item) ? '#ef4444' : 'currentColor'"
                  />
                </svg>
                <span>{{ getLikeCount(item) > 0 ? getLikeCount(item) : 'Like' }}</span>
              </button>

              <button class="action-pill-btn" @click="startReply(item)">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 10h10a5 5 0 0 1 5 5v6M3 10l6-6M3 10l6 6"/>
                </svg>
                <span>Reply</span>
              </button>

              <button 
                v-if="repliesByParentId[item.id] && repliesByParentId[item.id].length"
                class="action-pill-btn reply-counter-pill"
                @click="toggleReplies(item.id)"
              >
                <span>{{ expandedReplies[item.id] ? 'Hide' : 'View' }} {{ repliesByParentId[item.id].length }} {{ repliesByParentId[item.id].length === 1 ? 'reply' : 'replies' }}</span>
              </button>
            </div>

            <!-- Inline Reply Form -->
            <div v-if="activeReplyParentId === item.id" class="inline-reply-box">
              <div class="replying-header">
                <span>Replying to <strong>@{{ replyingToName }}</strong></span>
                <button class="close-reply-btn" @click="cancelReply">&times;</button>
              </div>
              <textarea 
                v-model="replyText" 
                rows="2" 
                placeholder="Write your reply..." 
                class="reply-textarea"
              ></textarea>
              <div class="reply-actions">
                <button class="cancel-btn-small" @click="cancelReply">Cancel</button>
                <button 
                  class="submit-reply-btn" 
                  @click="submitReply(item.id)" 
                  :disabled="isSubmittingReply || !replyText.trim()"
                >
                  {{ isSubmittingReply ? 'Sending...' : 'Send Reply' }}
                </button>
              </div>
            </div>

            <!-- Threaded Nested Replies -->
            <div 
              v-if="repliesByParentId[item.id] && repliesByParentId[item.id].length && expandedReplies[item.id]" 
              class="nested-replies-thread"
            >
              <div 
                v-for="reply in repliesByParentId[item.id]" 
                :key="reply.id" 
                class="reply-bubble"
              >
                <div class="bubble-header">
                  <div class="author-info">
                    <img 
                      v-if="reply.userPhoto" 
                      :src="reply.userPhoto" 
                      class="comment-avatar reply-avatar" 
                      alt="Avatar" 
                    />
                    <div v-else class="comment-avatar-fallback reply-avatar">
                      {{ (reply.userName || 'R')[0].toUpperCase() }}
                    </div>
                    <div class="name-date">
                      <div class="name-badge-row">
                        <span class="author-name">{{ reply.userName || 'Reader' }}</span>
                        <span v-if="isAuthor(reply)" class="author-verified-badge">Author</span>
                      </div>
                      <span class="comment-date">{{ formatDate(reply.createdAt) }}</span>
                    </div>
                  </div>

                  <button 
                    v-if="currentUser && currentUser.uid === reply.userId" 
                    class="delete-comment-btn"
                    @click="removeComment(reply.id)"
                    title="Delete reply"
                  >
                    &times;
                  </button>
                </div>

                <div class="comment-body" v-html="renderRichComment(reply.text)"></div>

                <div class="comment-action-bar">
                  <button 
                    class="action-pill-btn" 
                    :class="{ 'is-liked': hasLiked(reply) }"
                    @click="handleLike(reply)"
                    title="Like reply"
                  >
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2">
                      <path 
                        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" 
                        :fill="hasLiked(reply) ? '#ef4444' : 'none'" 
                        :stroke="hasLiked(reply) ? '#ef4444' : 'currentColor'"
                      />
                    </svg>
                    <span>{{ getLikeCount(reply) > 0 ? getLikeCount(reply) : 'Like' }}</span>
                  </button>

                  <button class="action-pill-btn" @click="startReply(item)">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M3 10h10a5 5 0 0 1 5 5v6M3 10l6-6M3 10l6 6"/>
                    </svg>
                    <span>Reply</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Private Notes Tab Content -->
      <div v-else-if="effectiveTab === 'notes'" class="tab-content">
        <div v-if="!currentUser" class="signin-prompt-card">
          <div class="prompt-text">
            <strong>Sign in to save private notes</strong>
            <p>Keep personal takeaways and study notes synced securely to your account across devices.</p>
          </div>
          <button type="button" class="google-btn-small" @click="showAuthModal = true">
            Sign in for Notes
          </button>
        </div>

        <div v-else class="private-note-card">
          <div class="note-info-bar">
            <span>🔒 Private to your account — synced across your devices.</span>
          </div>
          <textarea
            v-model="noteContent"
            @input="handleNoteInput"
            placeholder="Jot down personal takeaways, problem observations, or questions to revisit..."
            rows="8"
            class="note-textarea"
          ></textarea>
          <div class="note-actions-bar">
            <span class="note-status-text">{{ noteSaveStatus }}</span>
            <button
              type="button"
              class="note-save-btn"
              :disabled="isSavingNote || !noteDirty"
              @click="saveNoteNow"
            >
              {{ isSavingNote ? 'Saving...' : noteDirty ? 'Save Note' : 'Saved ✓' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chapter-interactions-wrapper {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.12));
}

.interactions-container {
  max-width: 100%;
}

.tabs-header {
  display: flex;
  gap: 8px;
  border-bottom: 2px solid var(--vp-c-divider, rgba(0, 0, 0, 0.08));
  margin-bottom: 24px;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  padding: 10px 16px;
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-2, #64748b);
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  color: var(--vp-c-text-1, #0f172a);
}

.tab-btn.active {
  color: var(--vp-c-brand-1, #3451b2);
}

.tab-btn.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--vp-c-brand-1, #3451b2);
}

.badge {
  background: rgba(52, 81, 178, 0.15);
  color: var(--vp-c-brand-1, #3451b2);
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 10px;
}

.save-status {
  font-size: 12px;
  color: var(--vp-c-brand-1, #3451b2);
  font-weight: 400;
  margin-left: 6px;
}

.comment-input-card {
  background: var(--vp-c-bg-mute, #f8fafc);
  border: 1px solid var(--vp-c-divider, #e2e8f0);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;
}

.user-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.avatar-tiny {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid var(--vp-c-brand-1, #3451b2);
}

.user-name-small {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1, #0f172a);
}

.comment-textarea,
.note-textarea,
.reply-textarea {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider, #cbd5e1);
  background: var(--vp-c-bg, #ffffff);
  color: var(--vp-c-text-1, #0f172a);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.5;
  resize: vertical;
  box-sizing: border-box;
}

.comment-textarea:focus,
.note-textarea:focus,
.reply-textarea:focus {
  outline: none;
  border-color: var(--vp-c-brand-1, #3451b2);
  box-shadow: 0 0 0 3px rgba(52, 81, 178, 0.15);
}

.comment-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
}

.post-btn {
  background: var(--vp-c-brand-1, #3451b2);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.post-btn:hover {
  background: var(--vp-c-brand-2, #3a5ccc);
}

.post-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.signin-prompt-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  background: rgba(52, 81, 178, 0.06);
  border: 1px dashed rgba(52, 81, 178, 0.4);
  border-radius: 12px;
  margin-bottom: 24px;
  gap: 16px;
}

.prompt-text strong {
  display: block;
  font-size: 15px;
  margin-bottom: 4px;
  color: var(--vp-c-text-1, #0f172a);
}

.prompt-text p {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2, #64748b);
}

.google-btn-small {
  padding: 8px 16px;
  border-radius: 8px;
  background: var(--vp-c-brand-1, #3451b2);
  color: white;
  border: none;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s;
}

.google-btn-small:hover {
  background: var(--vp-c-brand-2, #3a5ccc);
}

.comments-feed {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.no-comments-msg {
  text-align: center;
  padding: 32px 16px;
  color: var(--vp-c-text-2, #64748b);
  font-size: 14px;
  font-style: italic;
}

.comment-bubble {
  background: var(--vp-c-bg-mute, #f8fafc);
  border: 1px solid var(--vp-c-divider, #e2e8f0);
  border-radius: 12px;
  padding: 16px;
}

.bubble-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.comment-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--vp-c-brand-1, #3451b2);
}

.reply-avatar {
  width: 26px;
  height: 26px;
}

.comment-avatar-fallback {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--vp-c-brand-1, #3451b2), var(--vp-c-brand-2, #3a5ccc));
  color: white;
  font-size: 14px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.name-date {
  display: flex;
  flex-direction: column;
}

.name-badge-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.author-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-text-1, #0f172a);
}

.author-verified-badge {
  background: var(--vp-c-brand-1, #3451b2);
  color: white;
  font-size: 12px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 8px;
  text-transform: uppercase;
}

.comment-date {
  font-size: 12px;
  color: var(--vp-c-text-2, #64748b);
}

.delete-comment-btn {
  background: none;
  border: none;
  font-size: 20px;
  line-height: 1;
  color: var(--vp-c-text-2, #94a3b8);
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
}

.delete-comment-btn:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}

.comment-body {
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-1, #1e293b);
  white-space: pre-wrap;
}

/* Rich tags & mentions styling */
:deep(.mention-chip) {
  display: inline-block;
  background: rgba(52, 81, 178, 0.12);
  color: var(--vp-c-brand-2, #3a5ccc);
  font-weight: 600;
  border-radius: 10px;
  padding: 0 6px;
  margin: 0 2px;
}

:deep(.hashtag-chip) {
  display: inline-block;
  background: rgba(59, 130, 246, 0.12);
  color: #2563eb;
  font-weight: 600;
  border-radius: 10px;
  padding: 0 6px;
  margin: 0 2px;
}

/* Action Bar */
.comment-action-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.05));
}

.action-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 14px;
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2, #64748b);
  cursor: pointer;
  transition: all 0.15s ease;
}

.action-pill-btn:hover {
  background: var(--vp-c-bg-soft, #f1f5f9);
  color: var(--vp-c-text-1, #0f172a);
}

.action-pill-btn.is-liked {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.08);
}

.reply-counter-pill {
  margin-left: auto;
  color: var(--vp-c-brand-1, #3451b2);
}

/* Inline Reply Form */
.inline-reply-box {
  margin-top: 12px;
  padding: 12px;
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider, #e2e8f0);
  border-radius: 8px;
  animation: fadeIn 0.2s ease-out;
}

.replying-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: var(--vp-c-text-2, #64748b);
  margin-bottom: 8px;
}

.close-reply-btn {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: var(--vp-c-text-2);
}

.reply-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

.cancel-btn-small {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider, #cbd5e1);
  background: transparent;
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2, #64748b);
  cursor: pointer;
}

.submit-reply-btn {
  padding: 6px 14px;
  border-radius: 6px;
  border: none;
  background: var(--vp-c-brand-1, #3451b2);
  color: white;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.submit-reply-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Nested Replies Thread */
.nested-replies-thread {
  margin-top: 14px;
  padding-left: 18px;
  border-left: 2px solid var(--vp-c-divider, rgba(52, 81, 178, 0.3));
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.reply-bubble {
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.06));
  border-radius: 10px;
  padding: 12px 14px;
}

.private-note-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.note-info-bar {
  font-size: 12px;
  color: var(--vp-c-brand-1, #3451b2);
  background: var(--vp-c-brand-soft, rgba(52, 81, 178, 0.08));
  padding: 8px 12px;
  border-radius: 8px;
}

.note-textarea:focus {
  border-color: var(--vp-c-brand-1, #3451b2) !important;
  box-shadow: 0 0 0 2px var(--vp-c-brand-soft, rgba(52, 81, 178, 0.15)) !important;
}

.note-actions-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.note-status-text {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.note-save-btn {
  padding: 7px 16px;
  border-radius: 9999px;
  border: none;
  background: var(--vp-c-brand-1, #3451b2);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, opacity 0.15s;
}

.note-save-btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2, #3a5ccc);
}

.note-save-btn:disabled {
  opacity: 0.55;
  cursor: default;
}

.error-text {
  color: #ef4444;
  font-size: 12px;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
.chapter-interactions-wrapper.in-drawer {
  margin-top: 0;
  padding-top: 0;
  border-top: none;
}

.chapter-interactions-wrapper.in-drawer .interactions-container {
  background: transparent;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.chapter-interactions-wrapper.in-drawer .tab-content {
  padding: 0;
}
</style>

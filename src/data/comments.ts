export interface Comment {
  id: string
  postSlug: string
  parentId: string | null
  author: string
  content: string
  createdAt: string
}

const STORAGE_KEY_PREFIX = 'blog-comments-'

function getStorageKey(postSlug: string): string {
  return `${STORAGE_KEY_PREFIX}${postSlug}`
}

export function loadComments(postSlug: string): Comment[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(getStorageKey(postSlug))
    if (!raw) return []
    const parsed = JSON.parse(raw) as Comment[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveComments(postSlug: string, comments: Comment[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(getStorageKey(postSlug), JSON.stringify(comments))
  } catch {
    // ignore
  }
}

export function generateCommentId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`
}

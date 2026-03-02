import type { Comment } from './comments'

const SEED_BY_SLUG: Record<string, Comment[]> = {}

function makeSeed(slug: string): Comment[] {
  if (SEED_BY_SLUG[slug]) return SEED_BY_SLUG[slug]
  const c1 = `${slug}-seed-1`
  const c2 = `${slug}-seed-2`
  const c3 = `${slug}-seed-3`
  const comments: Comment[] = [
    {
      id: c1,
      postSlug: slug,
      parentId: null,
      author: 'Sarah M.',
      content: 'Really helpful guide, thanks for putting this together. The toy recommendations are spot on.',
      createdAt: '2025-02-14T10:00:00.000Z',
    },
    {
      id: c2,
      postSlug: slug,
      parentId: null,
      author: 'Mike T.',
      content: 'My dog loves the suggestions here. Would love to see more breeds covered!',
      createdAt: '2025-02-14T14:30:00.000Z',
    },
    {
      id: c3,
      postSlug: slug,
      parentId: null,
      author: 'Emma L.',
      content: 'Great read. The care tips section was especially useful for a first-time owner.',
      createdAt: '2025-02-15T09:15:00.000Z',
    },
    {
      id: `${slug}-seed-4`,
      postSlug: slug,
      parentId: c1,
      author: 'Jane Doe',
      content: 'Glad it helped! Feel free to ask if you have more questions.',
      createdAt: '2025-02-14T11:00:00.000Z',
    },
    {
      id: `${slug}-seed-5`,
      postSlug: slug,
      parentId: c2,
      author: 'John Smith',
      content: 'More breed guides are on the way. Thanks for reading!',
      createdAt: '2025-02-14T16:00:00.000Z',
    },
  ]
  SEED_BY_SLUG[slug] = comments
  return comments
}

export function getSeedComments(postSlug: string): Comment[] {
  return makeSeed(postSlug)
}

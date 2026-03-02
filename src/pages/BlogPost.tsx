import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { getArticleBySlug } from '../data/articles'
import { getAuthorById } from '../data/authors'
import { getProductsBySlugs } from '../data/products'
import {
  type Comment,
  loadComments,
  saveComments,
  generateCommentId,
} from '../data/comments'
import { getSeedComments } from '../data/seedComments'

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getArticleBySlug(slug) : undefined
  const [comments, setComments] = useState<Comment[]>([])
  const [replyingToId, setReplyingToId] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return
    const loaded = loadComments(slug)
    if (loaded.length > 0) {
      setComments(loaded)
    } else {
      const seed = getSeedComments(slug)
      if (seed.length > 0) {
        saveComments(slug, seed)
        setComments(seed)
      } else {
        setComments([])
      }
    }
  }, [slug])

  const addComment = (author: string, content: string, parentId: string | null) => {
    if (!article) return
    const newComment: Comment = {
      id: generateCommentId(),
      postSlug: article.slug,
      parentId,
      author: author.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    }
    const next = [...comments, newComment]
    setComments(next)
    saveComments(article.slug, next)
    setReplyingToId(null)
  }

  const topLevel = comments.filter((c) => c.parentId === null)
  const getReplies = (parentId: string) =>
    comments.filter((c) => c.parentId === parentId)

  const MAX_REPLY_DEPTH = 10

  function CommentNode({ comment, depth }: { comment: Comment; depth: number }) {
    const replies = getReplies(comment.id).sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    )
    const canReply = depth < MAX_REPLY_DEPTH
    const isReply = depth > 0
    return (
      <li
        key={comment.id}
        className={`comment-item ${isReply ? 'comment-item--reply' : ''}`}
      >
        <div className="comment-block">
          <span
            className="comment-avatar"
            aria-hidden="true"
            title={comment.author}
          >
            {comment.author.charAt(0).toUpperCase() || '?'}
          </span>
          <div className="comment-body">
            <p className="comment-meta">
              <span className="comment-author">{comment.author}</span>
              <span className="comment-date">
                {new Date(comment.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </p>
            <p className="comment-content">{comment.content}</p>
            {canReply && (
            <button
              type="button"
              className="comment-reply-btn"
              onClick={() =>
                setReplyingToId(replyingToId === comment.id ? null : comment.id)
              }
            >
              Reply
            </button>
            )}
          </div>
        </div>
        {canReply && replyingToId === comment.id && (
          <form
            className="comment-reply-form"
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.currentTarget
              const name = (form.elements.namedItem('reply-author') as HTMLInputElement).value
              const content = (form.elements.namedItem('reply-content') as HTMLTextAreaElement).value
              if (name && content) {
                addComment(name, content, comment.id)
                form.reset()
              }
            }}
          >
            <input
              name="reply-author"
              type="text"
              required
              placeholder="Your name"
              autoComplete="name"
            />
            <textarea
              name="reply-content"
              required
              rows={2}
              placeholder="Write a reply..."
            />
            <div className="comment-reply-actions">
              <button type="submit">Reply</button>
              <button
                type="button"
                className="comment-cancel-btn"
                onClick={() => setReplyingToId(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        <ul className="comment-replies">
          {replies.map((reply) => (
            <CommentNode key={reply.id} comment={reply} depth={depth + 1} />
          ))}
        </ul>
      </li>
    )
  }

  if (!article) {
    return (
      <article className="page-content">
        <h1>Article not found</h1>
        <p>
          <Link to="/blog">Back to blog</Link>
        </p>
      </article>
    )
  }

  const author = getAuthorById(article.authorId)
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''
  const canonical = `${baseUrl}/blog/${article.slug}`

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: author ? { '@type': 'Person', name: author.name, image: author.avatar } : undefined,
    url: canonical,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  }

  return (
    <>
      <SEO
        title={article.title}
        description={article.description}
        canonical={canonical}
        image={article.image}
        type="article"
        publishedTime={article.publishedAt}
        modifiedTime={article.updatedAt}
        author={author?.name}
        locale={article.locale}
        jsonLd={articleJsonLd}
      />
      <article className="post" itemScope itemType="https://schema.org/BlogPosting">
        <header className="post-header">
          <Link to="/blog" className="back">← Blog</Link>
          <h1 itemProp="headline">{article.title}</h1>
          <p className="post-meta">
            {author && (
              <span itemProp="author" itemScope itemType="https://schema.org/Person">
                <span itemProp="name">{author.name}</span>
              </span>
            )}
            {author && ' · '}
            <time dateTime={article.publishedAt} itemProp="datePublished">
              {new Date(article.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            {' · '}
            <span className="post-stat-times-read" title="Times read"><span className="post-stat-eye" aria-hidden>👁</span> {article.timesRead.toLocaleString()}</span>
          </p>
          {article.tags.length > 0 && (
            <ul className="tags">
              {article.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </header>
        <div className="post-image">
          <img src={article.image} alt={article.imageAlt} />
        </div>
        <div
          className="post-body"
          itemProp="articleBody"
          dangerouslySetInnerHTML={{ __html: article.content.trim() }}
        />
        {author && (
          <aside className="author-card" aria-label="Author info">
            <img
              src={author.avatar}
              alt=""
              className="author-card-avatar"
              width={64}
              height={64}
            />
            <div className="author-card-info">
              <p className="author-card-name">{author.name}</p>
              <p className="author-card-bio">{author.bio}</p>
              {author.url && (
                <a href={author.url} className="author-card-link">
                  View profile
                </a>
              )}
            </div>
          </aside>
        )}
        <aside className="post-actions" aria-label="Article actions">
          <div className="post-actions-share">
            <span className="post-share-label">Share:</span>
            <button
              type="button"
              className="post-share-btn post-share-facebook"
              aria-label="Share on Facebook"
              onClick={() =>
                window.open(
                  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonical)}`,
                  '_blank',
                  'noopener,noreferrer'
                )
              }
            >
              Facebook
            </button>
            <button
              type="button"
              className="post-share-btn post-share-linkedin"
              aria-label="Share on LinkedIn"
              onClick={() =>
                window.open(
                  `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonical)}`,
                  '_blank',
                  'noopener,noreferrer'
                )
              }
            >
              LinkedIn
            </button>
          </div>
        </aside>
        <section className="post-comments" aria-label="Comments">
          <h2 className="post-comments-title">Comments</h2>
          <ul className="comment-list">
            {topLevel.map((comment) => (
              <CommentNode key={comment.id} comment={comment} depth={0} />
            ))}
          </ul>
          {topLevel.length === 0 && (
            <p className="post-comments-empty">No comments yet. Be the first to comment.</p>
          )}
          <form
            className="comment-form"
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.currentTarget
              const name = (form.elements.namedItem('comment-author') as HTMLInputElement).value
              const content = (form.elements.namedItem('comment-content') as HTMLTextAreaElement).value
              if (name && content) {
                addComment(name, content, null)
                form.reset()
              }
            }}
          >
            <label htmlFor="comment-author">Name</label>
            <input
              id="comment-author"
              name="comment-author"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
            />
            <label htmlFor="comment-content">Comment</label>
            <textarea
              id="comment-content"
              name="comment-content"
              required
              rows={3}
              placeholder="Write a comment..."
            />
            <button type="submit" className="comment-form-submit">
              Post comment
            </button>
          </form>
        </section>
        {article.recommendedProductSlugs?.length > 0 && (() => {
          const recommended = getProductsBySlugs(article.recommendedProductSlugs)
          const breedName = article.tags[0] ?? 'this breed'
          if (recommended.length === 0) return null
          return (
            <aside className="post-recommendations" aria-label="Recommended products">
              <h2 className="post-recommendations-title">Recommended for {breedName}</h2>
              <ul className="post-recommendations-list">
                {recommended.map((product) => (
                  <li key={product.id}>
                    <Link to={`/products/${product.slug}`} className="post-recommendation-card">
                      <span className="post-recommendation-image">
                        <img src={product.image} alt={product.imageAlt} loading="lazy" />
                      </span>
                      <span className="post-recommendation-name">{product.name}</span>
                      <span className="post-recommendation-price">${product.price.toFixed(2)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )
        })()}
      </article>
    </>
  )
}

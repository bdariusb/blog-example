import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { articles } from '../data/articles'
import { getAuthorById } from '../data/authors'

function getFirstParagraphExcerpt(html: string, maxLength = 200): string {
  const firstP = html.match(/<p>\s*([\s\S]*?)<\/p>/i)?.[1] ?? html
  const text = firstP.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '…'
}

function getTagsWithCounts(): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const a of articles) {
    for (const tag of a.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => (b.count !== a.count ? b.count - a.count : a.tag.localeCompare(b.tag)))
}

const ITEMS_PER_PAGE = 10
const tagsWithCounts = getTagsWithCounts()

const listJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Paw & Play - Dog Breed Guides',
  description: 'Articles about dog breeds: Golden Retriever, German Shepherd, Labrador, and more. Care tips and toy recommendations.',
  blogPost: articles.map((a) => {
    const author = getAuthorById(a.authorId)
    return {
      '@type': 'BlogPosting',
      headline: a.title,
      description: a.description,
      image: a.image,
      datePublished: a.publishedAt,
      dateModified: a.updatedAt ?? a.publishedAt,
      author: author ? { '@type': 'Person', name: author.name } : undefined,
      url: typeof window !== 'undefined' ? `${window.location.origin}/blog/${a.slug}` : '',
    }
  }),
}

const BLOG_MOBILE_BREAKPOINT = 900

export function BlogList() {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''
  const [view, setView] = useState<'list' | 'grid'>('list')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const loadMoreRef = useRef<HTMLDivElement>(null)
  const [authorModalOpen, setAuthorModalOpen] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${BLOG_MOBILE_BREAKPOINT - 1}px)`)
    const handler = () => setIsMobile(mql.matches)
    handler()
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  const displayView = isMobile ? 'grid' : view

  const filteredArticles =
    selectedTag === null
      ? articles
      : articles.filter((a) => a.tags.includes(selectedTag))
  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE)
  const start = (page - 1) * ITEMS_PER_PAGE
  const paginatedArticles = isMobile
    ? filteredArticles.slice(0, page * ITEMS_PER_PAGE)
    : filteredArticles.slice(start, start + ITEMS_PER_PAGE)

  useEffect(() => {
    setPage(1)
  }, [selectedTag])

  useEffect(() => {
    if (!isMobile) {
      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }, 0)
      return () => clearTimeout(timer)
    }
  }, [page, isMobile])

  useEffect(() => {
    if (!isMobile || page >= totalPages || totalPages === 0) return
    const el = loadMoreRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPage((p) => Math.min(p + 1, totalPages))
        }
      },
      { root: null, rootMargin: '400px 0px', threshold: 0 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [isMobile, page, totalPages])

  useEffect(() => {
    if (page > totalPages && totalPages > 0) setPage(totalPages)
  }, [page, totalPages])

  return (
    <>
      <SEO
        title="Blog"
        description="Dog breed guides and care tips. Golden Retriever, German Shepherd, Labrador, and more. Plus toy recommendations for each breed."
        canonical={baseUrl + '/blog'}
        jsonLd={listJsonLd}
      />
      <article className="page-content">
        <h1>Blog</h1>
        <p className="intro">Breed guides and care tips for dog lovers. Learn about different breeds and the best toys for each.</p>
        {isMobile && (
          <div className="blog-author-cta">
            <button
              type="button"
              className="blog-author-btn"
              onClick={() => setAuthorModalOpen(true)}
            >
              Become an author
            </button>
          </div>
        )}
        <div className="blog-layout">
          <aside className="blog-sidebar" aria-label="Filter by tag">
            <div className={'blog-filters' + (filtersExpanded ? ' is-expanded' : '')}>
              <div className="blog-filters-row">
                <button
                  type="button"
                  className={'blog-filters-toggle' + (filtersExpanded ? ' is-active' : '')}
                  onClick={() => setFiltersExpanded((e) => !e)}
                  aria-expanded={filtersExpanded}
                  aria-label={filtersExpanded ? 'Collapse tag filters' : 'Expand tag filters'}
                >
                  Filter
                  <span className="blog-filters-toggle-icon" aria-hidden>{filtersExpanded ? ' ▼' : ' ▶'}</span>
                </button>
              </div>
              <span className="blog-filters-label">Filter by tag:</span>
              <div className="blog-tag-list" role="group" aria-label="Filter by tag">
                <button
                  type="button"
                  className={'blog-tag-btn' + (selectedTag === null ? ' is-active' : '')}
                  onClick={() => setSelectedTag(null)}
                  aria-pressed={selectedTag === null}
                >
                  All ({articles.length})
                </button>
                {tagsWithCounts.map(({ tag, count }) => (
                  <button
                    key={tag}
                    type="button"
                    className={'blog-tag-btn' + (selectedTag === tag ? ' is-active' : '')}
                    onClick={() => setSelectedTag(tag)}
                    aria-pressed={selectedTag === tag}
                  >
                    {tag} ({count})
                  </button>
                ))}
              </div>
            </div>
          </aside>
          <div className="blog-main">
        <div className="blog-main-header">
          {!isMobile && (
            <button
              type="button"
              className="blog-author-btn"
              onClick={() => setAuthorModalOpen(true)}
            >
              Become an author
            </button>
          )}
          <div className="blog-view-switch" role="group" aria-label="View mode">
            <button
              type="button"
              className={'blog-view-btn' + (view === 'list' ? ' is-active' : '')}
              onClick={() => setView('list')}
              aria-pressed={view === 'list'}
            >
              List
            </button>
            <button
              type="button"
              className={'blog-view-btn' + (view === 'grid' ? ' is-active' : '')}
              onClick={() => setView('grid')}
              aria-pressed={view === 'grid'}
            >
              Grid
            </button>
          </div>
        </div>
        {filteredArticles.length === 0 ? (
          <p className="blog-empty">No articles match this tag.</p>
        ) : (
        <ul className={'article-list article-list--' + displayView}>
          {paginatedArticles.map((post) => {
            const author = getAuthorById(post.authorId)
            return (
              <li key={post.id}>
                <Link to={`/blog/${post.slug}`} className="article-card">
                  <span className="article-card-image">
                    <img src={post.image} alt={post.imageAlt} loading="lazy" />
                  </span>
                  <span className="article-card-text">
                    <span className="article-title">{post.title}</span>
                    <span className="article-excerpt">{getFirstParagraphExcerpt(post.content)}</span>
                    <span className="article-meta">
                      {author && (
                        <span className="article-author">
                          <img src={author.avatar} alt="" className="article-author-avatar" />
                          {author.name}
                        </span>
                      )}
                      {' · '}
                      {post.publishedAt} · <span className="article-stat-times-read" title="Times read"><span className="article-stat-eye" aria-hidden>👁</span> {post.timesRead.toLocaleString()}</span>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        )}
        {filteredArticles.length > 0 && isMobile && page < totalPages && (
          <div ref={loadMoreRef} className="blog-infinite-sentinel" aria-hidden />
        )}
        {filteredArticles.length > 0 && !isMobile && (
          <nav className="pagination" aria-label="Blog pagination">
            <p className="pagination-info">
              Page {page} of {totalPages}
              {totalPages > 0 && (
                <span className="pagination-count"> · {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}</span>
              )}
            </p>
            <div className="pagination-buttons">
              <button
                type="button"
                className="pagination-btn"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                aria-label="Previous page"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={'pagination-btn' + (page === p ? ' is-active' : '')}
                  onClick={() => setPage(p)}
                  aria-label={`Page ${p}`}
                  aria-current={page === p ? 'page' : undefined}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                className="pagination-btn"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                aria-label="Next page"
              >
                Next
              </button>
            </div>
          </nav>
        )}
        {filteredArticles.length > 0 && isMobile && (
          <p className="pagination-info pagination-info--mobile">
            {paginatedArticles.length} of {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
          </p>
        )}
          </div>
        </div>
      </article>
      {authorModalOpen && (
        <div
          className="coauthor-modal-overlay"
          onClick={() => setAuthorModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="coauthor-modal-title"
        >
          <div
            className="coauthor-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="coauthor-modal-header">
              <h2 id="coauthor-modal-title">Become an author</h2>
              <button
                type="button"
                className="coauthor-modal-close"
                onClick={() => setAuthorModalOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <form
              className="coauthor-form"
              onSubmit={(e) => {
                e.preventDefault()
                  setAuthorModalOpen(false)
              }}
            >
              <label htmlFor="coauthor-name">Name</label>
              <input
                id="coauthor-name"
                type="text"
                name="name"
                required
                autoComplete="name"
              />
              <label htmlFor="coauthor-email">Email</label>
              <input
                id="coauthor-email"
                type="email"
                name="email"
                required
                autoComplete="email"
              />
              <label htmlFor="coauthor-message">Message</label>
              <textarea
                id="coauthor-message"
                name="message"
                rows={4}
                required
                placeholder="Tell us about your experience and topics you'd like to write about."
              />
              <button type="submit" className="coauthor-form-submit">
                Send
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

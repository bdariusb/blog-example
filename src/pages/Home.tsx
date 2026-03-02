import { Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { articles } from '../data/articles'

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Paw & Play',
  url: typeof window !== 'undefined' ? window.location.origin : '',
  description: 'Pet toys for dogs. Shop durable tug toys, plush, rubber chews, and read guides on dog breeds.',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: '{search_term_string}' },
    'query-input': 'required name=search_term_string',
  },
}

export function Home() {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''
  return (
    <>
      <SEO
        title=""
        description="Paw & Play sells quality pet toys for dogs. Shop toys and read articles about dog breeds like Golden Retrievers, German Shepherds, and Labradors."
        canonical={baseUrl + '/'}
        jsonLd={siteJsonLd}
      />
      <section className="hero">
        <h1>Welcome to Paw &amp; Play</h1>
        <p className="lead">
          Quality pet toys for dogs. Shop durable tug ropes, plush toys, and rubber chews—and discover guides on your favorite dog breeds.
        </p>
        <div className="hero-actions">
          <Link to="/products" className="button">
            Shop pet toys
          </Link>
          <Link to="/blog" className="button button-secondary">
            Read breed guides
          </Link>
        </div>
      </section>
      <section className="home-trending" aria-label="Trending breed guides">
        <h2 className="home-trending-title">Trending breed guides</h2>
        <div className="home-trending-columns">
          {[
            { label: 'Most popular', slug: 'popular', articles: articles.slice(0, 3) },
            { label: 'Weekly spotlight', slug: 'spotlight', articles: articles.slice(3, 6) },
            { label: 'New guides', slug: 'new', articles: articles.slice(6, 9) },
          ].map((col) => (
            <div key={col.slug} className="home-trending-block">
              <Link to="/blog" className="home-trending-block-heading">
                <span>{col.label}</span>
                <span className="home-trending-block-arrow" aria-hidden>→</span>
              </Link>
              <ul className="home-trending-list">
                {col.articles.map((post) => (
                  <li key={post.id}>
                    <Link to={`/blog/${post.slug}`} className="home-trending-card">
                      <span className="home-trending-card-image">
                        <img src={post.image} alt={post.imageAlt} loading="lazy" />
                      </span>
                      <span className="home-trending-card-body">
                        <span className="home-trending-card-title">{post.title}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

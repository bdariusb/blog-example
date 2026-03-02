import { Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { products } from '../data/products'

const listJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Pet Toys',
  description: 'Quality pet toys for dogs. Tug toys, plush, rubber chews, and fetch toys.',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: p.name,
      description: p.description,
      image: p.image,
      offers: { '@type': 'Offer', price: p.price, priceCurrency: 'USD' },
      url: typeof window !== 'undefined' ? `${window.location.origin}/products/${p.slug}` : '',
    },
  })),
}

export function ProductList() {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''
  return (
    <>
      <SEO
        title="Pet Toys"
        description="Shop durable dog toys: tug ropes, plush toys, rubber chews, and fetch toys. Safe and fun for every breed."
        canonical={baseUrl + '/products'}
        jsonLd={listJsonLd}
      />
      <article className="page-content">
        <h1>Pet Toys</h1>
        <p className="intro">
          Durable, safe toys for dogs. From tug ropes to puzzle toys—something for every pup.
        </p>
        <ul className="product-grid">
          {products.map((product) => (
            <li key={product.id}>
              <Link to={`/products/${product.slug}`} className="product-card">
                <span className="product-card-image">
                  <img src={product.image} alt={product.imageAlt} loading="lazy" />
                </span>
                <span className="product-card-body">
                  <span className="product-card-category">{product.category}</span>
                  <span className="product-card-name">{product.name}</span>
                  <span className="product-card-price">${product.price.toFixed(2)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </>
  )
}

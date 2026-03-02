import { useParams, Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { getProductBySlug } from '../data/products'

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined

  if (!product) {
    return (
      <article className="page-content">
        <h1>Product not found</h1>
        <p>
          <Link to="/products">Back to products</Link>
        </p>
      </article>
    )
  }

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''
  const canonical = `${baseUrl}/products/${product.slug}`

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    category: product.category,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    url: canonical,
  }

  return (
    <>
      <SEO
        title={product.name}
        description={product.description}
        canonical={canonical}
        image={product.image}
        jsonLd={productJsonLd}
      />
      <article className="product-detail">
        <Link to="/products" className="back">← Products</Link>
        <div className="product-detail-layout">
          <div className="product-detail-image">
            <img src={product.image} alt={product.imageAlt} />
          </div>
          <div className="product-detail-info">
            <p className="product-detail-category">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="product-detail-price">${product.price.toFixed(2)}</p>
            <p className="product-detail-description">{product.description}</p>
          </div>
        </div>
      </article>
    </>
  )
}

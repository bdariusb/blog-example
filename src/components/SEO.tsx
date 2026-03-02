import { useEffect } from 'react'

interface SEOProps {
  title: string
  description: string
  canonical?: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  locale?: string
  jsonLd?: object
}

export function SEO({
  title,
  description,
  canonical,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  locale = 'en',
  jsonLd,
}: SEOProps) {
  const fullTitle = title ? `${title} | Paw & Play` : 'Paw & Play'

  useEffect(() => {
    document.title = fullTitle

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name'
      let el = document.querySelector(`meta[${attr}="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('description', description)
    setMeta('og:title', fullTitle, true)
    setMeta('og:description', description, true)
    setMeta('og:type', type, true)
    setMeta('og:locale', locale, true)
    if (canonical) setMeta('og:url', canonical, true)
    if (image) setMeta('og:image', image, true)
    if (publishedTime) setMeta('article:published_time', publishedTime, true)
    if (modifiedTime) setMeta('article:modified_time', modifiedTime, true)
    if (author) setMeta('article:author', author, true)

    return () => {
      document.title = 'Paw & Play'
    }
  }, [fullTitle, description, canonical, image, type, publishedTime, modifiedTime, author, locale])

  useEffect(() => {
    if (!canonical) return
    let linkEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!linkEl) {
      linkEl = document.createElement('link')
      linkEl.setAttribute('rel', 'canonical')
      document.head.appendChild(linkEl)
    }
    linkEl.setAttribute('href', canonical)
  }, [canonical])

  useEffect(() => {
    if (!jsonLd) return
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(jsonLd)
    script.id = 'json-ld-seo'
    const existing = document.getElementById('json-ld-seo')
    if (existing) existing.remove()
    document.head.appendChild(script)
    return () => {
      const el = document.getElementById('json-ld-seo')
      if (el) el.remove()
    }
  }, [jsonLd])

  return null
}

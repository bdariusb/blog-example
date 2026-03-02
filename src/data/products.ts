export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price: number
  image: string
  imageAlt: string
  category: string
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'durable-rope-tug',
    name: 'Durable Rope Tug',
    description: 'Heavy-duty cotton rope toy for tug-of-war. Safe for medium and large dogs. Helps clean teeth while playing.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
    imageAlt: 'Rope tug toy for dogs',
    category: 'Tug & Fetch',
  },
  {
    id: '2',
    slug: 'squeaky-plush-bone',
    name: 'Squeaky Plush Bone',
    description: 'Soft plush bone with a squeaker inside. Perfect for small to medium dogs who love to squeak.',
    price: 8.49,
    image: 'https://images.unsplash.com/photo-1589941024233-ec8f542c5f7e?w=600&q=80',
    imageAlt: 'Plush bone dog toy',
    category: 'Plush',
  },
  {
    id: '3',
    slug: 'rubber-chew-ball',
    name: 'Rubber Chew Ball',
    description: 'Tough rubber ball that bounces. Floats in water for pool or beach. For aggressive chewers.',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600&q=80',
    imageAlt: 'Rubber ball for dogs',
    category: 'Chew & Fetch',
  },
  {
    id: '4',
    slug: 'kong-classic',
    name: 'Kong Classic',
    description: 'Hollow rubber toy you can stuff with treats. Keeps dogs busy and mentally stimulated.',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80',
    imageAlt: 'Kong classic rubber toy',
    category: 'Puzzle & Chew',
  },
  {
    id: '5',
    slug: 'frisbee-flyer',
    name: 'Frisbee Flyer',
    description: 'Soft flying disc for fetch. Gentle on teeth and easy to catch. Great for outdoor play.',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&q=80',
    imageAlt: 'Dog frisbee',
    category: 'Fetch',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => p !== undefined)
}

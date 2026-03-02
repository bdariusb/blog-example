export interface Article {
  id: string
  slug: string
  title: string
  description: string
  authorId: string
  publishedAt: string
  updatedAt?: string
  image: string
  imageAlt: string
  tags: string[]
  content: string
  readingTimeMinutes: number
  /** Number of times this post has been read (displayed with eye icon). */
  timesRead: number
  locale: string
  /** Product slugs to recommend at the bottom (breed-specific). */
  recommendedProductSlugs: string[]
}

export const articles: Article[] = [
  {
    id: '1',
    slug: 'golden-retriever-guide',
    title: 'Golden Retriever: Traits, Care, and Best Toys',
    description: 'Learn about the friendly, loyal Golden Retriever: temperament, exercise needs, and which toys suit this breed best.',
    authorId: 'jane-doe',
    publishedAt: '2025-01-15',
    updatedAt: '2025-02-01',
    image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800&q=80',
    imageAlt: 'Golden Retriever dog',
    tags: ['Golden Retriever', 'Breeds', 'Care'],
    content: `
      <p>Golden Retrievers are one of the most popular dog breeds worldwide. Known for their friendly nature and intelligence, they make excellent family pets and working dogs.</p>
      <h2>Personality and Temperament</h2>
      <p>Goldens are outgoing, trustworthy, and eager to please. They get along well with children and other animals and thrive on human companionship.</p>
      <h2>Exercise and Play</h2>
      <p>This breed needs regular exercise and mental stimulation. They love fetch, swimming, and tug-of-war. Durable fetch toys and rope tugs are ideal for their strong jaws and high energy.</p>
      <h2>Best Toys for Golden Retrievers</h2>
      <p>Choose sturdy rubber balls, rope toys, and floating toys for water play. Avoid small or easily destroyed plush if your Golden is a heavy chewer.</p>
    `,
    readingTimeMinutes: 5,
    timesRead: 1242,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'rubber-chew-ball', 'frisbee-flyer'],
  },
  {
    id: '2',
    slug: 'german-shepherd-breed-guide',
    title: 'German Shepherd: Breed Guide and Toy Recommendations',
    description: 'Understanding the German Shepherd: history, temperament, training, and the best toys for this active, intelligent breed.',
    authorId: 'john-smith',
    publishedAt: '2025-01-22',
    image: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&q=80',
    imageAlt: 'German Shepherd dog',
    tags: ['German Shepherd', 'Breeds', 'Training'],
    content: `
      <p>German Shepherds are versatile working dogs known for their loyalty, courage, and intelligence. They excel in obedience, protection, and as family companions.</p>
      <h2>Breed Characteristics</h2>
      <p>GSDs are confident, curious, and often reserved with strangers. They form strong bonds with their families and need clear leadership and consistent training.</p>
      <h2>Activity and Mental Stimulation</h2>
      <p>They require plenty of physical and mental exercise. Puzzle toys, fetch, and tug games help channel their drive. Tough rubber and rope toys hold up to their powerful chewing.</p>
      <h2>Toy Recommendations</h2>
      <p>Invest in heavy-duty rubber toys, strong rope tugs, and treat-dispensing puzzles. Avoid flimsy plastics or small items that could be swallowed.</p>
    `,
    readingTimeMinutes: 6,
    timesRead: 892,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'kong-classic', 'rubber-chew-ball'],
  },
  {
    id: '3',
    slug: 'labrador-retriever-care',
    title: 'Labrador Retriever: Care Tips and Favorite Toys',
    description: 'Everything you need to know about Labrador Retrievers: personality, health, and the best toys for this playful, food-motivated breed.',
    authorId: 'jane-doe',
    publishedAt: '2025-02-05',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&q=80',
    imageAlt: 'Labrador Retriever with toy',
    tags: ['Labrador', 'Breeds', 'Toys'],
    content: `
      <p>Labrador Retrievers are America's most popular breed for good reason: they're friendly, energetic, and great with families. Labs love to play and eat—so toys and treats go a long way.</p>
      <h2>Labrador Temperament</h2>
      <p>Labs are outgoing, even-tempered, and gentle. They're often eager to please and respond well to positive reinforcement and play-based training.</p>
      <h2>Play and Chewing</h2>
      <p>Labs are mouthy and love to carry and chew. Durable rubber toys, fetch balls, and rope toys are perfect. Stuffable toys like Kongs keep them busy and satisfy their love of food.</p>
      <h2>Choosing the Right Toys</h2>
      <p>Look for tough rubber, thick ropes, and floating toys for swimming. Supervise with plush toys—many Labs will shred them quickly. Puzzle and treat-dispensing toys are excellent for mental stimulation.</p>
    `,
    readingTimeMinutes: 6,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['kong-classic', 'rubber-chew-ball', 'durable-rope-tug', 'frisbee-flyer'],
  },
  {
    id: '4',
    slug: 'zwergschnauzer-guide',
    title: 'Zwergschnauzer (Miniature Schnauzer): Care and Best Toys',
    description: 'All about the Zwergschnauzer: personality, grooming, exercise, and the best toys for this spirited small breed.',
    authorId: 'jane-doe',
    publishedAt: '2025-02-12',
    image: 'https://images.unsplash.com/photo-1612536057832-2ff7ead58194?w=800&q=80',
    imageAlt: 'Miniature Schnauzer dog',
    tags: ['Zwergschnauzer', 'Miniature Schnauzer', 'Breeds', 'Care'],
    content: `
      <p>The Zwergschnauzer, or Miniature Schnauzer, is a small but sturdy terrier from Germany. Bold, intelligent, and full of character, they make devoted companions for active families.</p>
      <h2>Personality and Temperament</h2>
      <p>Miniature Schnauzers are alert, spirited, and often feisty. They are loyal to their families, good with children when socialized, and can be reserved with strangers. Their terrier roots mean they enjoy games and mental challenges.</p>
      <h2>Grooming and Care</h2>
      <p>Their wiry coat needs regular brushing and periodic stripping or clipping. Keep the famous beard and eyebrows tidy. Despite their size, they need daily exercise and enjoy walks, play, and training.</p>
      <h2>Best Toys for Zwergschnauzers</h2>
      <p>Choose size-appropriate toys: small to medium rubber toys, plush with squeakers for fun, and puzzle or treat-dispensing toys to satisfy their intelligence. Avoid toys that are too large or heavy for their mouths.</p>
    `,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['squeaky-plush-bone', 'kong-classic', 'frisbee-flyer'],
  },
  {
    id: '5',
    slug: 'swiss-shepherd-guide',
    title: 'Swiss Shepherd (White Swiss Shepherd): Breed Guide and Toys',
    description: 'Discover the Swiss Shepherd: temperament, exercise needs, and the best toys for this intelligent, gentle white shepherd breed.',
    authorId: 'john-smith',
    publishedAt: '2025-02-18',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&q=80',
    imageAlt: 'White Swiss Shepherd dog',
    tags: ['Swiss Shepherd', 'White Swiss Shepherd', 'Breeds', 'Training'],
    content: `
      <p>The Swiss Shepherd, or White Swiss Shepherd Dog (Berger Blanc Suisse), is a versatile, intelligent breed closely related to the German Shepherd. Known for their white coat and gentle, loyal nature.</p>
      <h2>Breed Characteristics</h2>
      <p>Swiss Shepherds are calm, attentive, and bond strongly with their families. They are often less driven than working-line GSDs but still need regular physical and mental exercise. They excel in obedience, agility, and as therapy or family dogs.</p>
      <h2>Activity and Training</h2>
      <p>They thrive with daily walks, fetch, and training sessions. Puzzle toys and treat-dispensing toys keep them mentally stimulated. Strong chewers benefit from durable rubber and rope toys.</p>
      <h2>Toy Recommendations</h2>
      <p>Invest in tough rubber toys, rope tugs, and Kong-style puzzles. Fetch toys and frisbees suit their love of running. Choose sizes appropriate for a medium to large dog.</p>
    `,
    readingTimeMinutes: 6,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'kong-classic', 'rubber-chew-ball', 'frisbee-flyer'],
  },
  {
    id: '6',
    slug: 'beagle-guide',
    title: 'Beagle: Breed Guide and Best Toys',
    description: 'Friendly, curious Beagles: temperament, exercise, and toy picks for this scent hound.',
    authorId: 'jane-doe',
    publishedAt: '2025-02-22',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&q=80',
    imageAlt: 'Beagle dog',
    tags: ['Beagle', 'Breeds', 'Care'],
    content: `<p>Beagles are merry, curious scent hounds that love to follow their noses. They're friendly with people and other dogs and need plenty of exercise and mental stimulation.</p><h2>Best Toys</h2><p>Fetch toys, puzzle toys, and scent games suit Beagles. Durable rubber and rope toys hold up to play.</p>`,
    readingTimeMinutes: 4,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['rubber-chew-ball', 'kong-classic', 'frisbee-flyer'],
  },
  {
    id: '7',
    slug: 'bulldog-guide',
    title: 'Bulldog: Care and Toy Recommendations',
    description: 'Calm, loyal Bulldogs: health considerations and the best toys for this brachycephalic breed.',
    authorId: 'john-smith',
    publishedAt: '2025-02-25',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
    imageAlt: 'Bulldog',
    tags: ['Bulldog', 'Breeds', 'Care'],
    content: `<p>Bulldogs are calm, loyal, and often stubborn. They need moderate exercise and care in hot weather. Choose toys that don't require heavy breathing or long runs.</p><h2>Best Toys</h2><p>Soft plush, moderate chew toys, and puzzle toys are ideal. Avoid overly intense fetch in heat.</p>`,
    readingTimeMinutes: 4,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['squeaky-plush-bone', 'kong-classic'],
  },
  {
    id: '8',
    slug: 'poodle-guide',
    title: 'Poodle: Standard, Miniature & Toy – Care and Toys',
    description: 'Intelligent Poodles: grooming, temperament, and toy recommendations for all sizes.',
    authorId: 'jane-doe',
    publishedAt: '2025-03-01',
    image: 'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=800&q=80',
    imageAlt: 'Poodle dog',
    tags: ['Poodle', 'Breeds', 'Care'],
    content: `<p>Poodles are highly intelligent and athletic. They come in standard, miniature, and toy sizes. All need mental stimulation and regular grooming.</p><h2>Best Toys</h2><p>Puzzle toys, fetch, and chew toys suit Poodles. Size toys to your Poodle—toy breeds need smaller options.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['kong-classic', 'frisbee-flyer', 'squeaky-plush-bone'],
  },
  {
    id: '9',
    slug: 'dachshund-guide',
    title: 'Dachshund: Breed Guide and Best Toys',
    description: 'Bold little Dachshunds: personality, back care, and toy picks for short legs.',
    authorId: 'john-smith',
    publishedAt: '2025-03-05',
    image: 'https://images.unsplash.com/photo-1589941024233-ec8f542c5f7e?w=800&q=80',
    imageAlt: 'Dachshund dog',
    tags: ['Dachshund', 'Breeds', 'Care'],
    content: `<p>Dachshunds are bold, curious, and loyal. Their long backs need care—avoid jumping and choose activities that don't strain the spine.</p><h2>Best Toys</h2><p>Small to medium plush, rubber toys, and puzzle toys. Nothing too high to jump for.</p>`,
    readingTimeMinutes: 4,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['squeaky-plush-bone', 'kong-classic'],
  },
  {
    id: '10',
    slug: 'siberian-husky-guide',
    title: 'Siberian Husky: Care and Best Toys',
    description: 'Energetic Huskies: exercise needs, temperament, and durable toys for this working breed.',
    authorId: 'jane-doe',
    publishedAt: '2025-03-08',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&q=80',
    imageAlt: 'Siberian Husky dog',
    tags: ['Siberian Husky', 'Breeds', 'Training'],
    content: `<p>Siberian Huskies are high-energy, independent, and need lots of exercise. They're friendly but can be escape artists. Mental and physical stimulation are essential.</p><h2>Best Toys</h2><p>Strong chew toys, rope tugs, and fetch toys. Puzzle and treat-dispensing toys help when they're home alone.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'rubber-chew-ball', 'kong-classic', 'frisbee-flyer'],
  },
  {
    id: '11',
    slug: 'border-collie-guide',
    title: 'Border Collie: Breed Guide and Toys',
    description: 'The ultimate herder: Border Collie temperament, exercise, and toy recommendations.',
    authorId: 'john-smith',
    publishedAt: '2025-03-12',
    image: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=800&q=80',
    imageAlt: 'Border Collie dog',
    tags: ['Border Collie', 'Breeds', 'Training'],
    content: `<p>Border Collies are among the most intelligent and energetic breeds. They need a job and plenty of exercise. Boredom leads to mischief.</p><h2>Best Toys</h2><p>Fetch toys, frisbees, puzzle toys, and agility-style play. Durable rubber and rope for intense chewers.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['frisbee-flyer', 'kong-classic', 'durable-rope-tug', 'rubber-chew-ball'],
  },
  {
    id: '12',
    slug: 'australian-shepherd-guide',
    title: 'Australian Shepherd: Care and Best Toys',
    description: 'Smart, active Aussies: temperament and toy picks for this herding breed.',
    authorId: 'jane-doe',
    publishedAt: '2025-03-15',
    image: 'https://images.unsplash.com/photo-1576206447929-d7c2c4475490?w=800&q=80',
    imageAlt: 'Australian Shepherd dog',
    tags: ['Australian Shepherd', 'Breeds', 'Training'],
    content: `<p>Australian Shepherds are intelligent, loyal, and energetic. They excel at dog sports and need daily mental and physical exercise.</p><h2>Best Toys</h2><p>Fetch, frisbees, puzzle toys, and tug ropes. Tough rubber for heavy chewers.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['frisbee-flyer', 'durable-rope-tug', 'kong-classic'],
  },
  {
    id: '13',
    slug: 'corgi-guide',
    title: 'Corgi (Pembroke Welsh): Breed Guide and Toys',
    description: 'Big personality in a small package: Corgi care and the best toys.',
    authorId: 'john-smith',
    publishedAt: '2025-03-18',
    image: 'https://images.unsplash.com/photo-1611003228941-98852ba62227?w=800&q=80',
    imageAlt: 'Welsh Corgi dog',
    tags: ['Corgi', 'Breeds', 'Care'],
    content: `<p>Pembroke Welsh Corgis are smart, active, and affectionate. They have short legs but plenty of drive. Watch their weight and spine health.</p><h2>Best Toys</h2><p>Moderate chew toys, puzzle toys, and fetch. Size-appropriate balls and plush for indoor play.</p>`,
    readingTimeMinutes: 4,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['kong-classic', 'squeaky-plush-bone', 'rubber-chew-ball'],
  },
  {
    id: '14',
    slug: 'shiba-inu-guide',
    title: 'Shiba Inu: Breed Guide and Best Toys',
    description: 'Independent, clean Shibas: temperament and toy recommendations.',
    authorId: 'jane-doe',
    publishedAt: '2025-03-22',
    image: 'https://images.unsplash.com/photo-1583511655857-f19b0a14a63b?w=800&q=80',
    imageAlt: 'Shiba Inu dog',
    tags: ['Shiba Inu', 'Breeds', 'Care'],
    content: `<p>Shiba Inus are independent, clean, and often cat-like. They can be stubborn and need patient training. They enjoy play on their terms.</p><h2>Best Toys</h2><p>Puzzle toys, chew toys, and fetch. Durable options for moderate chewers; many Shibas are selective about toys.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['kong-classic', 'rubber-chew-ball', 'squeaky-plush-bone'],
  },
  {
    id: '15',
    slug: 'boxer-guide',
    title: 'Boxer: Care and Best Toys',
    description: 'Playful, loyal Boxers: energy levels and durable toy picks.',
    authorId: 'john-smith',
    publishedAt: '2025-03-25',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&q=80',
    imageAlt: 'Boxer dog',
    tags: ['Boxer', 'Breeds', 'Training'],
    content: `<p>Boxers are energetic, loyal, and great with families. They stay puppy-like for years and need regular exercise and play.</p><h2>Best Toys</h2><p>Strong rubber toys, rope tugs, and fetch. Durable options for powerful jaws.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'rubber-chew-ball', 'kong-classic'],
  },
  {
    id: '16',
    slug: 'rottweiler-guide',
    title: 'Rottweiler: Breed Guide and Toys',
    description: 'Confident, loyal Rottweilers: temperament and heavy-duty toy recommendations.',
    authorId: 'jane-doe',
    publishedAt: '2025-03-28',
    image: 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=800&q=80',
    imageAlt: 'Rottweiler dog',
    tags: ['Rottweiler', 'Breeds', 'Training'],
    content: `<p>Rottweilers are confident, calm, and devoted to their families. They need early socialization, training, and durable toys that can take serious chewing.</p><h2>Best Toys</h2><p>Heavy-duty rubber, strong rope tugs, and Kong-style puzzles. Avoid flimsy or small toys.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'kong-classic', 'rubber-chew-ball'],
  },
  {
    id: '17',
    slug: 'doberman-guide',
    title: 'Doberman Pinscher: Care and Best Toys',
    description: 'Loyal, alert Dobermans: temperament and toy picks for this working breed.',
    authorId: 'john-smith',
    publishedAt: '2025-04-01',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
    imageAlt: 'Doberman Pinscher dog',
    tags: ['Doberman', 'Breeds', 'Training'],
    content: `<p>Dobermans are loyal, intelligent, and energetic. They bond closely with their owners and need consistent training and exercise.</p><h2>Best Toys</h2><p>Strong chew toys, tug ropes, and puzzle toys. Durable rubber and rope for power chewers.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'kong-classic', 'rubber-chew-ball'],
  },
  {
    id: '18',
    slug: 'yorkshire-terrier-guide',
    title: 'Yorkshire Terrier: Breed Guide and Toys',
    description: 'Feisty little Yorkies: care, grooming, and small-dog toy picks.',
    authorId: 'jane-doe',
    publishedAt: '2025-04-05',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
    imageAlt: 'Yorkshire Terrier dog',
    tags: ['Yorkshire Terrier', 'Breeds', 'Care'],
    content: `<p>Yorkshire Terriers are small but bold. They have a long, fine coat that needs regular grooming. They enjoy play and companionship.</p><h2>Best Toys</h2><p>Small plush, soft rubber, and puzzle toys. Nothing too heavy or large for tiny mouths.</p>`,
    readingTimeMinutes: 4,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['squeaky-plush-bone', 'kong-classic'],
  },
  {
    id: '19',
    slug: 'chihuahua-guide',
    title: 'Chihuahua: Care and Best Toys',
    description: 'Tiny Chihuahuas: personality, care, and toy recommendations for small dogs.',
    authorId: 'john-smith',
    publishedAt: '2025-04-08',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&q=80',
    imageAlt: 'Chihuahua dog',
    tags: ['Chihuahua', 'Breeds', 'Care'],
    content: `<p>Chihuahuas are tiny, loyal, and often big on attitude. They need socialization to avoid fearfulness. Choose toys sized for very small mouths.</p><h2>Best Toys</h2><p>Small plush, mini rubber toys, and light puzzle toys. Soft options for delicate teeth.</p>`,
    readingTimeMinutes: 4,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['squeaky-plush-bone', 'kong-classic'],
  },
  {
    id: '20',
    slug: 'maltese-guide',
    title: 'Maltese: Breed Guide and Best Toys',
    description: 'Gentle, affectionate Maltese: grooming and toy picks for this toy breed.',
    authorId: 'jane-doe',
    publishedAt: '2025-04-12',
    image: 'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=800&q=80',
    imageAlt: 'Maltese dog',
    tags: ['Maltese', 'Breeds', 'Care'],
    content: `<p>Maltese are gentle, playful, and devoted. Their long white coat needs daily grooming. They enjoy gentle play and cuddling.</p><h2>Best Toys</h2><p>Soft plush, small rubber toys, and light puzzle toys. Gentle on teeth and small enough for toy breeds.</p>`,
    readingTimeMinutes: 4,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['squeaky-plush-bone', 'kong-classic'],
  },
  {
    id: '21',
    slug: 'cavalier-king-charles-spaniel-guide',
    title: 'Cavalier King Charles Spaniel: Care and Toys',
    description: 'Friendly, gentle Cavaliers: temperament and toy recommendations.',
    authorId: 'john-smith',
    publishedAt: '2025-04-15',
    image: 'https://images.unsplash.com/photo-1589941024233-ec8f542c5f7e?w=800&q=80',
    imageAlt: 'Cavalier King Charles Spaniel dog',
    tags: ['Cavalier King Charles Spaniel', 'Breeds', 'Care'],
    content: `<p>Cavaliers are affectionate, gentle, and get along with everyone. They need moderate exercise and enjoy fetch and gentle play.</p><h2>Best Toys</h2><p>Plush, soft rubber, and puzzle toys. Fetch and tug in moderation—they're not heavy chewers.</p>`,
    readingTimeMinutes: 4,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['squeaky-plush-bone', 'kong-classic', 'rubber-chew-ball'],
  },
  {
    id: '22',
    slug: 'cocker-spaniel-guide',
    title: 'Cocker Spaniel: Breed Guide and Best Toys',
    description: 'Merry, soft Cocker Spaniels: care and toy picks.',
    authorId: 'jane-doe',
    publishedAt: '2025-04-18',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&q=80',
    imageAlt: 'Cocker Spaniel dog',
    tags: ['Cocker Spaniel', 'Breeds', 'Care'],
    content: `<p>Cocker Spaniels are merry, affectionate, and eager to please. They need regular grooming and moderate exercise. They love play and companionship.</p><h2>Best Toys</h2><p>Fetch toys, plush, and chew toys. Moderate durability for medium-sized dogs.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['squeaky-plush-bone', 'rubber-chew-ball', 'frisbee-flyer'],
  },
  {
    id: '23',
    slug: 'bernese-mountain-dog-guide',
    title: 'Bernese Mountain Dog: Care and Best Toys',
    description: 'Calm, gentle giants: Berner temperament and durable toy picks.',
    authorId: 'john-smith',
    publishedAt: '2025-04-22',
    image: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&q=80',
    imageAlt: 'Bernese Mountain Dog',
    tags: ['Bernese Mountain Dog', 'Breeds', 'Care'],
    content: `<p>Bernese Mountain Dogs are calm, affectionate, and good with families. They're large but moderate in energy. Durable toys are a must for their size and strength.</p><h2>Best Toys</h2><p>Large rubber toys, strong rope tugs, and Kong-style puzzles. Built for big dogs and moderate chewers.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'kong-classic', 'rubber-chew-ball'],
  },
  {
    id: '24',
    slug: 'great-dane-guide',
    title: 'Great Dane: Breed Guide and Best Toys',
    description: 'Gentle giant Great Danes: care and extra-large toy recommendations.',
    authorId: 'jane-doe',
    publishedAt: '2025-04-25',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&q=80',
    imageAlt: 'Great Dane dog',
    tags: ['Great Dane', 'Breeds', 'Care'],
    content: `<p>Great Danes are gentle, friendly giants. They need space and moderate exercise. Choose toys large enough to be safe—nothing small enough to swallow.</p><h2>Best Toys</h2><p>Extra-large rubber balls, big rope tugs, and Kong-style toys. Durable and size-appropriate for giant breeds.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'rubber-chew-ball', 'kong-classic'],
  },
  {
    id: '25',
    slug: 'akita-guide',
    title: 'Akita: Care and Best Toys',
    description: 'Loyal, dignified Akitas: temperament and durable toy recommendations.',
    authorId: 'john-smith',
    publishedAt: '2025-04-28',
    image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800&q=80',
    imageAlt: 'Akita dog',
    tags: ['Akita', 'Breeds', 'Training'],
    content: `<p>Akitas are loyal, dignified, and strong-willed. They need early socialization and consistent training. They are powerful chewers and need durable toys.</p><h2>Best Toys</h2><p>Heavy-duty rubber, strong rope tugs, and Kong-style puzzles. Nothing flimsy—Akitas can destroy weak toys quickly.</p>`,
    readingTimeMinutes: 5,
    timesRead: 156,
    locale: 'en',
    recommendedProductSlugs: ['durable-rope-tug', 'kong-classic', 'rubber-chew-ball'],
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

export function getAllSlugs(): string[] {
  return articles.map((a) => a.slug)
}

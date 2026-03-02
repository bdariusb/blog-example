export interface Author {
  id: string
  name: string
  avatar: string
  bio: string
  url?: string
}

export const authors: Author[] = [
  {
    id: 'jane-doe',
    name: 'Jane Doe',
    avatar: 'https://i.pravatar.cc/96?img=1',
    bio: 'Dog lover and pet care writer. Specializes in breed guides and finding the best toys for every pup.',
    url: '#',
  },
  {
    id: 'john-smith',
    name: 'John Smith',
    avatar: 'https://i.pravatar.cc/96?img=12',
    bio: 'Certified dog trainer and breed enthusiast. Writes about behavior, training, and toy safety.',
    url: '#',
  },
]

export function getAuthorById(id: string): Author | undefined {
  return authors.find((a) => a.id === id)
}

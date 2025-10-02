import { PortableTextBlock } from '@portabletext/react'
import { SanityImageSource } from '@sanity/image-url/lib/types/types'

export interface Post {
  _id: string
  title: string
  slug: {
    current: string
  }
  excerpt?: string
  publishedAt: string
  mainImage?: {
    asset: SanityImageSource
    alt?: string
  }
  body?: PortableTextBlock[]
  author?: Author
  categories?: Category[]
}

export interface Author {
  _id?: string
  name: string
  slug?: {
    current: string
  }
  image?: SanityImageSource
  bio?: PortableTextBlock[]
}

export interface Category {
  _id: string
  title: string
  slug: {
    current: string
  }
  description?: string
}

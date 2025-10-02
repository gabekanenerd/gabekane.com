import { PortableTextBlock } from '@portabletext/react'
import { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { Category } from './sanity'

export interface Project {
  _id: string
  title: string
  slug: {
    current: string
  }
  excerpt?: string
  mainImage?: {
    asset: SanityImageSource
    alt?: string
  }
  gallery?: Array<{
    asset: SanityImageSource
    alt?: string
  }>
  description?: PortableTextBlock[]
  technologies?: string[]
  projectUrl?: string
  githubUrl?: string
  featured?: boolean
  completedAt?: string
  categories?: Category[]
}

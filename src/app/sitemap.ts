import { MetadataRoute } from 'next'
import { sanityFetch } from '@/lib/sanity/fetch'
import { postSlugsQuery } from '@/lib/sanity/queries'
import { projectSlugsQuery } from '@/lib/sanity/projectQueries'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://gabekane.com'

  // Get all blog post slugs and project slugs
  const [postSlugs, projectSlugs] = await Promise.all([
    sanityFetch<string[]>({
      query: postSlugsQuery,
      tags: ['post'],
    }),
    sanityFetch<string[]>({
      query: projectSlugsQuery,
      tags: ['project'],
    }),
  ])

  // Generate blog post URLs
  const blogPosts = postSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  // Generate project URLs
  const projects = projectSlugs.map((slug) => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
  ]

  return [...staticPages, ...blogPosts, ...projects]
}

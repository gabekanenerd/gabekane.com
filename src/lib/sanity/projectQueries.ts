import { groq } from 'next-sanity'

// Get all projects
export const projectsQuery = groq`
  *[_type == "project"] | order(completedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage {
      asset->,
      alt
    },
    technologies,
    projectUrl,
    githubUrl,
    featured,
    completedAt,
    categories[]->{
      title,
      slug
    }
  }
`

// Get featured projects
export const featuredProjectsQuery = groq`
  *[_type == "project" && featured == true] | order(completedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage {
      asset->,
      alt
    },
    technologies,
    projectUrl,
    completedAt
  }
`

// Get a single project by slug
export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    mainImage {
      asset->,
      alt
    },
    gallery[] {
      asset->,
      alt
    },
    description,
    technologies,
    projectUrl,
    githubUrl,
    completedAt,
    categories[]->{
      title,
      slug,
      description
    }
  }
`

// Get all project slugs for static generation
export const projectSlugsQuery = groq`
  *[_type == "project" && defined(slug.current)][].slug.current
`

import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import ImageGallery from '@/components/ui/ImageGallery'
import { sanityFetch } from '@/lib/sanity/fetch'
import { projectBySlugQuery, projectSlugsQuery } from '@/lib/sanity/projectQueries'
import { Project } from '@/types/project'
import { urlForImage } from '../../../../sanity/lib/image'
import { PortableText } from '@portabletext/react'
import Image from 'next/image'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({
    query: projectSlugsQuery,
    tags: ['project'],
  })

  return slugs.map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await sanityFetch<Project>({
    query: projectBySlugQuery,
    params: { slug },
    tags: ['project'],
  })

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  const imageUrl = project.mainImage
    ? urlForImage(project.mainImage)?.width(1200).height(630).url()
    : '/og-image.jpg'

  return {
    title: project.title,
    description: project.excerpt || `View ${project.title} - A project by Gabe Kane`,
    openGraph: {
      title: project.title,
      description: project.excerpt || '',
      type: 'website',
      images: [
        {
          url: imageUrl || '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: project.mainImage?.alt || project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.excerpt || '',
      images: [imageUrl || '/og-image.jpg'],
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = await sanityFetch<Project>({
    query: projectBySlugQuery,
    params: { slug },
    tags: ['project'],
  })

  if (!project) {
    notFound()
  }

  const imageUrl = project.mainImage
    ? urlForImage(project.mainImage)?.width(1200).height(630).url()
    : undefined

  const galleryImages = project.gallery?.map((img) => ({
    src: urlForImage(img)?.width(800).height(600).url() || '',
    alt: img.alt || project.title,
  })) || []

  return (
    <Layout>
      <article className="py-20">
        <Container size="lg">
          {/* Header */}
          <header className="mb-12">
            <div className="mb-6">
              {project.categories && project.categories.length > 0 && (
                <span className="text-primary font-medium text-sm uppercase tracking-wider">
                  {project.categories[0].title}
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {project.title}
            </h1>
            {project.completedAt && (
              <p className="text-gray-dark mb-6">
                Completed: {new Date(project.completedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                })}
              </p>
            )}
            <div className="flex gap-4 flex-wrap">
              {project.projectUrl && (
                <Button href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                  View Live Project
                </Button>
              )}
              {project.githubUrl && (
                <Button href={project.githubUrl} variant="outline" target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </Button>
              )}
            </div>
          </header>

          {/* Featured Image */}
          {imageUrl && (
            <div className="relative w-full h-96 mb-12 rounded-lg overflow-hidden">
              <Image
                src={imageUrl}
                alt={project.mainImage?.alt || project.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Excerpt */}
              {project.excerpt && (
                <div className="text-xl text-gray-dark mb-12 pb-12 border-b border-gray/30">
                  {project.excerpt}
                </div>
              )}

              {/* Description */}
              {project.description && (
                <div className="prose prose-lg max-w-none mb-12">
                  <PortableText value={project.description} />
                </div>
              )}

              {/* Image Gallery */}
              {galleryImages.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold mb-6">Gallery</h2>
                  <ImageGallery images={galleryImages} columns={3} />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                {/* Technologies */}
                {project.technologies && project.technologies.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-light rounded-full text-sm text-gray-dark"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Links */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Links</h3>
                  <div className="space-y-3">
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:underline"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Live Project
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:underline"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </article>
    </Layout>
  )
}

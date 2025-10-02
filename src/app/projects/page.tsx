import { Metadata } from 'next'
import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'
import Card from '@/components/ui/Card'
import { sanityFetch } from '@/lib/sanity/fetch'
import { projectsQuery } from '@/lib/sanity/projectQueries'
import { Project } from '@/types/project'
import { urlForImage } from '../../../sanity/lib/image'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A showcase of my recent projects and work.',
}

export default async function Projects() {
  const projects = await sanityFetch<Project[]>({
    query: projectsQuery,
    tags: ['project'],
  })

  return (
    <Layout>
      <section className="py-20">
        <Container>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Projects</h1>
            <p className="text-xl text-gray-dark max-w-2xl mx-auto">
              A collection of my recent work and side projects.
            </p>
          </div>

          {projects && projects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <Card
                  key={project._id}
                  title={project.title}
                  excerpt={project.excerpt}
                  image={
                    project.mainImage
                      ? urlForImage(project.mainImage)?.width(600).height(400).url()
                      : undefined
                  }
                  imageAlt={project.mainImage?.alt || project.title}
                  href={`/projects/${project.slug.current}`}
                  date={
                    project.completedAt
                      ? new Date(project.completedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                        })
                      : undefined
                  }
                  category={project.categories?.[0]?.title}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray">
                No projects yet. Check back soon to see what I&apos;m working on!
              </p>
            </div>
          )}
        </Container>
      </section>
    </Layout>
  )
}

import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { sanityFetch } from '@/lib/sanity/fetch'
import { recentPostsQuery } from '@/lib/sanity/queries'
import { Post } from '@/types/sanity'
import { urlForImage } from '../../sanity/lib/image'

export default async function Home() {
  const recentPosts = await sanityFetch<Post[]>({
    query: recentPostsQuery,
    params: { limit: 3 },
    tags: ['post'],
  })

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-light to-white py-20 md:py-32">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Hi, I&apos;m <span className="text-primary">Gabe Kane</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-dark mb-8">
              Developer, Writer, and Creator
            </p>
            <p className="text-lg text-gray mb-12 max-w-2xl mx-auto">
              I build things for the web and share what I learn along the way.
              Welcome to my corner of the internet.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button href="/about" size="lg">
                Learn More About Me
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Get In Touch
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Content Section */}
      <section className="py-20">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Latest Posts
          </h2>
          {recentPosts && recentPosts.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {recentPosts.map((post) => (
                  <Card
                    key={post._id}
                    title={post.title}
                    excerpt={post.excerpt}
                    image={
                      post.mainImage
                        ? urlForImage(post.mainImage)?.width(600).height(400).url()
                        : undefined
                    }
                    imageAlt={post.mainImage?.alt || post.title}
                    href={`/blog/${post.slug.current}`}
                    date={new Date(post.publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                    author={post.author?.name}
                  />
                ))}
              </div>
              <div className="text-center">
                <Button href="/blog" variant="secondary">
                  View All Posts
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center text-gray">
              <p className="mb-8">No posts yet. Check back soon!</p>
              <Button href="/blog" variant="secondary">
                View All Posts
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <Container>
          <div className="text-center text-white max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let&apos;s Work Together
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Have a project in mind? I&apos;d love to hear about it.
            </p>
            <Button href="/contact" variant="secondary" size="lg">
              Start a Conversation
            </Button>
          </div>
        </Container>
      </section>
    </Layout>
  )
}

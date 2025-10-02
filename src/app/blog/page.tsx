import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'
import Card from '@/components/ui/Card'
import { sanityFetch } from '@/lib/sanity/fetch'
import { postsQuery } from '@/lib/sanity/queries'
import { Post } from '@/types/sanity'
import { urlForImage } from '../../../sanity/lib/image'

export default async function Blog() {
  const posts = await sanityFetch<Post[]>({
    query: postsQuery,
    tags: ['post'],
  })

  return (
    <Layout>
      <section className="py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Blog</h1>
          <p className="text-xl text-gray-dark mb-12">
            Thoughts, stories, and ideas.
          </p>

          {posts && posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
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
                  category={post.categories?.[0]?.title}
                  author={post.author?.name}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray">
                No posts yet. Start creating content in your Sanity Studio!
              </p>
            </div>
          )}
        </Container>
      </section>
    </Layout>
  )
}

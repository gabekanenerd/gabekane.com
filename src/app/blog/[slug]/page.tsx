import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'
import { sanityFetch } from '@/lib/sanity/fetch'
import { postBySlugQuery, postSlugsQuery } from '@/lib/sanity/queries'
import { Post } from '@/types/sanity'
import { urlForImage } from '../../../../sanity/lib/image'
import { PortableText } from '@portabletext/react'
import Image from 'next/image'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({
    query: postSlugsQuery,
    tags: ['post'],
  })

  return slugs.map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await sanityFetch<Post>({
    query: postBySlugQuery,
    params: { slug },
    tags: ['post'],
  })

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  const imageUrl = post.mainImage
    ? urlForImage(post.mainImage)?.width(1200).height(630).url()
    : '/og-image.jpg'

  return {
    title: post.title,
    description: post.excerpt || `Read ${post.title} by ${post.author?.name || 'Gabe Kane'}`,
    openGraph: {
      title: post.title,
      description: post.excerpt || '',
      type: 'article',
      publishedTime: post.publishedAt,
      authors: post.author?.name ? [post.author.name] : undefined,
      images: [
        {
          url: imageUrl || '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: post.mainImage?.alt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt || '',
      images: [imageUrl || '/og-image.jpg'],
    },
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await sanityFetch<Post>({
    query: postBySlugQuery,
    params: { slug },
    tags: ['post'],
  })

  if (!post) {
    notFound()
  }

  const imageUrl = post.mainImage
    ? urlForImage(post.mainImage)?.width(1200).height(630).url()
    : undefined

  return (
    <Layout>
      <article className="py-20">
        <Container size="md">
          {/* Header */}
          <header className="mb-12">
            <div className="mb-6">
              {post.categories && post.categories.length > 0 && (
                <span className="text-primary font-medium text-sm uppercase tracking-wider">
                  {post.categories[0].title}
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-gray-dark">
              {post.author && (
                <span>By {post.author.name}</span>
              )}
              <span>•</span>
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
          </header>

          {/* Featured Image */}
          {imageUrl && (
            <div className="relative w-full h-96 mb-12 rounded-lg overflow-hidden">
              <Image
                src={imageUrl}
                alt={post.mainImage?.alt || post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Excerpt */}
          {post.excerpt && (
            <div className="text-xl text-gray-dark mb-12 pb-12 border-b border-gray/30">
              {post.excerpt}
            </div>
          )}

          {/* Body */}
          {post.body && (
            <div className="prose prose-lg max-w-none">
              <PortableText value={post.body} />
            </div>
          )}

          {/* Author Bio */}
          {post.author?.bio && (
            <div className="mt-16 pt-12 border-t border-gray/30">
              <h3 className="text-2xl font-bold mb-4">About the Author</h3>
              <div className="flex gap-6 items-start">
                {post.author.image && (
                  <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={urlForImage(post.author.image)?.width(80).height(80).url() || ''}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="font-bold text-lg mb-2">{post.author.name}</p>
                  <div className="text-gray prose">
                    <PortableText value={post.author.bio} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </article>
    </Layout>
  )
}

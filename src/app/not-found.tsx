import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <Layout>
      <section className="py-20">
        <Container size="md">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-4">404</h1>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Page Not Found
            </h2>
            <p className="text-xl text-gray-dark mb-8">
              Sorry, we couldn&apos;t find the page you&apos;re looking for.
            </p>
            <div className="flex gap-4 justify-center">
              <Button href="/">Go Home</Button>
              <Button href="/blog" variant="outline">
                View Blog
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  )
}

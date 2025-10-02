import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'

export default function Loading() {
  return (
    <Layout>
      <section className="py-20">
        <Container>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
              <p className="mt-4 text-gray">Loading...</p>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  )
}

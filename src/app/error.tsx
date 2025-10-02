'use client'

import { useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <Layout>
      <section className="py-20">
        <Container size="md">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Something went wrong!
            </h1>
            <p className="text-xl text-gray-dark mb-8">
              We encountered an error while loading this page.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={reset}>Try Again</Button>
              <Button href="/" variant="outline">
                Go Home
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  )
}

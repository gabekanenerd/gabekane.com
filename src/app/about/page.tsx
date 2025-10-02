import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'

export default function About() {
  return (
    <Layout>
      <section className="py-20">
        <Container size="md">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">About Me</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-dark mb-6">
              Welcome! I&apos;m Gabe Kane, a developer passionate about building great web experiences.
            </p>
            <p className="text-gray mb-6">
              This is your about page. Share your story, your background, and what drives you.
              Talk about your experience, your skills, and what makes you unique.
            </p>
            <p className="text-gray mb-6">
              You can customize this content through your Sanity CMS or by editing this page directly.
            </p>
          </div>
        </Container>
      </section>
    </Layout>
  )
}

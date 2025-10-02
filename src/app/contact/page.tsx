import Layout from '@/components/layout/Layout'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'

export default function Contact() {
  return (
    <Layout>
      <section className="py-20">
        <Container size="md">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Get In Touch</h1>
          <p className="text-xl text-gray-dark mb-12">
            I&apos;d love to hear from you. Let&apos;s start a conversation.
          </p>

          <form className="space-y-6">
            <Input
              type="text"
              id="name"
              name="name"
              label="Name"
              placeholder="Your name"
            />

            <Input
              type="email"
              id="email"
              name="email"
              label="Email"
              placeholder="your@email.com"
            />

            <Textarea
              id="message"
              name="message"
              label="Message"
              rows={6}
              placeholder="Your message..."
            />

            <Button type="submit" size="lg">
              Send Message
            </Button>
          </form>
        </Container>
      </section>
    </Layout>
  )
}

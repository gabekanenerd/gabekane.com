import React from 'react'
import Container from './Container'
import Button from './Button'

interface HeroProps {
  title: string
  subtitle?: string
  description?: string
  primaryCTA?: {
    text: string
    href: string
  }
  secondaryCTA?: {
    text: string
    href: string
  }
  variant?: 'centered' | 'split'
  backgroundImage?: string
  className?: string
}

export default function Hero({
  title,
  subtitle,
  description,
  primaryCTA,
  secondaryCTA,
  variant = 'centered',
  backgroundImage,
  className = '',
}: HeroProps) {
  const backgroundStyle = backgroundImage
    ? {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {}

  if (variant === 'centered') {
    return (
      <section
        className={`bg-gradient-to-b from-gray-light to-white py-20 md:py-32 ${className}`}
        style={backgroundStyle}
      >
        <Container>
          <div className={`text-center max-w-4xl mx-auto ${backgroundImage ? 'text-white' : ''}`}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              {title}
            </h1>
            {subtitle && (
              <p className={`text-xl md:text-2xl mb-8 ${backgroundImage ? 'text-white/90' : 'text-gray-dark'}`}>
                {subtitle}
              </p>
            )}
            {description && (
              <p className={`text-lg mb-12 max-w-2xl mx-auto ${backgroundImage ? 'text-white/80' : 'text-gray'}`}>
                {description}
              </p>
            )}
            {(primaryCTA || secondaryCTA) && (
              <div className="flex gap-4 justify-center flex-wrap">
                {primaryCTA && (
                  <Button href={primaryCTA.href} size="lg">
                    {primaryCTA.text}
                  </Button>
                )}
                {secondaryCTA && (
                  <Button href={secondaryCTA.href} variant="outline" size="lg">
                    {secondaryCTA.text}
                  </Button>
                )}
              </div>
            )}
          </div>
        </Container>
      </section>
    )
  }

  // Split variant - text on left, image/content on right
  return (
    <section className={`py-20 md:py-32 ${className}`} style={backgroundStyle}>
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={backgroundImage ? 'text-white' : ''}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {title}
            </h1>
            {subtitle && (
              <p className={`text-xl md:text-2xl mb-6 ${backgroundImage ? 'text-white/90' : 'text-gray-dark'}`}>
                {subtitle}
              </p>
            )}
            {description && (
              <p className={`text-lg mb-8 ${backgroundImage ? 'text-white/80' : 'text-gray'}`}>
                {description}
              </p>
            )}
            {(primaryCTA || secondaryCTA) && (
              <div className="flex gap-4 flex-wrap">
                {primaryCTA && (
                  <Button href={primaryCTA.href} size="lg">
                    {primaryCTA.text}
                  </Button>
                )}
                {secondaryCTA && (
                  <Button href={secondaryCTA.href} variant="outline" size="lg">
                    {secondaryCTA.text}
                  </Button>
                )}
              </div>
            )}
          </div>
          <div className="relative h-64 md:h-96 bg-gray-light rounded-lg">
            {/* Placeholder for image or content */}
          </div>
        </div>
      </Container>
    </section>
  )
}

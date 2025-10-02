import React from 'react'
import Container from './Container'

interface SectionProps {
  children: React.ReactNode
  background?: 'white' | 'gray' | 'primary' | 'dark'
  className?: string
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  noPadding?: boolean
}

export default function Section({
  children,
  background = 'white',
  className = '',
  containerSize = 'lg',
  noPadding = false,
}: SectionProps) {
  const backgroundStyles = {
    white: 'bg-white',
    gray: 'bg-gray-light',
    primary: 'bg-primary text-white',
    dark: 'bg-accent text-white',
  }

  const paddingStyles = noPadding ? '' : 'py-16 md:py-20'

  return (
    <section className={`${backgroundStyles[background]} ${paddingStyles} ${className}`}>
      <Container size={containerSize}>{children}</Container>
    </section>
  )
}

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface CardProps {
  title: string
  excerpt?: string
  image?: string
  imageAlt?: string
  href?: string
  date?: string
  category?: string
  author?: string
  variant?: 'default' | 'horizontal' | 'minimal'
  className?: string
}

export default function Card({
  title,
  excerpt,
  image,
  imageAlt = '',
  href,
  date,
  category,
  author,
  variant = 'default',
  className = '',
}: CardProps) {
  const content = (
    <>
      {image && variant !== 'minimal' && (
        <div className="relative w-full h-48 overflow-hidden rounded-t-lg">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      <div className={variant === 'horizontal' ? 'flex-1' : 'p-6'}>
        {(category || date) && (
          <div className="flex items-center gap-2 mb-3 text-sm">
            {category && (
              <span className="text-primary font-medium">{category}</span>
            )}
            {category && date && <span className="text-gray">•</span>}
            {date && <span className="text-gray">{date}</span>}
          </div>
        )}
        <h3 className={`font-bold mb-3 ${variant === 'minimal' ? 'text-xl' : 'text-2xl'} hover:text-primary transition-colors`}>
          {title}
        </h3>
        {excerpt && (
          <p className="text-gray mb-4 line-clamp-3">{excerpt}</p>
        )}
        {author && (
          <p className="text-sm text-gray-dark">By {author}</p>
        )}
      </div>
    </>
  )

  const baseClasses = 'bg-white rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-lg'

  if (variant === 'horizontal') {
    return href ? (
      <Link
        href={href}
        className={`${baseClasses} flex gap-6 ${className}`}
      >
        {image && (
          <div className="relative w-64 h-48 flex-shrink-0">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-cover"
            />
          </div>
        )}
        {content}
      </Link>
    ) : (
      <div className={`${baseClasses} flex gap-6 ${className}`}>
        {content}
      </div>
    )
  }

  if (variant === 'minimal') {
    return href ? (
      <Link href={href} className={`block ${className}`}>
        {content}
      </Link>
    ) : (
      <div className={className}>{content}</div>
    )
  }

  return href ? (
    <Link href={href} className={`${baseClasses} block ${className}`}>
      {content}
    </Link>
  ) : (
    <div className={`${baseClasses} ${className}`}>{content}</div>
  )
}

'use client'

import NextImage from 'next/image'

interface ImageSlotProps {
  src?: string
  placeholder?: string
  className?: string
  contain?: boolean
  priority?: boolean
}

export default function ImageSlot({ src, placeholder, className = '', contain = false, priority = false }: ImageSlotProps) {
  if (src) {
    return (
      <NextImage
        src={src}
        alt={placeholder ?? ''}
        fill
        priority={priority}
        className={className}
        style={{ objectFit: contain ? 'contain' : 'cover' }}
        sizes="100vw"
      />
    )
  }
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center bg-sand ${className}`}
      aria-hidden="true"
    >
      {placeholder && (
        <span
          className="text-center text-sm text-bronze px-4 leading-relaxed"
          style={{ fontFamily: 'var(--font-lato)' }}
        >
          {placeholder}
        </span>
      )}
    </div>
  )
}

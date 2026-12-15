'use client'

interface ImageSlotProps {
  src?: string
  placeholder?: string
  className?: string
  contain?: boolean
  priority?: boolean
}

export default function ImageSlot({ src, placeholder, className = '', contain = false }: ImageSlotProps) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={placeholder ?? ''}
        className={className}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: contain ? 'contain' : 'cover' }}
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

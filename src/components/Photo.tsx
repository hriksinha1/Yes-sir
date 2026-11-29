import type { CSSProperties } from 'react'
import { photoFallback, photoSrcSet, type Photo as PhotoData } from '../data/images'

interface PhotoProps {
  photo: PhotoData
  /** The `sizes` attribute: how wide the frame is at each breakpoint. */
  sizes: string
  className?: string
  /** The LCP image loads eagerly with high priority; everything else is lazy. */
  priority?: boolean
  /** Decorative duplicates pass an empty alt. */
  decorative?: boolean
}

export function Photo({ photo, sizes, className, priority = false, decorative = false }: PhotoProps) {
  const style = { '--focus': photo.focus } as CSSProperties
  return (
    <img
      className={['photo', className].filter(Boolean).join(' ')}
      src={photoFallback(photo)}
      srcSet={photoSrcSet(photo)}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={decorative ? '' : photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={style}
    />
  )
}

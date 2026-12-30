import { media, mediaUrl, type MediaName } from '@/data/media'

type PhotoProps = {
  name: MediaName
  alt: string
  sizes?: string
  className?: string
  /** Set for the image at the top of a page. */
  priority?: boolean
}

/** Responsive image served from public/media at the closest available width. */
export function Photo({
  name,
  alt,
  sizes = '(min-width: 900px) 50vw, 100vw',
  className,
  priority = false,
}: PhotoProps) {
  const { w, h, widths } = media[name]
  return (
    <img
      src={mediaUrl(name)}
      srcSet={widths.map((x) => `${mediaUrl(name, x)} ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  )
}

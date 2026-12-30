import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useRef, useState } from 'react'
import type { GalleryPhoto } from '@/data/media'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

type GalleryProps = {
  photos: GalleryPhoto[]
  /** `mosaic` crops to tiles; `full` keeps each photo's own proportions. */
  layout: 'mosaic' | 'full'
}

export function Gallery({ photos, layout }: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const photo = photos[index]

  const step = (by: number) =>
    setIndex((i) => (i + by + photos.length) % photos.length)

  return (
    <>
      <ul className={`gallery gallery-${layout}`}>
        {photos.map(({ name, alt }, i) => (
          <Reveal as="li" key={name} delay={(i % 4) * 70}>
            <button
              type="button"
              aria-label={`Enlarge photo: ${alt}`}
              onClick={() => {
                setIndex(i)
                dialog.current?.showModal()
              }}
            >
              <Photo
                name={name}
                alt={alt}
                sizes="(min-width: 900px) 25vw, 50vw"
              />
            </button>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <figure>
          <Photo
            key={photo.name}
            name={photo.name}
            alt={photo.alt}
            sizes="90vw"
          />
          <figcaption aria-live="polite">
            {photo.alt} ({index + 1} of {photos.length})
          </figcaption>
        </figure>
        <button
          type="button"
          className="lightbox-close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X aria-hidden="true" />
        </button>
        <button
          type="button"
          className="lightbox-prev"
          aria-label="Previous photo"
          onClick={() => step(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="lightbox-next"
          aria-label="Next photo"
          onClick={() => step(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </dialog>
    </>
  )
}

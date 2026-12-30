import { Play } from 'lucide-react'
import { useState } from 'react'
import type { MediaName } from '@/data/media'
import { Photo } from './Photo'

type VideoPlayerProps = {
  src: string
  poster: MediaName
  title: string
}

/** Shows the poster first and only downloads the video once play is pressed. */
export function VideoPlayer({ src, poster, title }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="video-frame">
      {playing ? (
        <video src={src} controls autoPlay playsInline aria-label={title} />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
        >
          <Photo
            name={poster}
            alt=""
            sizes="(min-width: 1280px) 1200px, 100vw"
          />
          <span className="play-badge" aria-hidden="true">
            <Play />
          </span>
        </button>
      )}
    </div>
  )
}

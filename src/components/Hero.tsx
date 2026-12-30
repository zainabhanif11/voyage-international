import { Link } from '@tanstack/react-router'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { company } from '@/data/company'
import { Photo } from './Photo'

const SLIDE_MS = 9000

const slides = [
  { label: 'Voyage International' },
  { label: 'Shipping & Logistics' },
  { label: 'Air & Sea Charter Handling' },
]

/** The original three-slide banner: brand video, shipping and charter. */
export function Hero() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [loadVideo, setLoadVideo] = useState(false)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean }
    }
    if (reduced) return
    setPlaying(true)
    if (!connection?.saveData) setLoadVideo(true)
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % slides.length),
      SLIDE_MS,
    )
    return () => window.clearTimeout(timer)
  }, [playing, active])

  useEffect(() => {
    const element = video.current
    if (!element) return
    element.muted = true
    if (playing && active === 0) element.play().catch(() => undefined)
    else element.pause()
  }, [playing, active, loadVideo])

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-media" aria-hidden="true">
        <div data-active={active === 0 || undefined}>
          <Photo name="hero-poster" alt="" sizes="100vw" priority />
          {loadVideo && (
            <video
              ref={video}
              src="/videos/voyage.mp4"
              muted
              loop
              playsInline
            />
          )}
        </div>
        <div data-active={active === 1 || undefined}>
          <Photo name="container-port-sunset" alt="" sizes="100vw" />
        </div>
        <div data-active={active === 2 || undefined}>
          <Photo name="aircraft" alt="" sizes="100vw" />
        </div>
      </div>

      <div className="container hero-inner">
        <div className="hero-slides">
          <div
            className="hero-slide"
            data-active={active === 0 || undefined}
            inert={active !== 0}
          >
            <h1>
              Moving Business Forward{' '}
              <span>Across Borders, Across Continents.</span>
            </h1>
            <p>
              Sea, air, road, and rail freight from {company.name}, founded in
              Karachi in 2012.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="button button-accent">
                Our services <ArrowRight aria-hidden="true" />
              </Link>
              <Link to="/contact" className="button button-ghost">
                Free consultation
              </Link>
            </div>
          </div>

          <div
            className="hero-slide"
            data-active={active === 1 || undefined}
            inert={active !== 1}
          >
            <p className="hero-title">Shipping &amp; Logistics</p>
            <div className="hero-actions">
              <Link to="/shipping-logistics" className="button button-accent">
                Discover more <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="hero-slide"
            data-active={active === 2 || undefined}
            inert={active !== 2}
          >
            <p className="hero-title">Air &amp; Sea Charter Handling</p>
            <div className="hero-actions">
              <Link to="/air-and-sea-charter" className="button button-accent">
                Discover more <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-controls">
          <button
            type="button"
            className="hero-pause"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          >
            {playing ? (
              <Pause aria-hidden="true" />
            ) : (
              <Play aria-hidden="true" />
            )}
          </button>
          {slides.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              className="hero-tab"
              aria-current={active === i}
              data-running={(playing && active === i) || undefined}
              onClick={() => setActive(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

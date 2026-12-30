import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { MediaName } from '@/data/media'
import { Photo } from './Photo'

type PageHeroProps = {
  title: string
  image: MediaName
  lead?: ReactNode
  parent?: { to: '/services' | '/news-events'; label: string }
}

export function PageHero({ title, image, lead, parent }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-media" aria-hidden="true">
        <Photo
          name={image}
          alt=""
          sizes="(min-width: 900px) 60vw, 100vw"
          priority
        />
      </div>
      <div className="container page-hero-inner">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link to="/">Home</Link>
          {parent && (
            <>
              <span aria-hidden="true">/</span>
              <Link to={parent.to}>{parent.label}</Link>
            </>
          )}
        </nav>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </section>
  )
}

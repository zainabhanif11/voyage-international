import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { phoneLines } from '@/data/company'
import type { MediaName } from '@/data/media'
import { divisions } from '@/data/services'
import { CallBand } from './CallBand'
import { PageHero } from './PageHero'

type ServiceLayoutProps = {
  title: string
  image: MediaName
  lead?: ReactNode
  children: ReactNode
}

/** Shared frame for every service page: banner, side navigation and contacts. */
export function ServiceLayout({
  title,
  image,
  lead,
  children,
}: ServiceLayoutProps) {
  return (
    <>
      <PageHero
        title={title}
        image={image}
        lead={lead}
        parent={{ to: '/services', label: 'Services' }}
      />
      <div className="container service-layout">
        <div className="service-content">{children}</div>
        <aside className="service-aside">
          <nav aria-label="All services">
            <ul>
              {divisions.map(({ to, title: label, icon: Icon }) => (
                <li key={to}>
                  <Link to={to}>
                    <Icon aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="aside-contact">
            <h2>Contact with our professionals</h2>
            <ul>
              {phoneLines.map((line) => (
                <li key={line.display}>
                  <a href={line.href}>{line.display}</a>
                  <span>
                    {line.region}
                    {line.whatsapp && ', WhatsApp'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <CallBand />
    </>
  )
}

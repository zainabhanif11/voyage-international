import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Check } from 'lucide-react'
import { divisions, specialistServices, transportModes } from '@/data/services'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

/** Air, sea and land freight with photography. */
export function TransportModes() {
  return (
    <div className="modes">
      {transportModes.map(({ title, icon: Icon, image, points }, i) => (
        <Reveal as="article" className="mode" key={title} delay={i * 90}>
          <Photo name={image} alt="" />
          <div className="mode-text">
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <ul>
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/** Industry and handling specialities. */
export function SpecialistServices() {
  return (
    <div className="specialists">
      {specialistServices.map(({ title, icon: Icon, points }, i) => (
        <Reveal
          as="article"
          className="specialist"
          key={title}
          delay={(i % 3) * 80}
        >
          <Icon aria-hidden="true" />
          <h3>{title}</h3>
          <ul>
            {points.map((point) => (
              <li key={point}>
                <Check aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  )
}

/** Links to every division page. */
export function DivisionList() {
  return (
    <div className="divisions">
      {divisions.map(({ to, title, icon: Icon, points }, i) => (
        <Reveal key={to} delay={(i % 2) * 80}>
          <Link to={to} className="division">
            <Icon aria-hidden="true" />
            <span className="division-text">
              <strong>{title}</strong>
              {points.length > 0 && (
                <span className="division-points">
                  {points.map((point) => (
                    <span key={point}>{point}</span>
                  ))}
                </span>
              )}
            </span>
            <ArrowUpRight className="division-arrow" aria-hidden="true" />
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

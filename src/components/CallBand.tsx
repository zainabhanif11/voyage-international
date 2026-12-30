import { Link } from '@tanstack/react-router'
import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import { phoneLines } from '@/data/company'
import { Reveal } from './Reveal'

export function CallBand() {
  return (
    <section className="call-band">
      <div className="container call-grid">
        <Reveal>
          <h2>Contact with our professionals</h2>
          <p>Call us today at any of these numbers.</p>
          <Link to="/contact" className="button button-accent">
            Free consultation <ArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal delay={120}>
          <ul className="call-list">
            {phoneLines.map((line) => (
              <li key={line.display}>
                <a href={line.href}>
                  {line.whatsapp ? (
                    <MessageCircle aria-hidden="true" />
                  ) : (
                    <Phone aria-hidden="true" />
                  )}
                  <strong>{line.display}</strong>
                  <span>
                    {line.region}
                    {line.whatsapp && ', WhatsApp'}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

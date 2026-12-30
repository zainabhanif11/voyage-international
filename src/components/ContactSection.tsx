import { Mail, MapPin } from 'lucide-react'
import { company, offices } from '@/data/company'
import { ContactForm } from './ContactForm'
import { Logo } from './Logo'
import { Reveal } from './Reveal'

/** "Have a question?" block with office addresses and the enquiry form. */
export function ContactSection({ only }: { only?: string }) {
  const shown = only ? offices.filter((o) => o.country === only) : offices
  return (
    <section className="section contact-section" id="enquiry">
      <div className="container contact-grid">
        <Reveal className="contact-details">
          <Logo />
          <a className="contact-mail" href={`mailto:${company.email}`}>
            <Mail aria-hidden="true" />
            {company.email}
          </a>
          <ul>
            {shown.map((office) => (
              <li key={office.city}>
                <MapPin aria-hidden="true" />
                <address>{office.address.join(' ')}</address>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="contact-panel" delay={100}>
          <h2>Have a question? Write to us!</h2>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { Mail, Phone } from 'lucide-react'
import { CallBand } from '@/components/CallBand'
import { ContactForm } from '@/components/ContactForm'
import { PageHero } from '@/components/PageHero'
import { Reveal } from '@/components/Reveal'
import { offices } from '@/data/company'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/contact')({
  head: () =>
    pageHead(
      'Contact Us',
      'Contact Voyage International in Dubai, Manchester, Karachi or New Jersey by phone, WhatsApp, email or enquiry form.',
    ),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        image="office-entrance"
        lead="Offices in Dubai, Manchester, Karachi and New Jersey."
      />
      <section className="section">
        <div className="container contact-page">
          <div className="office-list">
            {offices.map((office, i) => (
              <Reveal as="article" key={office.city} delay={i * 70}>
                <h2>
                  {office.city}, {office.country}
                </h2>
                <p className="office-entity">{office.entity}</p>
                <address>
                  {office.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <a href={office.phone.href}>
                  <Phone aria-hidden="true" />
                  {office.phone.display}
                </a>
                <a href={`mailto:${office.email}`}>
                  <Mail aria-hidden="true" />
                  {office.email}
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="contact-panel">
            <h2>Have a question? Write to us!</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <CallBand />
    </>
  )
}

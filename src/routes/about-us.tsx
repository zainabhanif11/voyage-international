import { createFileRoute } from '@tanstack/react-router'
import { CallBand } from '@/components/CallBand'
import { ContactSection } from '@/components/ContactSection'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import { VideoPlayer } from '@/components/VideoPlayer'
import { company, milestones } from '@/data/company'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/about-us')({
  head: () =>
    pageHead(
      'About Us',
      'From Karachi in 2012 to Dubai, Ajman, Manchester and New Jersey: the story of Voyage International and the people behind it.',
    ),
  component: AboutPage,
})

function AboutPage() {
  return (
    <>
      <PageHero title="About us" image="crew-truck" lead={company.tagline} />

      <section className="section">
        <div className="container split split-top">
          <Reveal className="split-text">
            <h2>Voyage International</h2>
            <p className="lead">{company.intro}</p>
            <p>
              To strengthen its regional operations, Voyage International
              established <strong>Voyage International Cargo L.L.C.</strong> in
              Dubai, United Arab Emirates, in 2013, serving as its operational
              hub for the Middle East and global markets. As part of its
              continued growth strategy,{' '}
              <strong>Voyage International FZC</strong> was launched in Ajman,
              UAE, as a general trading company. In 2019, the company expanded
              into Europe through the establishment of{' '}
              <strong>Voyage International Cargo UK Ltd</strong>, providing
              support and representation for customers across the United Kingdom
              and Europe. Further extending its global footprint, Voyage
              International opened a branch office in{' '}
              <strong>New Jersey, United States</strong>, in 2024.
            </p>
          </Reveal>
          <ol className="timeline">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.place} delay={i * 80}>
                <span className="timeline-marker">{m.marker}</span>
                <div>
                  <h3>{m.place}</h3>
                  <p>{m.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <Reveal>
            <VideoPlayer
              src="/videos/voyage.mp4"
              poster="hero-poster"
              title="Voyage International containers at the port"
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal variant="image" className="split-media">
            <Photo
              name="project-cargo-convoy"
              alt="Voyage crew with a banner in front of two container trucks"
              className="notch"
            />
          </Reveal>
          <Reveal className="split-text" delay={100}>
            <p>
              Over the years, Voyage International has successfully managed a
              diverse range of logistics, project cargo, and transportation
              operations across the Middle East, Central Asia, and Afghanistan.
              Supported by a strong worldwide network of trusted partners and
              agents, the company delivers seamless logistics solutions across
              multiple continents.
            </p>
            <p>
              From its origins as a local trading and transport enterprise,
              Voyage International has evolved into a comprehensive logistics
              service provider. Backed by a highly experienced team of logistics
              professionals, transport specialists, and business experts, the
              company continues to offer innovative, flexible, and
              customer-focused solutions tailored to the evolving needs of
              global trade.
            </p>
            <p>
              Beyond freight and transportation services, Voyage International
              provides a range of value-added solutions, including quality
              inspections, route surveys, human resource services, and marketing
              research. These services are delivered by certified quality
              auditors, logistics specialists, and economists. The company’s HR
              division has also expanded its offerings to include international
              relocation support and work visa assistance, helping individuals
              and businesses navigate global mobility requirements.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container split split-reverse">
          <Reveal variant="image" className="split-media">
            <Photo
              name="conference-delegates"
              alt="Delegates at a regional logistics conference in 2015"
              className="notch"
            />
          </Reveal>
          <Reveal className="split-text" delay={100}>
            <h2>People are our greatest asset</h2>
            <p>
              At Voyage International, people are our greatest asset. We are
              proud of our diverse workforce, bringing together professionals
              from various nationalities, cultures, and backgrounds. Our offices
              and facilities operate in compliance with local regulations and
              safety standards, while continuous training and development
              programs ensure our employees maintain the highest levels of
              professionalism and operational excellence.
            </p>
            <p>
              Our leadership team provides clear strategic direction, strong
              governance, and a steadfast commitment to quality, safety, and
              sustainability. Through dedicated investment in Health, Safety,
              and Environment (HSE) initiatives, we foster a culture of
              responsibility, accountability, and continuous improvement
              throughout our organization.
            </p>
          </Reveal>
        </div>
      </section>

      <ContactSection />
      <CallBand />
    </>
  )
}

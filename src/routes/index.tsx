import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { CallBand } from '@/components/CallBand'
import { ContactSection } from '@/components/ContactSection'
import { CountUp } from '@/components/CountUp'
import { Gallery } from '@/components/Gallery'
import { Hero } from '@/components/Hero'
import { Photo } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import {
  DivisionList,
  SpecialistServices,
  TransportModes,
} from '@/components/ServiceSections'
import { VideoPlayer } from '@/components/VideoPlayer'
import { capacityStats, company, portfolioStats } from '@/data/company'
import { gallery } from '@/data/media'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <Hero />

      <div className="container">
        <dl className="capacity">
          {capacityStats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="section">
        <div className="container split">
          <Reveal variant="image" className="split-media">
            <Photo
              name="office-team"
              alt="Two colleagues working at a desk in an office"
              className="notch"
            />
          </Reveal>
          <Reveal className="split-text" delay={100}>
            <h2>About us</h2>
            <p>{company.intro}</p>
            <Link to="/about-us" className="button button-outline">
              Read more <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <Reveal className="section-head">
            <h2>Our services</h2>
            <p>
              Our well experienced professional operation professionals are
              dedicated to take care of all your shipment requirements with
              utmost care, keeping you posted on the movements and progress.
            </p>
          </Reveal>
          <TransportModes />
          <SpecialistServices />
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head">
            <h2>Beyond freight</h2>
          </Reveal>
          <DivisionList />
        </div>
      </section>

      <section className="portfolio">
        <Photo name="cargo-ship" alt="" sizes="100vw" />
        <div className="container portfolio-inner">
          <h2>Portfolio</h2>
          <dl>
            {portfolioStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <VideoPlayer
              src="/videos/voyage_indep.mp4"
              poster="video-poster"
              title="Voyage International UAE National Day film"
            />
          </Reveal>
        </div>
      </section>

      <section className="section section-flush">
        <div className="container">
          <Reveal className="section-head section-head-row">
            <div>
              <h2>Welcome to our gallery</h2>
              <p>Click to preview a sneak peek of our work.</p>
            </div>
            <Link to="/gallery" className="button button-outline">
              View full gallery <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
          <Gallery photos={gallery.slice(0, 9)} layout="mosaic" />
        </div>
      </section>

      <ContactSection />
      <CallBand />
    </>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { CallBand } from '@/components/CallBand'
import { ContactSection } from '@/components/ContactSection'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/voyage-united-kingdom')({
  head: () =>
    pageHead(
      'Voyage United Kingdom',
      'Voyage International Cargo UK Ltd, near Manchester Airport: same day couriers, time-sensitive cargo, project handling and freight forwarding.',
    ),
  component: UnitedKingdomPage,
})

function UnitedKingdomPage() {
  return (
    <>
      <PageHero title="Voyage International Cargo UK Ltd" image="truck-fleet" />
      <section className="section">
        <div className="container uk-content">
          <Reveal variant="image">
            <Photo
              name="courier-poster"
              alt="Voyage Same Day Couriers. Move your parcels / freight anywhere in UK. Call +44 7307 063258."
              sizes="(min-width: 1280px) 1200px, 100vw"
            />
          </Reveal>
          <div className="uk-text">
            <p className="lead">
              <strong>Voyage International Cargo UK Ltd</strong> is the
              subsidiary of Voyage International Cargo LLC, Dubai which owns
              100% shares of its subsidiary in United Kingdom. Formation of
              Voyage International Cargo UK Ltd in 2019 was aimed to broaden the
              company’s horizon to offer its services in UK &amp; Europe.
            </p>
            <p>
              The core business of Voyage International is Project handling,
              Freight Forwarding, Industrial Packaging, Route Surveys for moving
              abnormal cargo and transportations from small courier services to
              break bulk cargoes. Unfortunately due to pandemic Voyage
              International Cargo UK Ltd suffered a lot as business graph came
              down, but to continue to niche its place in a new market, Voyage
              UK got diffused into local businesses and started working as
              Sub-contractors for renowned Courier Businesses. Besides
              sub-contracting Voyage UK is now maintaining its own direct
              customers for past 2 years through its membership of Courier
              Exchange.
            </p>
            <p>
              Voyage International is renowned for its handling of
              Time-sensitive cargo. Voyage UK with its office location near
              Manchester Airport is catering Time-Sensitive Cargoes for the
              Airline handlers and maintenance companies as Voyage delivers even
              before the estimated time and such a service enabled Voyage UK to
              receive continuous shower of positive feedbacks.
            </p>
            <p>
              As Voyage International from its main hub in Dubai, UAE is
              catering Central Asia’s emerging market, Voyage UK is in planning
              to create cost effective road and railway link from UK &amp;
              Europe to Central Asia. If Voyage UK successfully manages to link
              the trade via road &amp; railway to Central Asia with low value
              tariff by collaborating with railways, hauliers and couriers, it
              will be a great economic boost not only for the Company but for
              the whole region.
            </p>
          </div>
        </div>
      </section>
      <ContactSection only="United Kingdom" />
      <CallBand />
    </>
  )
}

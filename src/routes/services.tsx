import { createFileRoute } from '@tanstack/react-router'
import { CallBand } from '@/components/CallBand'
import { PageHero } from '@/components/PageHero'
import { Reveal } from '@/components/Reveal'
import {
  DivisionList,
  SpecialistServices,
  TransportModes,
} from '@/components/ServiceSections'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/services')({
  head: () =>
    pageHead(
      'Services',
      'Air, sea and land freight, project logistics, warehousing, customs clearance, charters, general trading and more from Voyage International.',
    ),
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        image="port-cranes"
        lead="Our professionals take care of all your shipment requirements, keeping you posted on the movements and progress."
      />
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>Freight by air, sea and land</h2>
          </Reveal>
          <TransportModes />
        </div>
      </section>
      <section className="section section-tint">
        <div className="container">
          <Reveal className="section-head">
            <h2>Specialist logistics</h2>
          </Reveal>
          <SpecialistServices />
        </div>
      </section>
      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head">
            <h2>Explore each service</h2>
          </Reveal>
          <DivisionList />
        </div>
      </section>
      <CallBand />
    </>
  )
}

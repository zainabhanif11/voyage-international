import { createFileRoute } from '@tanstack/react-router'
import { Photo } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import { ServiceLayout } from '@/components/ServiceLayout'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/memberships')({
  head: () =>
    pageHead(
      'Memberships',
      'Voyage International is a member of Dubai Chambers of Commerce and Karachi Chambers of Commerce & Industry.',
    ),
  component: MembershipsPage,
})

function MembershipsPage() {
  return (
    <ServiceLayout title="Memberships" image="port-cranes">
      <h2>
        Global Connections, Local Impact: Explore Our Exclusive International
        Memberships
      </h2>
      <div className="member-list">
        <Reveal as="figure">
          <Photo
            name="logo-dubai-chamber"
            alt="Dubai Chamber of Commerce logo"
          />
          <figcaption>Dubai Chambers of Commerce</figcaption>
        </Reveal>
        <Reveal as="figure" delay={100}>
          <Photo name="logo-kcci" alt="KCCI logo" />
          <figcaption>Karachi Chambers of Commerce &amp; Industry</figcaption>
        </Reveal>
      </div>
    </ServiceLayout>
  )
}

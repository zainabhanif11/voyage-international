import { createFileRoute } from '@tanstack/react-router'
import { Photo } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import { ServiceLayout } from '@/components/ServiceLayout'
import { pageHead } from '@/data/seo'
import { airFreightOptions, seaFreightOptions } from '@/data/services'

export const Route = createFileRoute('/shipping-logistics')({
  head: () =>
    pageHead(
      'Shipping & Logistics',
      'Multimodal transport by sea, air, land and railway, with daily tracking and updates on every shipment.',
    ),
  component: ShippingPage,
})

function ShippingPage() {
  return (
    <ServiceLayout title="Shipping & Logistics" image="ship-docked">
      <p className="lead">
        Voyage International is a multimodal transport company catering its
        customers globally with best services, be it seafreight, airfreight,
        land or railway. Voyage’s dedicated team handles professionally all
        multimodal shipments, providing daily tracking and updates.
      </p>

      <Reveal as="section" className="content-block">
        <h2>Sea freight</h2>
        <p>
          Our expert sea freight team will probe into you to learn your
          requirements and after having listened carefully and analyzed your
          objectives our team will suggest more than one solution for you to
          choose from that are most cost effective and viable that fit your
          requirements for shipping by sea:
        </p>
        <ul className="option-list">
          {seaFreightOptions.map((option) => (
            <li key={option}>{option}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" className="content-block">
        <h2>Air freight</h2>
        <p>
          Airfreight is the essential part of the services we provide. You can
          cash in on our great relationship with regional and international
          carriers for best rates and confirmed space. Our expert team
          specialized in airfreight is well versed with all permutations and
          combinations available, if not are capable to invent a new option to
          suit your requirement and meet your deadlines.
        </p>
        <h3>Services include</h3>
        <ul className="option-list">
          {airFreightOptions.map((option) => (
            <li key={option}>{option}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" className="content-block">
        <h2>Land transport</h2>
        <p>
          We specialize in Land Transport services for both local and
          international trucking. Besides our own fleet we have partnerships
          with leading hauliers in UAE and United Kingdom.
        </p>
      </Reveal>
      <Reveal variant="image">
        <Photo
          name="truck-fleet"
          alt="Fleet of white trucks with the Voyage logo"
          className="notch"
        />
      </Reveal>
    </ServiceLayout>
  )
}

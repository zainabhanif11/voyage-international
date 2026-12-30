import { createFileRoute } from '@tanstack/react-router'
import { Photo } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import { ServiceLayout } from '@/components/ServiceLayout'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/quality-inspectors')({
  head: () =>
    pageHead(
      'Quality Inspectors',
      'Dedicated quality inspectors at Voyage International, from manufacturing facilities to supply chains.',
    ),
  component: QualityPage,
})

function QualityPage() {
  return (
    <ServiceLayout title="Quality Inspectors" image="pier">
      <h2>
        Precision in Every Detail: Quality Inspectors at Voyage International
      </h2>
      <p className="lead">
        At Voyage International, our commitment to excellence is fortified by
        our dedicated team of Quality Inspectors. Renowned for their meticulous
        attention to detail, they play a pivotal role in ensuring that our
        products and services meet the highest standards. With expertise
        spanning diverse industries, our inspectors employ cutting-edge
        techniques to uphold the quality that defines our brand. From
        manufacturing facilities to supply chains, they leave no stone unturned,
        embodying our unwavering dedication to delivering excellence in every
        aspect of our operations.
      </p>
      <Reveal variant="image" className="portrait-photo">
        <Photo
          name="crated-equipment"
          alt="Voyage team checking wrapped equipment in storage"
          className="notch"
        />
      </Reveal>
      <p>
        Discover the assurance that comes with Voyage International’s quality
        assurance process. Our Quality Inspectors are not just guardians of our
        standards; they are the architects of your confidence in our products
        and services.
      </p>
    </ServiceLayout>
  )
}

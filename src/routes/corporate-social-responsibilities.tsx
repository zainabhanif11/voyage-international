import { createFileRoute } from '@tanstack/react-router'
import { ServiceLayout } from '@/components/ServiceLayout'
import { TopicList, type Topic } from '@/components/TopicList'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/corporate-social-responsibilities')({
  head: () =>
    pageHead(
      'Corporate Social Responsibilities',
      'Community engagement, environmental stewardship, philanthropy and ethical business practices at Voyage International.',
    ),
  component: CsrPage,
})

const topics: Topic[] = [
  {
    title: 'Community Engagement',
    text: 'We believe in active community engagement. From supporting local education programs to participating in community development projects, Voyage International is dedicated to fostering positive change where it matters most. Our goal is to create sustainable impacts that resonate beyond business boundaries.',
  },
  {
    title: 'Environmental Stewardship',
    text: 'Acknowledging our responsibility to the planet, we are dedicated to minimizing our ecological footprint. Through sustainable business practices, waste reduction efforts, and environmentally conscious decisions, Voyage International is committed to preserving the environment for future generations.',
  },
  {
    title: 'Philanthropy and Charity',
    text: 'Voyage International actively supports various philanthropic endeavors. From contributing to humanitarian causes to supporting charities, we believe in using our resources to address social challenges and make a meaningful impact on a global scale.',
  },
  {
    title: 'Ethical Business Practices',
    text: 'Integrity is at the core of our business values. We uphold the highest ethical standards in our operations, ensuring fairness, transparency, and accountability. By conducting business with integrity, we aim to set an example for responsible corporate behavior.',
  },
]

function CsrPage() {
  return (
    <ServiceLayout title="Corporate Social Responsibilities" image="audience">
      <h2>Serving Beyond Business: Our Corporate Social Responsibilities</h2>
      <p className="lead">
        At Voyage International, we recognize the profound impact businesses can
        have on the communities they operate in. Our commitment extends beyond
        the realm of commerce, embracing a strong sense of social
        responsibility. Through a range of initiatives, we strive to make a
        positive difference in the lives of those we touch.
      </p>
      <TopicList topics={topics} />
      <p>
        At Voyage International, we view corporate social responsibility not
        just as a duty but as an opportunity to create a positive and lasting
        impact. Join us on our journey to contribute to a better, more
        sustainable future for all.
      </p>
    </ServiceLayout>
  )
}

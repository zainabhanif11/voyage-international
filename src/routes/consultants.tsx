import { createFileRoute } from '@tanstack/react-router'
import { ServiceLayout } from '@/components/ServiceLayout'
import { TopicList, type Topic } from '@/components/TopicList'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/consultants')({
  head: () =>
    pageHead(
      'Consultants',
      'Strategic insights, industry knowledge and tailored solutions from the consultants at Voyage International.',
    ),
  component: ConsultantsPage,
})

const topics: Topic[] = [
  {
    title: 'Tailored Solutions',
    text: 'Our consultants bring a wealth of experience across industries, providing bespoke solutions to meet the unique challenges of your business. From market analysis to process optimization, we tailor our expertise to align with your specific goals and objectives.',
  },
  // The original site repeats its environmental text under this heading.
  {
    title: 'Industry Prowess',
    text: 'Acknowledging our responsibility to the planet, we are dedicated to minimizing our ecological footprint. Through sustainable business practices, waste reduction efforts, and environmentally conscious decisions, Voyage International is committed to preserving the environment for future generations.',
  },
  {
    title: 'Strategic Planning',
    text: 'Success requires meticulous planning. Our consultants collaborate closely with your team to develop and implement strategic plans that drive sustainable growth. From short-term objectives to long-term visions, we are dedicated to helping you achieve and exceed your business goals.',
  },
  {
    title: 'Innovative Problem Solvers',
    text: 'In a rapidly evolving business landscape, challenges are inevitable. Our consultants thrive on solving complex problems with innovative solutions. We approach each project with fresh perspectives, ensuring that your business not only adapts but thrives in dynamic environments.',
  },
  {
    title: 'Collaborative Partnership',
    text: 'At Voyage International, we believe in building lasting relationships. Our consultants work in tandem with your team, fostering a collaborative partnership that extends beyond project timelines. We are invested in your success and dedicated to providing ongoing support as your business evolves.',
  },
]

function ConsultantsPage() {
  return (
    <ServiceLayout title="Consultants" image="consultant">
      <h2>Strategic Guidance, Lasting Impact: Meet Our Consultants</h2>
      <p className="lead">
        Welcome to the heart of expertise at Voyage International. Our team of
        seasoned consultants is dedicated to driving your business toward
        success through strategic insights, industry knowledge, and tailored
        solutions.
      </p>
      <TopicList topics={topics} />
      <p>
        Discover the strategic advantage of partnering with Voyage
        International’s consultants. With a commitment to excellence and a
        passion for driving results, our team is ready to elevate your business
        to new heights.
      </p>
    </ServiceLayout>
  )
}

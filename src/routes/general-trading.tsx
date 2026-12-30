import { createFileRoute } from '@tanstack/react-router'
import { ServiceLayout } from '@/components/ServiceLayout'
import { TopicList, type Topic } from '@/components/TopicList'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/general-trading')({
  head: () =>
    pageHead(
      'General Trading',
      'Voyage International FZC in Ajman Freezone, UAE trades seafood, textiles, grains, machinery, parts and petrochemicals.',
    ),
  component: TradingPage,
})

const topics: Topic[] = [
  {
    title: 'Diverse Trading Expertise',
    text: 'Discover a world of possibilities with Voyage International’s renowned Trading Division. From pioneering seafood trading in 2001 to expanding into textiles, grains, machinery, parts, and petrochemicals, our commitment to excellence sets us apart in the global market.',
  },
  {
    title: 'Seafood Pioneers Since 2001',
    text: 'Charting the course in the seafood trade since 2001, Voyage International has evolved into a powerhouse, diversifying its trade portfolio to include textiles, grains, machinery, parts, and petrochemicals. Explore a legacy of excellence in every transaction.',
  },
  {
    title: 'Global Commodities Hub',
    text: 'Voyage International stands as a beacon in global trade, specializing in a spectrum of commodities. Our journey began with seafood in 2001, and today, we proudly navigate the realms of textiles, grains, machinery, parts, and petrochemicals, anchoring success in every venture.',
  },
  {
    title: 'Textiles to Petrochemicals',
    text: 'Experience the evolution of Voyage International’s Trading Division, where our journey began with seafood trading in 2001. Today, we transcend boundaries, trading in diverse commodities such as textiles, grains, machinery, parts, and petrochemicals, redefining global commerce.',
  },
  {
    title: 'Machinery to Petrochemicals',
    text: 'Voyage International’s Trading Division has transcended boundaries since its inception in 2001. Originating with seafood, our expertise now extends to trading in textiles, grains, machinery, parts, and petrochemicals. Join us on a journey of continual expansion and success.',
  },
  {
    title: 'Commodity Mastery',
    text: 'Step into the world of Voyage International’s Trading Division, where expertise meets innovation. From our roots in seafood trading in 2001, we’ve grown to master various commodities, including textiles, grains, machinery, parts, and petrochemicals. Elevate your trade experience with us.',
  },
]

function TradingPage() {
  return (
    <ServiceLayout
      title="General Trading"
      image="ship-aerial"
      lead="Voyage International FZC, Ajman Freezone, UAE"
    >
      <h2>
        Trade Horizons Unleashed: Voyage International’s Evolution Across
        Industries
      </h2>
      <TopicList topics={topics} />
    </ServiceLayout>
  )
}

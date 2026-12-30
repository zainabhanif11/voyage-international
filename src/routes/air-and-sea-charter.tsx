import { createFileRoute } from '@tanstack/react-router'
import { ProjectList } from '@/components/ProjectList'
import { ServiceLayout } from '@/components/ServiceLayout'
import { charters } from '@/data/projects'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/air-and-sea-charter')({
  head: () =>
    pageHead(
      'Air & Sea Charter Handling',
      'Air and sea charters handled by the Voyage International team in Dubai, Sharjah, Abu Dhabi and Karachi.',
    ),
  component: CharterPage,
})

function CharterPage() {
  return (
    <ServiceLayout title="Air & Sea Charter Handling" image="aircraft">
      <h2>Our team of professionals handled various Air &amp; Sea charters</h2>
      <ProjectList projects={charters} />
    </ServiceLayout>
  )
}

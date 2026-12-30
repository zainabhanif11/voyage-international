import { createFileRoute } from '@tanstack/react-router'
import { Photo } from '@/components/Photo'
import { ProjectList } from '@/components/ProjectList'
import { Reveal } from '@/components/Reveal'
import { ServiceLayout } from '@/components/ServiceLayout'
import { projects } from '@/data/projects'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/project-handling')({
  head: () =>
    pageHead(
      'Project Handling',
      'Heavy lift, out of gauge and multimodal project cargo handled by Voyage International, from Dubai Mall to Central Asia and Afghanistan.',
    ),
  component: ProjectsPage,
})

function ProjectsPage() {
  return (
    <ServiceLayout title="Project Handling" image="port-night">
      <Reveal variant="image">
        <Photo
          name="project-cargo-banner"
          alt="Voyage crew holding a Project Cargo Handlers banner in front of a truck"
          className="notch"
        />
      </Reveal>
      <h2>Projects handled successfully by our professionals</h2>
      <ProjectList projects={projects} />
    </ServiceLayout>
  )
}

import type { Project } from '@/data/projects'
import { Reveal } from './Reveal'

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <Reveal as="article" key={`${project.title}-${project.text}`}>
          <p className="project-period">{project.period}</p>
          <div>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

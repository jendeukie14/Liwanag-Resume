import type { CSSProperties } from 'react'
import type { Project } from '../../types/resume'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article
      className="project-item"
      style={{ '--item-index': index } as CSSProperties}
    >
      <span className="project-item__accent" aria-hidden="true" />
      <div className="project-item__header">
        <h3 className="project-item__title">{project.title}</h3>
        <span
          className={`project-item__status project-item__status--${project.status === 'Completed' ? 'done' : 'progress'}`}
        >
          {project.status}
        </span>
      </div>
      <p className="project-item__desc">{project.desc}</p>
      <p className="project-item__tech">{project.tech.join(' · ')}</p>
    </article>
  )
}

import { useRef } from 'react'
import { PROJECTS } from '../../data/projects'
import { useInView } from '../../hooks/useInView'
import { AnimatedSection } from './AnimatedSection'
import { ProjectCard } from './ProjectCard'
import { SectionHeader } from './SectionHeader'

export function Projects() {
  const listRef = useRef<HTMLDivElement>(null)
  const visible = useInView(listRef)

  return (
    <section id="projects" className="resume-section resume-section--projects">
      <div className="resume-section__inner">
      <AnimatedSection>
        <SectionHeader label="03 — Projects" title="What I've built" />
      </AnimatedSection>
      <div ref={listRef} className={`projects-list ${visible ? 'is-visible' : ''}`}>
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
      </div>
    </section>
  )
}

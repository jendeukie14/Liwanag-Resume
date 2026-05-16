import { useRef } from 'react'
import { SKILLS } from '../../data/skills'
import { useInView } from '../../hooks/useInView'
import { AnimatedSection } from './AnimatedSection'
import { SectionHeader } from './SectionHeader'
import { SkillCard } from './SkillCard'

export function Skills() {
  const gridRef = useRef<HTMLDivElement>(null)
  const visible = useInView(gridRef)

  return (
    <section id="skills" className="resume-section">
      <AnimatedSection>
        <SectionHeader label="02 — Skills" title="Tech Stack" />
      </AnimatedSection>
      <div
        ref={gridRef}
        className={`skills-grid ${visible ? 'is-visible' : ''}`}
        aria-label="Technical skills"
      >
        {SKILLS.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </section>
  )
}

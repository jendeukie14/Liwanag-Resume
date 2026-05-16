import type { CSSProperties } from 'react'
import type { Skill, SkillCategory } from '../../types/resume'

const CATEGORY_CLASS: Record<SkillCategory, string> = {
  Frontend: 'skill-card--frontend',
  Backend: 'skill-card--backend',
  Tools: 'skill-card--tools',
}

interface SkillCardProps {
  skill: Skill
  index: number
}

export function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <article
      className={`skill-card ${CATEGORY_CLASS[skill.category]}`}
      style={{ '--card-index': index } as CSSProperties}
    >
      <span className="skill-card__category">{skill.category}</span>
      <h3 className="skill-card__name">{skill.name}</h3>
      <p className="skill-card__desc">{skill.desc}</p>
    </article>
  )
}

export type NavId = 'about' | 'skills' | 'projects' | 'contact'

export type ProjectStatus = 'Completed' | 'In Progress'

export type SkillCategory = 'Frontend' | 'Backend' | 'Tools'

export interface Skill {
  name: string
  desc: string
  category: SkillCategory
}

export interface Project {
  title: string
  tech: string[]
  desc: string
  status: ProjectStatus
}

export interface ContactItem {
  label: string
  value: string
}

export interface Stat {
  value: string
  label: string
}

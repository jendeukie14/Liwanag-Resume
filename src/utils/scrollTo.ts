import type { NavId } from '../types/resume'

export function scrollToSection(id: NavId): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

import type { ContactItem, Stat } from '../types/resume'

export const CONTACT_ITEMS: ContactItem[] = [
  { label: 'Email', value: 'xanderliwanag2@gmail.com' },
  { label: 'Location', value: 'Cavite, Philippines' },
  { label: 'School', value: 'LPU – Cavite' },
]

export const ABOUT_STATS: Stat[] = [
  { value: '3rd', label: 'Year Standing' },
  { value: '5+', label: 'Projects Built' },
  { value: '2027', label: 'Expected Grad' },
]

export const ABOUT_PARAGRAPHS = [
  "I'm a focused and driven web development enthusiast currently in my third year at Lyceum of the Philippines University – Cavite. I love turning ideas into real, working websites — paying close attention to structure, style, and functionality.",
  "My journey started with curiosity about how websites work, and it grew into a genuine passion for building things on the web. Whether it's crafting a clean UI or wiring up a local database system, I enjoy every part of the process.",
  'Currently open to internships, freelance projects, and collaborative opportunities.',
] as const

export const CONTACT_INTRO =
  'Open to internships, collaborations, or just a friendly chat about web development.'

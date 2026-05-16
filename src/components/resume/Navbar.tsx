import { NAV_LINKS } from '../../data/nav'
import { SITE } from '../../data/site'
import type { NavId } from '../../types/resume'
import { scrollToSection } from '../../utils/scrollTo'

interface NavbarProps {
  active: NavId
}

export function Navbar({ active }: NavbarProps) {
  return (
    <nav className="resume-nav">
      <button type="button" className="resume-logo" onClick={() => scrollToSection('about')}>
        {SITE.name}
      </button>
      <ul className="resume-nav-links">
        {NAV_LINKS.map((id) => (
          <li key={id}>
            <button
              type="button"
              className={`resume-nav-link ${active === id ? 'is-active' : ''}`}
              onClick={() => scrollToSection(id)}
            >
              {id}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

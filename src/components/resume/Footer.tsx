import { SITE } from '../../data/site'

export function Footer() {
  return (
    <footer className="resume-footer">
      <span>© {SITE.copyrightYear} — {SITE.fullName}</span>
      <span className="resume-footer-accent">{SITE.school}</span>
    </footer>
  )
}

import { SITE } from '../../data/site'
import { scrollToSection } from '../../utils/scrollTo'

export function Hero() {
  return (
    <section id="about" className="resume-hero">
      <span className="resume-hero-blob resume-hero-blob--amber" aria-hidden="true" />
      <span className="resume-hero-blob resume-hero-blob--teal" aria-hidden="true" />
      <span className="resume-hero-blob resume-hero-blob--blue" aria-hidden="true" />

      <div className="resume-hero-content hero-enter">
        <p className="resume-hero-tag">{SITE.tagline}</p>
        <h1 className="resume-hero-title">
          Rhan Xander
          <br />
          <span className="resume-hero-title-accent">M. Liwanag</span>
        </h1>
        <p className="resume-hero-role">{SITE.role}</p>
        <p className="resume-hero-sub">{SITE.heroBio}</p>
        <button type="button" className="resume-btn-primary" onClick={() => scrollToSection('contact')}>
          Get in touch
          <span className="resume-btn-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </section>
  )
}

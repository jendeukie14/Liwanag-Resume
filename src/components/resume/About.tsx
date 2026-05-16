import { useRef, type CSSProperties } from 'react'
import profilePhoto from '../../assets/profile.png'
import { ABOUT_PARAGRAPHS, ABOUT_STATS } from '../../data/contact'
import { EDUCATION, SITE } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import { AnimatedSection } from './AnimatedSection'
import { SectionHeader } from './SectionHeader'

export function About() {
  const statsRef = useRef<HTMLDivElement>(null)
  const statsVisible = useInView(statsRef)

  return (
    <section className="resume-section resume-section--alt">
      <div className="resume-section__inner">
        <AnimatedSection>
          <SectionHeader label="01 — About" title="Who I am" />
          <div className="resume-about-grid">
            <figure className="about-photo">
              <img
                src={profilePhoto}
                alt={`Portrait of ${SITE.fullName}`}
                width={280}
                height={350}
                loading="lazy"
              />
            </figure>
            <div className="about-bio">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="resume-about-text"
                  style={{ '--line-index': i } as CSSProperties}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="about-sidebar">
              <p className="resume-section-label">Education</p>
              <article className="resume-edu-card">
                <h3 className="resume-edu-title">{EDUCATION.degree}</h3>
                <p className="resume-edu-school">{EDUCATION.school}</p>
                <p className="resume-edu-meta">{EDUCATION.meta}</p>
              </article>
              <div
                ref={statsRef}
                className={`resume-stats ${statsVisible ? 'is-visible' : ''}`}
              >
                {ABOUT_STATS.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="resume-stat"
                    style={{ '--stat-index': index } as CSSProperties}
                  >
                    <p className="resume-stat-value">{stat.value}</p>
                    <p className="resume-stat-label">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

import { useRef, type CSSProperties } from 'react'
import { CONTACT_INTRO, CONTACT_ITEMS } from '../../data/contact'
import { useInView } from '../../hooks/useInView'
import { AnimatedSection } from './AnimatedSection'
import { SectionHeader } from './SectionHeader'

export function Contact() {
  const listRef = useRef<HTMLDivElement>(null)
  const visible = useInView(listRef)

  return (
    <section id="contact" className="resume-section resume-section--contact">
      <AnimatedSection>
        <SectionHeader label="04 — Contact" title="Let's connect" />
        <p className="resume-contact-text">{CONTACT_INTRO}</p>
      </AnimatedSection>
      <div ref={listRef} className={`contact-grid ${visible ? 'is-visible' : ''}`}>
        {CONTACT_ITEMS.map((item, index) => (
          <div
            key={item.label}
            className="contact-card"
            style={{ '--card-index': index } as CSSProperties}
          >
            <p className="resume-contact-label">{item.label}</p>
            <p className="resume-contact-value">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

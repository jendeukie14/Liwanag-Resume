import { useScrollSpy } from '../../hooks/useScrollSpy'
import '../../styles/resume.css'
import { About } from './About'
import { Contact } from './Contact'
import { Footer } from './Footer'
import { Hero } from './Hero'
import { Navbar } from './Navbar'
import { Projects } from './Projects'
import { Skills } from './Skills'

export function Resume() {
  const active = useScrollSpy()

  return (
    <div className="resume">
      <Navbar active={active} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

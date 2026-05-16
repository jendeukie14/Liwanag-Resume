import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/nav'
import type { NavId } from '../types/resume'

const SCROLL_OFFSET = 120

export function useScrollSpy(): NavId {
  const [active, setActive] = useState<NavId>('about')

  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + SCROLL_OFFSET

      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i]
        const section = document.getElementById(id)
        if (section && section.offsetTop <= scrollY) {
          setActive(id)
          break
        }
      }
    }

    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return active
}

import { useEffect, useState, type RefObject } from 'react'

export function useInView<T extends HTMLElement>(ref: RefObject<T | null>): boolean {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])

  return visible
}

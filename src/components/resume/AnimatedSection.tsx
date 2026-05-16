import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export function AnimatedSection({ children, className = '', style }: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)

  return (
    <div
      ref={ref}
      className={`resume-reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  )
}

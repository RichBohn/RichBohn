import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  title?: string
  children: ReactNode
  className?: string
}

export default function Section({ id, title, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`section ${className}`.trim()}>
      {title ? <h2 className="section__title">{title}</h2> : null}
      {children}
    </section>
  )
}

import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: string
  /** The one gold phrase, placed after the title. */
  accent?: string
  /** Puts a line break before the accent phrase. */
  breakBeforeAccent?: boolean
  lead?: string
  className?: string
  children?: ReactNode
}

/** Eyebrow, H2 and optional lead: the opening of every section after the hero. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  breakBeforeAccent = false,
  lead,
  className,
  children,
}: SectionHeadingProps) {
  return (
    <header className={['section-heading', className].filter(Boolean).join(' ')} data-reveal="group">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-title">
        {title}
        {accent && (
          <>
            {breakBeforeAccent ? <br /> : ' '}
            <span className="t-accent">{accent}</span>
          </>
        )}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
      {children}
    </header>
  )
}

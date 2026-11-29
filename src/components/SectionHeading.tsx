import type { ReactNode } from 'react'

export function SectionHeading({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return <div className={['section-heading', className].filter(Boolean).join(' ')}>{children}</div>
}

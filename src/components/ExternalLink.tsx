import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { pageCopy } from '../data/content'

type ExternalLinkProps = {
  href: string
  children: ReactNode
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel' | 'children'>

/** A link that opens in a new tab, announces it, and never passes the opener. */
export function ExternalLink({ href, children, ...props }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> {pageCopy.newTab}</span>
    </a>
  )
}

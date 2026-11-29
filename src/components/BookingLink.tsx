import { ArrowRight } from 'lucide-react'
import { pageCopy } from '../data/content'
import { bookingUrl } from '../data/site'

interface BookingLinkProps {
  className?: string
  /** `outline` is only used by the header while another booking button is on screen. */
  variant?: 'gold' | 'outline'
  /** Marks the buttons the header and sticky bar watch, so one gold button shows at a time. */
  watched?: boolean
  size?: 'md' | 'sm'
  arrow?: boolean
  tabIndex?: number
  onClick?: () => void
}

/** The one primary action. Every "Book a Massage" on the page is this component. */
export function BookingLink({
  className,
  variant = 'gold',
  watched = false,
  size = 'md',
  arrow = true,
  tabIndex,
  onClick,
}: BookingLinkProps) {
  const classes = ['button', `button--${variant}`, size === 'sm' ? 'button--sm' : '', className]
    .filter(Boolean)
    .join(' ')
  return (
    <a
      className={classes}
      href={bookingUrl}
      data-primary-cta={watched ? '' : undefined}
      tabIndex={tabIndex}
      onClick={onClick}
    >
      {pageCopy.bookingAction}
      {arrow && <ArrowRight aria-hidden="true" size={18} />}
    </a>
  )
}

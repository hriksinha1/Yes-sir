import type { ReactNode } from 'react'

export type IconName =
  | 'arrow'
  | 'arrow-left'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'chat'
  | 'plus'
  | 'minus'
  | 'chevron'
  | 'check'
  | 'clock'
  | 'close'
  | 'instagram'
  | 'linkedin'
  | 'mail'
  | 'menu'
  | 'apple'
  | 'play'
  | 'pin'
  | 'phone'
  | 'shield-check'
  | 'lock'
  | 'receipt'

const iconShapes: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  'arrow-left': <path d="M19 12H5m6 6-6-6 6-6" />,
  'arrow-up': <path d="M12 19V5m-6 6 6-6 6 6" />,
  'arrow-up-right': <path d="M7 17 17 7M8 7h9v9" />,
  chat: <path d="M4 18.5 5.4 15A8 8 0 1 1 9 18.6L4 18.5Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  chevron: <path d="m7 10 5 5 5-5" />,
  check: <path d="m5 12 4 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r=".7" fill="currentColor" stroke="none" />
    </>
  ),
  linkedin: (
    <>
      <path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  apple: <path d="M16.9 12.8c0-2.2 1.8-3.3 1.9-3.4a4.1 4.1 0 0 0-3.2-1.7c-1.3-.1-2.5.8-3.2.8-.7 0-1.7-.8-2.8-.8a4.3 4.3 0 0 0-3.6 2.2c-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.5 2.1 2.5 2.1s1.3-.7 2.7-.7 1.7.7 2.7.7 1.8-1 2.4-2a9.3 9.3 0 0 0 1.1-2.2 3.8 3.8 0 0 1-1.6-3.5ZM14.8 6.2A3.8 3.8 0 0 0 15.7 3a4 4 0 0 0-2.9 1.5 3.6 3.6 0 0 0-.9 3.1 3.5 3.5 0 0 0 2.9-1.4Z" fill="currentColor" stroke="none" />,
  play: <path d="M5 3.5v17L19 12 5 3.5Z" fill="currentColor" stroke="none" />,
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M6.6 3.8 9 3.2l2 4.7-2 1.4a14.6 14.6 0 0 0 5.7 5.7l1.4-2 4.7 2-.6 2.4a3 3 0 0 1-3.1 2.3A16.9 16.9 0 0 1 4.3 7a3 3 0 0 1 2.3-3.2Z" />
  ),
  'shield-check': (
    <>
      <path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6m-6 4h6m-6 4h3" />
    </>
  ),
}

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {iconShapes[name]}
    </svg>
  )
}

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'gold' | 'outline' | 'ghost'

type LinkButtonProps = {
  href: string
  variant: ButtonVariant
  className?: string
  children: ReactNode
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'>

type NativeButtonProps = {
  href?: never
  variant: ButtonVariant
  className?: string
  children: ReactNode
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

type ButtonProps = LinkButtonProps | NativeButtonProps

function buttonClassName(variant: ButtonVariant, className?: string) {
  return ['button', `button--${variant}`, className].filter(Boolean).join(' ')
}

export function Button(props: ButtonProps) {
  if (typeof props.href === 'string') {
    const { href, variant, className, children, ...anchorProps } = props
    return (
      <a className={buttonClassName(variant, className)} href={href} {...anchorProps}>
        {children}
      </a>
    )
  }

  const { variant, className, children, type = 'button', ...buttonProps } = props
  return (
    <button
      className={buttonClassName(variant, className)}
      type={type}
      {...buttonProps}
    >
      {children}
    </button>
  )
}

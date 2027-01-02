import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement } from 'react'
import { buttonPress, buttonSizes, buttonStyles, type ButtonSize } from '../button-styles.ts'
import { classNames } from '../class-names.ts'
import { renderLink } from '../render-link.ts'

export type ButtonLinkProps = Omit<ComponentProps<'a'>, 'href'> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  /** 28, 36 or 44px high. On a touch screen each is at least 44px. */
  size?: ButtonSize
} & (
  | {
    /** Where the link goes. */
    href: string
    render?: undefined
  }
  | {
    href?: string
    /** The link of a router, such as <Link href="/tasks" />. It gets the look and the other props. */
    render: ReactElement
  }
)

/** A link with the look of a button, for going to another page. */
export function ButtonLink({ variant = 'secondary', size = 'md', render, className, children, ...props }: ButtonLinkProps) {
  const look = stylex.props(buttonStyles.base, buttonPress(size), buttonSizes[size], buttonStyles[variant]).className
  if (render) return renderLink(render, look, className, children, props)
  return <a {...props} className={classNames(look, className)}>{children}</a>
}

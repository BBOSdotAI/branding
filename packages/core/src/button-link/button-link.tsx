import * as stylex from '@stylexjs/stylex'
import { Children, cloneElement, isValidElement, type ComponentProps, type ReactElement, type ReactNode } from 'react'
import { buttonStyles } from '../button-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'

export type ButtonLinkProps = Omit<ComponentProps<'a'>, 'href'> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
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
export function ButtonLink({ variant = 'secondary', render, className, children, ...props }: ButtonLinkProps) {
  const look = stylex.props(buttonStyles.base, buttonStyles[variant]).className
  if (render) return withLook(render, look, className, children, props)
  return <a {...props} className={classNames(look, className)}>{children}</a>
}

function withLook(render: ReactElement, look: string | undefined, className: string | undefined, children: ReactNode, props: object) {
  // An element made on the server can arrive as a lazy node, which has no props until it is unwrapped.
  const element = (isValidElement(render) ? render : Children.toArray(render)[0]) as ReactElement<{ className?: string }>
  // What ButtonLink was not given must not erase what the element has.
  const given: Record<string, unknown> = Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined))
  if (hasContent(children)) given.children = children
  return cloneElement(element, { ...given, className: classNames(look, element.props.className, className) })
}

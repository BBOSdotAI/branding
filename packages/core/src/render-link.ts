import { cloneElement, type ReactElement, type ReactNode } from 'react'
import { classNames } from './class-names.ts'
import { elementOf } from './element-of.ts'
import { hasContent } from './has-content.ts'

/** The link of a router, with our look and props. What was not given does not erase what the element has. */
export function renderLink(render: ReactElement, look: string | undefined, className: string | undefined, children: ReactNode, props: object) {
  const element = elementOf(render)
  const given: Record<string, unknown> = Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined))
  if (hasContent(children)) given.children = children
  return cloneElement(element, { ...given, className: classNames(look, element.props.className, className) })
}

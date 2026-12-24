import { Children, type ReactNode } from 'react'

/** false, [] and '' render nothing, so no element is made around them. */
export const hasContent = (node: ReactNode) => Children.toArray(node).some((child) => child !== '')

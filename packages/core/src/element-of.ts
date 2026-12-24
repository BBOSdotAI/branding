import { Children, isValidElement, type ReactElement, type ReactNode } from 'react'

// An element made on the server can arrive as a lazy node, which has no props until Children unwraps it.
export const elementOf = (node: ReactNode) => (isValidElement(node) ? node : Children.toArray(node)[0]) as ReactElement<{ className?: string }>

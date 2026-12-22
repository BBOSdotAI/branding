import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const LABELS = {
  p0: 'P0 Critical',
  p1: 'P1 High',
  p2: 'P2 Normal',
  p3: 'P3 Low',
}

export type Priority = keyof typeof LABELS

/** Impact, not status. Children replace the English label when the project has its own language. */
export function PriorityTag({ priority, className, children = LABELS[priority], ...props }: ComponentProps<'span'> & { priority: Priority }) {
  return <span className={cn('os-priority', className)} data-priority={priority} {...props}>{children}</span>
}

import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const LABELS = {
  backlog: 'Backlog',
  todo: 'To Do',
  progress: 'In Progress',
  review: 'In Review',
  done: 'Completed',
  blocked: 'Blocked',
}

export type Status = keyof typeof LABELS

/** Children replace the English label when the project has its own language. The header of a board column is as="h2". */
export function StatusBadge({ status, as: Tag = 'span', className, children = LABELS[status], ...props }: HTMLAttributes<HTMLElement> & { status: Status; as?: 'span' | 'h2' }) {
  return <Tag className={cn('os-badge', className)} data-status={status} {...props}>{children}</Tag>
}

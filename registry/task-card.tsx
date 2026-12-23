import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { PriorityTag, type Priority } from './priority-tag'
import { StatusBadge, type Status } from './status-badge'

type TaskCardProps = Omit<ComponentProps<'article'>, 'title' | 'children'> & {
  /** The title as a link, which covers the whole card: <Link href="/tasks/31">MCP Sync Server</Link>. */
  children: ReactNode
  taskId: string
  priority: Priority
  /** "Due 24 Dec", or "Done 18 Dec". */
  due: string
  /** "Overdue 2 days". */
  overdue?: string
  /** Leave out only in a list of one person's own tasks. */
  owner?: string
  /** Leave out only on a board, where the column header shows it. */
  status?: Status
  /** Replace the English labels when the project has its own language. */
  priorityLabel?: string
  statusLabel?: string
}

export function TaskCard({ taskId, priority, due, overdue, owner, status, priorityLabel, statusLabel, className, children, ...props }: TaskCardProps) {
  return (
    <article className={cn('os-card os-task', className)} {...props}>
      <div className="os-row os-row-between">
        <span className="os-mono">{taskId}</span>
        <PriorityTag priority={priority}>{priorityLabel}</PriorityTag>
      </div>
      <h3>{children}</h3>
      <p className="os-muted os-text-ui">{owner ? `${owner} · ${due}` : due}</p>
      {overdue && <span className="os-overdue">{overdue}</span>}
      {status && <StatusBadge status={status}>{statusLabel}</StatusBadge>}
    </article>
  )
}

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement } from 'react'
import { StatusBadge, type Status } from '../badge/badge.tsx'
import { cardLinkStyles, coverCard } from '../card-link.ts'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { elementOf } from '../element-of.ts'
import { PriorityTag, type Priority } from '../priority-tag/priority-tag.tsx'
import { Tag } from '../tag/tag.tsx'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  card: { backgroundColor: color['--os-bg'] },
  head: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: size['--os-space-2'] },
  heading: { fontSize: type['--os-size-ui'] },
})

export type TaskCardProps = Omit<ComponentProps<'article'>, 'title' | 'children'> & {
  /** The title as a link, which covers the whole card: <Link href="/tasks/31">MCP Sync Server</Link>. */
  children: ReactElement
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
  titleAs?: 'h2' | 'h3'
}

export function TaskCard({ taskId, priority, due, overdue, owner, status, priorityLabel, statusLabel, titleAs: Heading = 'h3', className, children, ...props }: TaskCardProps) {
  return (
    <article {...props} className={classNames(stylex.props(cardStyles.card, cardLinkStyles.card, styles.card).className, className)}>
      <div {...stylex.props(styles.head)}>
        <span {...stylex.props(cardStyles.mono)}>{taskId}</span>
        <PriorityTag priority={priority}>{priorityLabel}</PriorityTag>
      </div>
      <Heading {...stylex.props(cardStyles.heading, styles.heading)}>
        {coverCard(elementOf(children))}
      </Heading>
      <div {...stylex.props(cardStyles.muted)}>{owner ? `${owner} · ${due}` : due}</div>
      {overdue && <Tag overdue>{overdue}</Tag>}
      {status && <StatusBadge status={status}>{statusLabel}</StatusBadge>}
    </article>
  )
}

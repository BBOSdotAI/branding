import * as stylex from '@stylexjs/stylex'
import { cloneElement, type ComponentProps, type ReactElement } from 'react'
import { badgeStyles } from '../badge-styles.ts'
import { StatusBadge, type Status } from '../badge/badge.tsx'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { elementOf } from '../element-of.ts'
import { PriorityTag, type Priority } from '../priority-tag/priority-tag.tsx'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  card: {
    position: 'relative', // the title link covers the card
    backgroundColor: color['--os-bg'],
    borderColor: { default: color['--os-border'], ':hover': color['--os-border-strong'] },
    // The link covers the card, so the card wears its focus ring, 2px off the inside of the border.
    outline: { default: null, ':has(:focus-visible)': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':has(:focus-visible)': `calc(2px - ${size['--os-stroke']})` },
    transitionProperty: 'border-color',
    transitionDuration: { default: motion['--os-duration-fast'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease'],
  },
  head: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: size['--os-space-2'] },
  heading: { fontSize: type['--os-size-ui'] },
  link: {
    boxSizing: 'border-box',
    color: 'inherit',
    textDecoration: 'none',
    outline: { default: null, ':focus-visible': 'none' },
    '::after': { content: '""', position: 'absolute', inset: 0, borderRadius: size['--os-radius'] },
  },
  // Neither a status nor a priority, so inverted instead of coloured.
  overdue: { borderColor: color['--os-text'], backgroundColor: color['--os-text'], color: color['--os-bg'] },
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
  const link = elementOf(children)
  return (
    <article {...props} className={classNames(stylex.props(cardStyles.card, styles.card).className, className)}>
      <div {...stylex.props(styles.head)}>
        <span {...stylex.props(cardStyles.mono)}>{taskId}</span>
        <PriorityTag priority={priority}>{priorityLabel}</PriorityTag>
      </div>
      <Heading {...stylex.props(cardStyles.heading, styles.heading)}>
        {cloneElement(link, { className: classNames(stylex.props(styles.link).className, link.props.className) })}
      </Heading>
      <div {...stylex.props(cardStyles.muted)}>{owner ? `${owner} · ${due}` : due}</div>
      {overdue && <span {...stylex.props(badgeStyles.pill, styles.overdue)}>{overdue}</span>}
      {status && <StatusBadge status={status}>{statusLabel}</StatusBadge>}
    </article>
  )
}

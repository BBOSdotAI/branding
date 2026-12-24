import * as stylex from '@stylexjs/stylex'
import type { HTMLAttributes, Ref } from 'react'
import { badgeStyles } from '../badge-styles.ts'
import { classNames } from '../class-names.ts'
import { color } from '../theme/tokens.stylex.ts'

// Status: the dot carries the colour, the text carries the meaning.
const styles = stylex.create({
  dot: { '::before': { boxSizing: 'border-box', content: '""', width: '8px', height: '8px', borderRadius: '50%' } },
})

const dots = stylex.create({
  backlog: { '::before': { backgroundColor: color['--os-status-backlog'] } },
  todo: { '::before': { backgroundColor: color['--os-status-todo'] } },
  progress: { '::before': { backgroundColor: color['--os-status-progress'] } },
  review: { '::before': { backgroundColor: color['--os-status-review'] } },
  done: { '::before': { backgroundColor: color['--os-status-done'] } },
  blocked: { '::before': { backgroundColor: color['--os-status-blocked'] } },
})

const LABELS = {
  backlog: 'Backlog',
  todo: 'To Do',
  progress: 'In Progress',
  review: 'In Review',
  done: 'Completed',
  blocked: 'Blocked',
}

export type Status = keyof typeof LABELS

export type StatusBadgeProps = HTMLAttributes<HTMLElement> & {
  status: Status
  /** The header of a board column is as="h2". */
  as?: 'span' | 'h2'
  ref?: Ref<HTMLElement>
}

/** Children replace the English label when the project has its own language. */
export function StatusBadge({ status, as: Tag = 'span', className, children = LABELS[status], ...props }: StatusBadgeProps) {
  const Element = Tag as 'span'
  return <Element {...props} className={classNames(stylex.props(badgeStyles.pill, styles.dot, dots[status]).className, className)}>{children}</Element>
}

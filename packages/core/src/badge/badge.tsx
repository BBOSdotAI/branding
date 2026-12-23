import * as stylex from '@stylexjs/stylex'
import type { HTMLAttributes, Ref } from 'react'
import { classNames } from '../class-names.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  badge: {
    boxSizing: 'border-box',
    display: { default: 'inline-flex', '[hidden]': 'none' },
    alignItems: 'center',
    gap: size['--os-space-2'],
    width: 'fit-content',
    minHeight: '24px',
    margin: 0,
    paddingBlock: 0,
    paddingInline: size['--os-space-2'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: color['--os-border'],
    borderRadius: size['--os-radius-sm'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'], // also on a heading
    fontSize: type['--os-size-small'],
    fontWeight: 500,
    lineHeight: 1,
    whiteSpace: 'nowrap',
    // Status: the dot carries the colour, the text carries the meaning.
    '::before': { content: '""', width: '8px', height: '8px', borderRadius: '50%' },
  },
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
  return <Element {...props} className={classNames(stylex.props(styles.badge, dots[status]).className, className)}>{children}</Element>
}

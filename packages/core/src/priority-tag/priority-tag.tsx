import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { badgeStyles } from '../badge-styles.ts'
import { classNames } from '../class-names.ts'
import { color } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  tag: { borderColor: 'transparent', backgroundColor: color['--os-surface-raised'] },
})

const tones = stylex.create({
  p0: { color: color['--os-priority-p0'] },
  p1: { color: color['--os-priority-p1'] },
  p2: { color: color['--os-priority-p2'] },
  p3: { color: color['--os-priority-p3'] },
})

const LABELS = { p0: 'P0 Critical', p1: 'P1 High', p2: 'P2 Normal', p3: 'P3 Low' }

export type Priority = keyof typeof LABELS

export type PriorityTagProps = ComponentProps<'span'> & { priority: Priority }

/** Impact, not status. Children replace the English label when the project has its own language. */
export function PriorityTag({ priority, className, children = LABELS[priority], ...props }: PriorityTagProps) {
  return <span {...props} className={classNames(stylex.props(badgeStyles.pill, styles.tag, tones[priority]).className, className)}>{children}</span>
}

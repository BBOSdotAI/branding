import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { badgeStyles } from '../badge-styles.ts'
import { classNames } from '../class-names.ts'
import { color } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  // The dot carries the colour, the words carry the meaning.
  dot: {
    backgroundColor: `color-mix(in srgb, var(--badge-tone) 14%, ${color['--os-surface']})`,
    '::before': { content: '""', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--badge-tone)' },
  },
  md: { gap: '6px' },
  sm: { gap: '4px', justifyContent: 'center', minWidth: '20px', minHeight: '20px', paddingInline: '6px', fontSize: '11px' },
  soft: {},
  solid: { backgroundColor: color['--os-accent'], color: color['--os-on-accent'] },
  outline: { borderColor: color['--os-border'], backgroundColor: 'transparent', color: color['--os-muted'] },
})

const tones = stylex.create({
  neutral: {},
  success: { '--badge-tone': color['--os-status-done'] },
  running: { '--badge-tone': color['--os-status-progress'] },
  review: { '--badge-tone': color['--os-status-review'] },
  warning: { '--badge-tone': color['--os-priority-p1'] },
  danger: { '--badge-tone': color['--os-danger'] },
})

export type BadgeProps = ComponentProps<'span'> & {
  /** What the label means. Every tone but neutral has a dot. */
  tone?: 'neutral' | 'success' | 'running' | 'review' | 'warning' | 'danger'
  look?: 'soft' | 'solid' | 'outline'
  size?: 'sm' | 'md'
}

export function Badge({ tone = 'neutral', look = 'soft', size: height = 'md', className, ...props }: BadgeProps) {
  return <span {...props} className={classNames(stylex.props(badgeStyles.pill, styles[height], tone !== 'neutral' && styles.dot, tones[tone], styles[look]).className, className)} />
}

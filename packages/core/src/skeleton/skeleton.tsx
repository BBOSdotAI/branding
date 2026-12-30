import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { color, motion, size } from '../theme/tokens.stylex.ts'

const pulse = stylex.keyframes({ '50%': { opacity: 0.4 } })

const styles = stylex.create({
  box: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[hidden]': 'none' },
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: size['--os-space-2'],
    position: 'relative', // keeps the hidden label inside
    margin: 0,
  },
  label: { boxSizing: 'border-box', position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' },
  bar: {
    boxSizing: 'border-box',
    height: '1em',
    borderRadius: size['--os-radius-sm'],
    backgroundColor: { default: color['--os-surface-raised'], '@media (forced-colors: active)': 'GrayText' },
    animationName: { default: pulse, '@media (prefers-reduced-motion: reduce)': 'none' },
    animationDuration: motion['--os-duration-loop'],
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
  },
})

const widths = stylex.create({ short: { width: '30%' }, long: { width: '70%' }, middle: { width: '50%' } })
const WIDTHS = [widths.short, widths.long, widths.middle]

export type SkeletonProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** What is loading, for the screen reader: "Loading tasks". */
  label: string
  /** How many bars. */
  lines?: number
}

/** Holds the place of the content to come, so the page does not jump. */
export function Skeleton({ label, lines = 3, className, ...props }: SkeletonProps) {
  return (
    <div role="status" {...props} className={classNames(stylex.props(styles.box).className, className)}>
      <span {...stylex.props(styles.label)}>{label}</span>
      {Array.from({ length: lines }, (_, index) => <div key={index} {...stylex.props(styles.bar, WIDTHS[index % WIDTHS.length])} />)}
    </div>
  )
}

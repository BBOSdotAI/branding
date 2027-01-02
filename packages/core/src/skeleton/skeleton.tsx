import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { color, motion, size } from '../theme/tokens.stylex.ts'

const sweep = stylex.keyframes({ from: { backgroundPosition: '100% 0' }, to: { backgroundPosition: '-50% 0' } })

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
    backgroundImage: {
      default: `linear-gradient(100deg, transparent 40%, color-mix(in srgb, ${color['--os-text']} 12%, transparent) 50%, transparent 60%)`,
      '@media (forced-colors: active)': 'none',
    },
    backgroundSize: '300% 100%',
    backgroundPosition: '100% 0', // the light is outside until it runs
    animationName: { default: sweep, '@media (prefers-reduced-motion: reduce)': 'none' },
    animationDuration: motion['--os-duration-loop'],
    animationTimingFunction: 'linear',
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

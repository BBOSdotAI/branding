import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const FORCED = '@media (forced-colors: active)'

// Two edges with their own pace, so that the part stretches and closes up again.
const run = stylex.keyframes({
  '0%': { left: '-12%', right: '100%' },
  '45%': { left: '8%', right: '30%' },
  '60%': { left: '34%', right: '8%' },
  '100%': { left: '100%', right: '-12%' },
})
const turn = stylex.keyframes({ to: { rotate: '270deg' } })

const styles = stylex.create({
  root: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[hidden]': 'none' },
    gap: size['--os-space-2'],
    width: '100%',
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  beside: { gridTemplateColumns: 'auto minmax(0, 1fr)', alignItems: 'center', columnGap: `calc(${size['--os-space-1']} * 3)`, width: 'fit-content', maxWidth: '100%' },
  words: { display: 'flex', justifyContent: 'space-between', gap: size['--os-space-4'] },
  stacked: { flexDirection: 'column', gap: 0 },
  label: { fontWeight: 500 },
  value: { color: color['--os-muted'] },
  track: {
    boxSizing: 'border-box',
    position: 'relative',
    height: '6px',
    borderRadius: size['--os-radius-full'],
    backgroundColor: color['--os-mark'],
    outline: { default: null, [FORCED]: '1px solid CanvasText' },
    overflow: 'hidden',
  },
  done: {
    position: 'absolute',
    insetBlock: 0,
    insetInlineStart: 0,
    borderRadius: 'inherit',
    backgroundColor: { default: 'var(--progress-tone)', [FORCED]: 'Highlight' },
    transitionProperty: 'width',
    transitionDuration: { default: motion['--os-duration-slow'], [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  width: (percent: number) => ({ width: `${percent}%` }),
  running: {
    left: { default: null, [REDUCED]: '30%' },
    right: { default: null, [REDUCED]: '30%' },
    animationName: { default: run, [REDUCED]: 'none' },
    animationDuration: motion['--os-duration-loop'],
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
  },
  ring: { display: 'block', rotate: '-90deg', fill: 'none', strokeWidth: 4, stroke: { default: color['--os-mark'], [FORCED]: 'GrayText' } },
  arc: {
    stroke: { default: 'var(--progress-tone)', [FORCED]: 'Highlight' },
    strokeLinecap: 'round',
    transitionProperty: 'stroke-dasharray',
    transitionDuration: { default: motion['--os-duration-slow'], [REDUCED]: '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  turning: { animationName: { default: turn, [REDUCED]: 'none' }, animationDuration: motion['--os-duration-loop'], animationTimingFunction: 'linear', animationIterationCount: 'infinite' },
})

const tones = stylex.create({
  accent: { '--progress-tone': color['--os-accent'] },
  success: { '--progress-tone': color['--os-status-done'] },
  danger: { '--progress-tone': color['--os-danger'] },
})

export type ProgressProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** What is going on: "Uploading the logo". */
  label: string
  /** How much is done. null while that is not known. */
  value: number | null
  /** The value when all is done. */
  max?: number
  look?: 'bar' | 'ring'
  tone?: 'accent' | 'success' | 'danger'
}

export function Progress({ label, value, max = 100, look = 'bar', tone = 'accent', className, ...props }: ProgressProps) {
  const percent = value === null ? null : Math.round(Math.min(Math.max(value / max, 0) || 0, 1) * 100)
  const ring = look === 'ring'
  const words = (
    <div aria-hidden="true" {...stylex.props(styles.words, ring && styles.stacked)}>
      <span {...stylex.props(styles.label)}>{label}</span>
      {percent !== null && <span {...stylex.props(styles.value)}>{percent}%</span>}
    </div>
  )
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent ?? undefined}
      {...props}
      className={classNames(stylex.props(styles.root, ring && styles.beside, tones[tone]).className, className)}
    >
      {ring ? (
        <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" {...stylex.props(styles.ring, percent === null && styles.turning)}>
          <circle cx="22" cy="22" r="19" />
          {/* An arc of 0 with round ends would still draw a dot. */}
          {percent !== 0 && <circle cx="22" cy="22" r="19" pathLength="100" strokeDasharray={`${percent ?? 28} 100`} {...stylex.props(styles.arc)} />}
        </svg>
      ) : words}
      {ring ? words : <div {...stylex.props(styles.track)}><span {...stylex.props(styles.done, percent === null ? styles.running : styles.width(percent))} /></div>}
    </div>
  )
}

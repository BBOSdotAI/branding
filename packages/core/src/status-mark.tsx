// The mark of a state: two strokes that turn from one state into the next. A style changes their shape only through the inherited --os-orbit and
// --os-precision, never by asking for a parent: a part of a page can have a style of its own, and then both parents would match.
import * as stylex from '@stylexjs/stylex'
import type { AgentState } from './agent-state-styles.ts'
import { color, motion, style } from './theme/tokens.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const FORCED = '@media (forced-colors: active)'
const O = style['--os-orbit']
const P = style['--os-precision']
const OUT = motion['--os-ease-out']
const TURN = motion['--os-duration-base']

// A duration of 0s turns an animation off, so each style runs only its own.
const sweep = stylex.keyframes({
  '0%, 100%': { clipPath: 'inset(0 60% 0 0 round 1em)' },
  '18%': { clipPath: 'inset(0 14% 0 2% round 1em)' },
  '32%': { clipPath: 'inset(0 0 0 34% round 1em)' },
  '50%': { clipPath: 'inset(0 0 0 60% round 1em)' },
  '68%': { clipPath: 'inset(0 2% 0 14% round 1em)' },
  '82%': { clipPath: 'inset(0 34% 0 0 round 1em)' },
})
const count = stylex.keyframes({ '33.3%': { translate: '0 0' }, '66.6%': { translate: '0.37em 0' } })
const spin = stylex.keyframes({ to: { transform: 'rotate(1turn)' } })

const styles = stylex.create({
  mark: {
    '--k': `calc(1 - 0.42 * ${O})`,
    '--cut': `calc(0.05 * ${O})`,
    position: 'relative',
    display: 'inline-block',
    flex: 'none',
    width: '1em',
    height: '1em',
    // Forced colours would paint the strokes like the page.
    forcedColorAdjust: 'none',
    // Orbit: each state is a circle, and the strokes are cut out of it.
    '::before': {
      content: '""',
      boxSizing: 'border-box',
      position: 'absolute',
      inset: 0,
      borderWidth: '0.13em',
      borderStyle: 'solid',
      borderColor: 'currentColor',
      borderRadius: '50%',
      scale: O,
      transitionProperty: 'border-width, scale',
      transitionDuration: { default: TURN, [REDUCED]: '0s' },
      transitionTimingFunction: OUT,
    },
  },
  bare: { '--k': 1, '--cut': 0, color: { default: null, [FORCED]: 'ButtonText' }, '::before': { scale: 0 } },
  // Measured from the middle, in em.
  stroke: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 'calc(var(--w) * var(--k) * 1em)',
    height: 'calc(var(--h) * var(--k) * 1em)',
    marginLeft: 'calc(var(--w) * var(--k) * -0.5em)',
    marginTop: 'calc(var(--h) * var(--k) * -0.5em)',
    translate: 'calc(var(--x, 0) * var(--k) * 1em) calc(var(--y, 0) * var(--k) * 1em)',
    rotate: 'var(--a, 0deg)',
    borderRadius: `calc(1em * (1 - ${P}))`,
    backgroundColor: 'currentColor',
    transitionProperty: 'width, height, margin, translate, rotate, opacity',
    transitionDuration: { default: `calc(${TURN} * (1 - 0.3 * ${P}))`, [REDUCED]: '0s' },
    transitionTimingFunction: OUT,
  },
  late: { transitionDelay: { default: `calc(50ms * (1 - ${P}))`, [REDUCED]: '0s' } },
  hole: {
    backgroundColor: {
      default: `color-mix(in srgb, ${color['--os-bg']} calc(100% * ${O}), currentColor)`,
      [FORCED]: `color-mix(in srgb, Canvas calc(100% * ${O}), currentColor)`,
    },
  },
})

const rings = stylex.create({
  none: { '::before': { scale: 0 } },
  idle: {},
  queued: { '::before': { borderStyle: 'dashed', rotate: '18deg' } },
  running: {
    '::before': {
      borderColor: 'color-mix(in srgb, currentColor 24%, transparent)',
      borderTopColor: 'currentColor',
      scale: O,
      animationName: { default: spin, [REDUCED]: 'none' },
      animationDuration: `calc(${motion['--os-duration-spin']} * ${O})`,
      animationTimingFunction: 'linear',
      animationIterationCount: 'infinite',
    },
  },
  waiting: {},
  approval: {},
  done: { '::before': { borderWidth: '0.5em' } },
  failed: { '::before': { borderWidth: '0.5em' } },
  cancelled: {},
  offline: { '::before': { scale: `calc(0.55 * ${O})` } },
})

const first = stylex.create({
  none: { '--w': 0, '--h': 0 },
  idle: { '--w': `calc(0.36 - 0.36 * ${O} + 0.06 * ${P})`, '--h': `calc(0.36 - 0.36 * ${O} + 0.06 * ${P})` },
  queued: { '--w': `calc(0.24 - 0.24 * ${O} + 0.02 * ${P})`, '--h': `calc(0.24 - 0.24 * ${O} + 0.02 * ${P})`, '--x': -0.22 },
  running: {
    '--w': `calc(1 - ${O} - 0.74 * ${P})`,
    '--h': `calc(0.26 - 0.26 * ${O})`,
    '--x': `calc(-0.37 * ${P})`,
    clipPath: { default: null, [REDUCED]: `inset(0 calc(20% * (1 - ${P})) round calc(1em * (1 - ${P})))` },
    animationName: { default: `${sweep}, ${count}`, [REDUCED]: 'none' },
    animationDuration: `calc(${motion['--os-duration-loop']} * (1 - ${O} - ${P})), calc(${motion['--os-duration-loop']} * 0.65 * ${P})`,
    animationTimingFunction: 'linear, steps(1)',
    animationIterationCount: 'infinite',
  },
  waiting: { '--w': 0.62, '--h': 0.19, '--x': -0.17, '--a': '90deg' },
  approval: { '--w': 0.52, '--h': 0.2, '--y': -0.15, '--a': '90deg' },
  done: { '--w': 0.44, '--h': 'calc(0.16 + var(--cut))', '--x': -0.23, '--y': 0.12, '--a': '45deg' },
  failed: { '--w': 0.84, '--h': 'calc(0.16 + var(--cut))', '--a': '45deg' },
  cancelled: { '--w': 0.72, '--h': 0.16 },
  offline: { '--w': `calc(0.22 - 0.22 * ${O})`, '--h': `calc(0.22 - 0.22 * ${O})` },
})

const second = stylex.create({
  queued: { '--x': 0.22 },
  // Precision: the three places that the first stroke counts.
  running: {
    '--w': `calc(1 - ${O})`,
    '--x': 0,
    opacity: `calc(0.28 * ${P})`,
    backgroundColor: 'transparent',
    backgroundImage: 'linear-gradient(90deg, currentColor 26%, transparent 0 37%, currentColor 0 63%, transparent 0 74%, currentColor 0)',
    clipPath: null,
    animationName: null,
  },
  waiting: { '--x': 0.17 },
  approval: { '--w': 0.2, '--y': 0.36, '--a': '0deg' },
  done: { '--w': 0.82, '--x': 0.12, '--y': -0.02, '--a': '-50deg' },
  failed: { '--a': '-45deg' },
  none: {},
  idle: {},
  cancelled: {},
  offline: {},
})

const tones = stylex.create({
  none: {},
  idle: { color: { default: color['--os-status-backlog'], [FORCED]: 'CanvasText' } },
  queued: { color: { default: color['--os-status-todo'], [FORCED]: 'CanvasText' } },
  running: { color: { default: color['--os-status-progress'], [FORCED]: 'CanvasText' } },
  waiting: { color: { default: color['--os-status-todo'], [FORCED]: 'CanvasText' } },
  approval: { color: { default: color['--os-status-review'], [FORCED]: 'CanvasText' } },
  done: { color: { default: color['--os-status-done'], [FORCED]: 'CanvasText' } },
  failed: { color: { default: color['--os-status-blocked'], [FORCED]: 'CanvasText' } },
  cancelled: { color: { default: color['--os-status-backlog'], [FORCED]: 'CanvasText' } },
  offline: { color: { default: color['--os-status-backlog'], [FORCED]: 'CanvasText' } },
})

type StatusMarkProps = {
  /** none: no strokes, for a mark that comes later. */
  state: AgentState | 'none'
  /** Only the strokes, in the colour of the words, as in a button. Orbit then has no disc behind them. */
  bare?: boolean
}

/** As high as the text around it. It says nothing to a screen reader: the words beside it do. */
export function StatusMark({ state, bare = false }: StatusMarkProps) {
  const hole = !bare && (state === 'done' || state === 'failed') && styles.hole
  return (
    <span aria-hidden {...stylex.props(styles.mark, !bare && tones[state], rings[state], bare && styles.bare, bare && state === 'running' && rings.running)}>
      <span {...stylex.props(styles.stroke, first[state], hole)} />
      <span {...stylex.props(styles.stroke, styles.late, first[state], second[state], hole)} />
    </span>
  )
}

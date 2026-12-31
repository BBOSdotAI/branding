'use client'

import * as stylex from '@stylexjs/stylex'
import { useRef, useState, type PointerEvent } from 'react'
import { color, elevation, motion, size, type } from '../theme/tokens.stylex.ts'
import { useBelowScreen } from '../use-below-screen.ts'
import { useMorph } from './use-morph.ts'

// SVG keeps its own colours in forced colours, where a light line can vanish.
const forced = '@media (forced-colors: active)'
const still = '@media (prefers-reduced-motion: reduce)'
const WIDTH = 600
const HEIGHT = 200

const appear = stylex.keyframes({ from: { opacity: 0 } })

const styles = stylex.create({
  plot: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'auto minmax(0, 1fr)',
    rowGap: size['--os-space-2'],
    columnGap: size['--os-space-4'],
    color: color['--os-muted'],
    fontSize: type['--os-size-small'],
  },
  y: { boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gridColumn: '1', gridRow: '1', justifyContent: 'space-between', marginBlock: '-0.5em', lineHeight: 1, textAlign: 'right' },
  // The drawing runs from left to right in every language, so its labels do too.
  x: { boxSizing: 'border-box', display: 'grid', gridColumn: '2', gridRow: '2', direction: 'ltr', lineHeight: 1 },
  tick: { boxSizing: 'border-box' },
  day: { boxSizing: 'border-box', gridColumn: '1', gridRow: '1', justifySelf: 'start', position: 'relative', whiteSpace: 'nowrap' },
  // Under its point: at 0% the label starts there, at 100% it ends there.
  at: (percent: number) => ({ left: `${percent}%`, transform: `translateX(-${percent}%)` }),
  svg: {
    boxSizing: 'border-box',
    display: 'block',
    gridColumn: '2',
    gridRow: '1',
    width: '100%',
    maxWidth: '100%',
    height: `${HEIGHT}px`,
    overflow: 'visible',
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    touchAction: 'pan-y', // a finger that moves sideways reads the line
  },
  path: { boxSizing: 'border-box', vectorEffect: 'non-scaling-stroke' },
  grid: { stroke: { default: color['--os-border'], [forced]: 'GrayText' }, strokeWidth: '1px' },
  // Wider than the line by the end dot.
  series: {
    boxSizing: 'border-box',
    clipPath: 'inset(-20px)',
    transitionProperty: 'clip-path',
    transitionDuration: { default: motion['--os-duration-reveal'], [still]: '0s' },
    transitionTimingFunction: motion['--os-ease-reveal'],
  },
  waiting: {
    clipPath: { default: 'inset(-20px calc(100% + 20px) -20px -20px)', [still]: 'inset(-20px)', '@media print': 'inset(-20px)' },
    transitionDuration: '0s',
  },
  line: {
    stroke: { default: color['--os-accent'], [forced]: 'CanvasText' },
    strokeWidth: '2px',
    // useMorph() reads the time from here, and moves the line itself.
    transitionProperty: 'none',
    transitionDuration: { default: motion['--os-duration-reveal'], [still]: '0s' },
  },
  dot: { stroke: { default: color['--os-accent'], [forced]: 'CanvasText' }, strokeWidth: '8px' },
  // Over the drawing: the point nearest to the pointer.
  layer: {
    boxSizing: 'border-box',
    gridColumn: '2',
    gridRow: '1',
    position: 'relative',
    direction: 'ltr',
    pointerEvents: 'none',
    animationName: { default: appear, [still]: 'none' },
    animationDuration: motion['--os-duration-fast'],
  },
  moves: {
    boxSizing: 'border-box',
    position: 'absolute',
    transitionProperty: 'left, top, transform',
    transitionDuration: { default: motion['--os-duration-fast'], [still]: '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  place: (left: number, top: number) => ({ left: `${left}%`, top: `${top}%` }),
  guide: { top: 0, bottom: 0, width: 0, borderLeftWidth: '1px', borderLeftStyle: 'dashed', borderLeftColor: color['--os-border-strong'] },
  mark: {
    width: '10px',
    height: '10px',
    margin: '-5px',
    borderRadius: size['--os-radius-full'],
    backgroundColor: { default: color['--os-accent'], [forced]: 'CanvasText' },
    boxShadow: `0 0 0 2px ${color['--os-surface']}`,
  },
  value: {
    display: 'flex',
    gap: size['--os-space-1'],
    paddingBlock: size['--os-space-1'],
    paddingInline: size['--os-space-2'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius-sm'],
    backgroundColor: color['--os-text'],
    boxShadow: elevation['--os-shadow-card'],
    color: `color-mix(in srgb, ${color['--os-bg']} 75%, ${color['--os-text']})`,
    lineHeight: 1.5,
    whiteSpace: 'nowrap',
  },
  // Above its point, or under it near the top. It never leaves the sides of the plot.
  beside: (left: number, above: boolean) => ({ transform: `translate(-${left}%, ${above ? 'calc(-100% - 12px)' : '12px'})` }),
  number: { boxSizing: 'border-box', color: color['--os-bg'], fontWeight: 500 },
})

const round = (value: number) => Math.round(value * 100) / 100

/** The points that get a label under the plot: the first, the last and evenly between them. */
function namedPoints(labels: string[]) {
  // shortcut: counts characters, not pixels (a narrow screen holds about 30); measure in the browser when labels of wide letters overlap.
  const fit = Math.min(7, Math.max(2, Math.floor(30 / (Math.max(0, ...labels.map((label) => label.length)) + 1))))
  const last = labels.length - 1
  const step = Math.max(1, Math.ceil(last / (fit - 1)))
  const named: number[] = []
  for (let index = 0; index < last; index += step) named.push(index)
  if (named.length > 1 && last - named.at(-1)! < step) named.pop()
  if (last >= 0) named.push(last)
  return named
}

/** The drawing of LineChart. "top" is the top of the y axis. */
export function LineChartPlot({ label, points, top }: { label: string; points: { label: string; value: number | null }[]; top: number }) {
  const svg = useRef<SVGSVGElement>(null)
  const waiting = useBelowScreen(svg)
  const [active, setActive] = useState<number | null>(null)
  const share = (index: number) => points.length > 1 ? index / (points.length - 1) : 0.5
  const places = points.map(({ value }, index) =>
    value === null ? null : { x: round(share(index) * WIDTH), y: round(HEIGHT - Math.min(Math.max(value / top, 0), 1) * HEIGHT) })
  // A point with a gap on both sides has no line, so it gets a dot.
  const alone = (index: number) => !places[index - 1] && !places[index + 1]
  const line = places.map((place, index) => {
    if (!place || alone(index)) return ''
    return `${places[index - 1] ? 'L' : 'M'}${place.x} ${place.y}`
  }).join('')
  const end = places.findLast((place) => place !== null)
  const dots = places.map((place, index) => place && (place === end || alone(index)) ? `M${place.x} ${place.y}h.01` : '').join('')
  const morph = useMorph(places.map((place) => place && place.y), WIDTH, [line, dots])
  const near = active === null ? null : places[active]
  const read = (event: PointerEvent<SVGSVGElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - left) / width * WIDTH
    const far = places.map((place) => place ? Math.abs(place.x - x) : Infinity)
    setActive(end ? far.indexOf(Math.min(...far)) : null)
  }
  return (
    <div {...stylex.props(styles.plot)}>
      <div aria-hidden="true" {...stylex.props(styles.y)}>
        {[top, top / 2, 0].map((value) => <span key={value} {...stylex.props(styles.tick)}>{value}</span>)}
      </div>
      <svg
        ref={svg}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={label}
        onPointerDown={read}
        onPointerMove={read}
        // A finger that lifts leaves the value on the screen, to be read.
        onPointerLeave={(event) => { if (event.pointerType !== 'touch') setActive(null) }}
        onPointerCancel={() => setActive(null)}
        {...stylex.props(styles.svg)}
      >
        <path {...stylex.props(styles.path, styles.grid)} d="M0 0H600M0 100H600M0 200H600" />
        {end && (
          <g {...stylex.props(styles.series, waiting && styles.waiting)}>
            <path ref={morph.line} {...stylex.props(styles.path, styles.line)} d={line} />
            <path ref={morph.dot} {...stylex.props(styles.path, styles.dot)} d={dots} />
          </g>
        )}
      </svg>
      <div aria-hidden="true" {...stylex.props(styles.x)}>
        {namedPoints(points.map((point) => point.label)).map((index) => <span key={index} {...stylex.props(styles.day, styles.at(round(share(index) * 100)))}>{points[index].label}</span>)}
      </div>
      {near && (
        <div aria-hidden="true" {...stylex.props(styles.layer)}>
          <span {...stylex.props(styles.moves, styles.guide, styles.place(near.x / WIDTH * 100, 0))} />
          <span {...stylex.props(styles.moves, styles.mark, styles.place(near.x / WIDTH * 100, near.y / HEIGHT * 100))} />
          <span {...stylex.props(styles.moves, styles.value, styles.place(near.x / WIDTH * 100, near.y / HEIGHT * 100), styles.beside(near.x / WIDTH * 100, near.y > HEIGHT / 4))}>
            <strong {...stylex.props(styles.number)}>{points[active!].value}</strong> {points[active!].label}
          </span>
        </div>
      )}
    </div>
  )
}

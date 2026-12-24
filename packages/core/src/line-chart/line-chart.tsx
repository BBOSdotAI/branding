import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { tableStyles } from '../table-styles.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

// SVG keeps its own colours in forced colours, where a light line can vanish.
const forced = '@media (forced-colors: active)'

const styles = stylex.create({
  figure: { gap: size['--os-space-4'] },
  summary: { boxSizing: 'border-box', fontSize: type['--os-size-ui'] },
  plot: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'auto minmax(0, 1fr)',
    rowGap: size['--os-space-2'],
    columnGap: size['--os-space-4'],
    color: color['--os-muted'],
    fontSize: type['--os-size-small'],
  },
  y: { boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', marginBlock: '-0.5em', lineHeight: 1, textAlign: 'right' },
  // The drawing runs from left to right in every language, so its labels do too.
  x: { boxSizing: 'border-box', display: 'grid', gridColumn: '2', direction: 'ltr', lineHeight: 1 },
  tick: { boxSizing: 'border-box' },
  day: { boxSizing: 'border-box', gridColumn: '1', gridRow: '1', justifySelf: 'start', position: 'relative', whiteSpace: 'nowrap' },
  // Under its point: at 0% the label starts there, at 100% it ends there.
  at: (percent: number) => ({ left: `${percent}%`, transform: `translateX(-${percent}%)` }),
  svg: {
    boxSizing: 'border-box',
    display: 'block',
    width: '100%',
    maxWidth: '100%',
    height: '200px',
    overflow: 'visible',
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  },
  path: { boxSizing: 'border-box', vectorEffect: 'non-scaling-stroke' },
  grid: { stroke: { default: color['--os-border'], [forced]: 'GrayText' }, strokeWidth: '1px' },
  line: { stroke: { default: color['--os-text'], [forced]: 'CanvasText' }, strokeWidth: '2px' },
  dot: { stroke: { default: color['--os-text'], [forced]: 'CanvasText' }, strokeWidth: '8px' },
  hit: {
    stroke: { default: 'transparent', ':hover': `color-mix(in srgb, ${color['--os-text']} 24%, transparent)` },
    strokeWidth: '24px',
    pointerEvents: 'stroke',
  },
  details: { boxSizing: 'border-box', margin: 0 },
  toggle: {
    boxSizing: 'border-box',
    width: 'fit-content',
    margin: 0,
    color: color['--os-muted'],
    cursor: 'pointer',
    fontSize: type['--os-size-ui'],
    lineHeight: size['--os-control'],
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
})

export type LineChartProps = Omit<ComponentProps<'figure'>, 'title' | 'children'> & {
  title: Exclude<ReactNode, null | undefined | boolean>
  /** The number to read first: "17 completed on Sunday". */
  summary?: ReactNode
  /** What the drawing says to a screen reader. */
  label: string
  /** In order of time. Values are 0 or more; null is a gap. */
  points: { label: string, value: number | null }[]
  /** The top of the y axis. Without it, a round number above the largest value. */
  max?: number
  /** These three replace the English words when the project has its own language. */
  dataLabel?: string
  labelHeader?: string
  valueHeader?: string
}

/** 1, 2 or 5 times a power of ten, at or above the largest value. */
function axisTop(values: number[], max = 0) {
  if (max > 0 && max < Infinity) return max
  const largest = Math.max(0, ...values)
  if (!largest) return 1
  const power = 10 ** Math.floor(Math.log10(largest))
  return [1, 2, 5, 10].map((step) => step * power).find((top) => top >= largest)!
}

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

const round = (value: number) => Math.round(value * 100) / 100

export function LineChart({ title, summary, label, points, max, dataLabel = 'View data', labelHeader = 'Label', valueHeader = 'Value', className, ...props }: LineChartProps) {
  const known = points.map((point) => Number.isFinite(point.value) ? point.value! : null)
  const top = axisTop(known.filter((value) => value !== null), max)
  const share = (index: number) => points.length > 1 ? index / (points.length - 1) : 0.5
  const places = known.map((value, index) =>
    value === null ? null : { at: `${round(share(index) * 600)} ${round(200 - Math.min(Math.max(value / top, 0), 1) * 200)}`, title: `${points[index].label}: ${value}` })
  // A point with a gap on both sides is drawn as a dot.
  const line = places.map((place, index) => {
    if (!place) return ''
    const joined = !!places[index - 1]
    return `${joined ? 'L' : 'M'}${place.at}${joined || places[index + 1] ? '' : 'h.01'}`
  }).join('')
  const drawn = places.filter((place) => place !== null)
  return (
    <figure {...props} className={classNames(stylex.props(cardStyles.card, styles.figure).className, className)}>
      <figcaption {...stylex.props(cardStyles.between)}>
        <span {...stylex.props(cardStyles.mono, cardStyles.eyebrow)}>{title}</span>
        {hasContent(summary) && <span {...stylex.props(styles.summary)}>{summary}</span>}
      </figcaption>
      <div {...stylex.props(styles.plot)}>
        <div aria-hidden="true" {...stylex.props(styles.y)}>
          {[top, top / 2, 0].map((value) => <span key={value} {...stylex.props(styles.tick)}>{value}</span>)}
        </div>
        <svg viewBox="0 0 600 200" preserveAspectRatio="none" role="img" aria-label={label} {...stylex.props(styles.svg)}>
          <path {...stylex.props(styles.path, styles.grid)} d="M0 0H600M0 100H600M0 200H600" />
          {drawn.length > 0 && (
            <>
              <path {...stylex.props(styles.path, styles.line)} d={line} />
              <path {...stylex.props(styles.path, styles.dot)} d={`M${drawn.at(-1)!.at}h.01`} />
            </>
          )}
          {drawn.map((place) => (
            <path key={place.at} {...stylex.props(styles.path, styles.hit)} d={`M${place.at}h.01`}><title>{place.title}</title></path>
          ))}
        </svg>
        <div aria-hidden="true" {...stylex.props(styles.x)}>
          {namedPoints(points.map((point) => point.label)).map((index) => <span key={index} {...stylex.props(styles.day, styles.at(round(share(index) * 100)))}>{points[index].label}</span>)}
        </div>
      </div>
      <details {...stylex.props(styles.details)}>
        <summary {...stylex.props(styles.toggle)}>{dataLabel}</summary>
        <table {...stylex.props(tableStyles.table)}>
          <thead {...stylex.props(tableStyles.part)}>
            <tr {...stylex.props(tableStyles.part)}>
              <th scope="col" {...stylex.props(tableStyles.cell, tableStyles.head)}>{labelHeader}</th>
              <th scope="col" {...stylex.props(tableStyles.cell, tableStyles.head, tableStyles.numeric)}>{valueHeader}</th>
            </tr>
          </thead>
          <tbody {...stylex.props(tableStyles.part)}>
            {points.map((point, index) => (
              <tr key={index} {...stylex.props(tableStyles.row)}>
                <td {...stylex.props(tableStyles.cell, index === points.length - 1 && tableStyles.last)}>{point.label}</td>
                <td {...stylex.props(tableStyles.cell, tableStyles.numeric, index === points.length - 1 && tableStyles.last)}>{known[index] ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}

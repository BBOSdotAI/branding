import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { RollingText } from '../rolling-text.tsx'
import { tableStyles } from '../table-styles.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'
import { LineChartPlot } from './line-chart-plot.tsx'

const styles = stylex.create({
  figure: { gap: size['--os-space-4'] },
  summary: { boxSizing: 'border-box', fontSize: type['--os-size-ui'] },
  details: { boxSizing: 'border-box', margin: 0 },
  toggle: {
    boxSizing: 'border-box',
    width: 'fit-content',
    margin: 0,
    color: color['--os-muted'],
    cursor: 'pointer',
    fontSize: type['--os-size-ui'],
    lineHeight: size['--os-control'],
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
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

export function LineChart({ title, summary, label, points, max, dataLabel = 'View data', labelHeader = 'Label', valueHeader = 'Value', className, ...props }: LineChartProps) {
  const known = points.map((point) => Number.isFinite(point.value) ? point.value! : null)
  const top = axisTop(known.filter((value) => value !== null), max)
  return (
    <figure {...props} className={classNames(stylex.props(cardStyles.card, styles.figure).className, className)}>
      <figcaption {...stylex.props(cardStyles.between)}>
        <span {...stylex.props(cardStyles.mono, cardStyles.eyebrow)}>{title}</span>
        {hasContent(summary) && <span {...stylex.props(styles.summary)}>{typeof summary === 'string' || typeof summary === 'number' ? <RollingText text={String(summary)} /> : summary}</span>}
      </figcaption>
      <LineChartPlot label={label} points={points.map((point, index) => ({ label: point.label, value: known[index] }))} top={top} />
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

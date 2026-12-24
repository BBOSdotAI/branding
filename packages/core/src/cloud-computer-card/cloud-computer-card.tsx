import * as stylex from '@stylexjs/stylex'
import { Fragment, type ComponentProps, type ReactNode } from 'react'
import { barStyles } from '../bar-styles.ts'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { factsStyles } from '../facts-styles.ts'
import { size } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  usage: { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: size['--os-space-4'] },
  bar: { flex: 1, minWidth: 0 },
  percent: { boxSizing: 'border-box', minWidth: '5ch', textAlign: 'right' }, // the bars end at the same place for 6% and 100%
})

const LABELS = { cpu: 'CPU', memory: 'Memory', storage: 'Storage', unknown: 'n/a' }
const METRICS = ['cpu', 'memory', 'storage'] as const

export type CloudComputerCardProps = Omit<ComponentProps<'article'>, 'children'> & {
  name: string
  /** Use in percent, 0 to 100. null or undefined when not known. */
  cpu: number | null | undefined
  memory: number | null | undefined
  storage: number | null | undefined
  /** Replace the English words when the project has its own language. */
  labels?: Partial<typeof LABELS>
  /** An svg with its own size, 16px as a rule. */
  icon?: ReactNode
  titleAs?: 'h2' | 'h3'
}

export function CloudComputerCard({ name, cpu, memory, storage, labels, icon, titleAs: Heading = 'h3', className, ...props }: CloudComputerCardProps) {
  const values = { cpu, memory, storage }
  const text = { ...LABELS, ...labels }
  return (
    <article {...props} className={classNames(stylex.props(cardStyles.card).className, className)}>
      <Heading {...stylex.props(cardStyles.heading, cardStyles.title)}>{icon}{name}</Heading>
      <dl {...stylex.props(factsStyles.list)}>
        {METRICS.map((metric) => {
          const value = values[metric]
          return (
            <Fragment key={metric}>
              <dt {...stylex.props(factsStyles.term)}>{text[metric]}</dt>
              <dd {...stylex.props(factsStyles.value, styles.usage)}>
                {typeof value === 'number' && Number.isFinite(value)
                  ? <><meter {...stylex.props(barStyles.bar, styles.bar)} value={value} max={100} aria-label={text[metric]} /><span {...stylex.props(styles.percent)}>{`${Math.round(value)}%`}</span></>
                  : text.unknown}
              </dd>
            </Fragment>
          )
        })}
      </dl>
    </article>
  )
}

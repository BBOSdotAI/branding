import { Fragment, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

const LABELS = { cpu: 'CPU', memory: 'Memory', storage: 'Storage' }

type Metric = keyof typeof LABELS

type CloudComputerCardProps = Omit<ComponentProps<'article'>, 'children'> & Record<Metric, number | null | undefined> & {
  name: string
  /** Replace the English labels when the project has its own language. */
  labels?: Partial<typeof LABELS>
  /** <Cloud className="os-icon" aria-hidden /> */
  icon?: ReactNode
}

/** Use in percent, 0 to 100. A missing value shows "n/a" and no bar, because an empty bar reads as 0. */
export function CloudComputerCard({ name, cpu, memory, storage, labels, icon, className, ...props }: CloudComputerCardProps) {
  const values = { cpu, memory, storage }
  return (
    <article className={cn('os-card', className)} {...props}>
      <h3 className="os-card-title">{icon}{name}</h3>
      <dl className="os-facts">
        {(Object.keys(LABELS) as Metric[]).map((metric) => {
          const label = labels?.[metric] ?? LABELS[metric]
          const value = values[metric]
          return (
            <Fragment key={metric}>
              <dt>{label}</dt>
              <dd className="os-usage">
                {typeof value === 'number' && Number.isFinite(value)
                  ? <><meter className="os-bar" value={value} max={100} aria-label={label} /><span>{`${Math.round(value)}%`}</span></>
                  : 'n/a'}
              </dd>
            </Fragment>
          )
        })}
      </dl>
    </article>
  )
}

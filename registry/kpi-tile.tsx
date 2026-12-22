import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type KpiTileProps = Omit<ComponentProps<'article'>, 'children'> & {
  label: string
  value: string | number
  /** Says what it is compared with: "+8 vs last week". */
  change?: string
}

/** Lay tiles out in <div className="os-grid">. */
export function KpiTile({ label, value, change, className, ...props }: KpiTileProps) {
  return (
    <article className={cn('os-card', className)} {...props}>
      <p className="os-eyebrow">{label}</p>
      <p className="os-kpi-value">{value}</p>
      {change && <p className="os-muted os-text-ui">{change}</p>}
    </article>
  )
}

import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type TaskProgressProps = Omit<ComponentProps<'article'>, 'title' | 'children'> & {
  title: string
  /** Steps that are finished now. Never move it on a timer. */
  done: number
  total: number
  /** Replaces the English word when the project has its own language. */
  unit?: string
  /** <ListChecks className="os-icon" aria-hidden /> */
  icon?: ReactNode
}

export function TaskProgress({ title, done, total, unit = 'steps', icon, className, ...props }: TaskProgressProps) {
  return (
    <article className={cn('os-card', className)} {...props}>
      <div className="os-row os-row-between">
        <h3 className="os-card-title">{icon}{title}</h3>
        <span className="os-muted os-text-ui">{`${done}/${total} ${unit}`}</span>
      </div>
      <progress className="os-bar" value={done} max={total} aria-label={title} />
    </article>
  )
}

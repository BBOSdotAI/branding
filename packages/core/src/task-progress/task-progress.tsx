import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { barStyles } from '../bar-styles.ts'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'

export type TaskProgressProps = Omit<ComponentProps<'article'>, 'title' | 'children'> & {
  title: string
  /** Steps that are finished now. Never move it on a timer. */
  done: number
  total: number
  /** Replaces the English word when the project has its own language. */
  unit?: string
  /** An svg with its own size, 16px as a rule. */
  icon?: ReactNode
  titleAs?: 'h2' | 'h3'
}

export function TaskProgress({ title, done, total, unit = 'steps', icon, titleAs: Heading = 'h3', className, ...props }: TaskProgressProps) {
  return (
    <article {...props} className={classNames(stylex.props(cardStyles.card).className, className)}>
      <div {...stylex.props(cardStyles.between)}>
        <Heading {...stylex.props(cardStyles.heading, cardStyles.title)}>{icon}{title}</Heading>
        <span {...stylex.props(cardStyles.muted)}>{`${done}/${total} ${unit}`}</span>
      </div>
      {total > 0 && <progress {...stylex.props(barStyles.bar)} value={done} max={total} aria-label={title} />}
    </article>
  )
}

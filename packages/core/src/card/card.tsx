import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  row: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: size['--os-space-2'] },
  status: { fontSize: type['--os-size-ui'] },
})

export type CardProps = Omit<ComponentProps<'article'>, 'title'> & {
  title?: ReactNode
  /** Above the title, such as an AgentStatus. */
  status?: ReactNode
  /** The level of the heading. The look stays the same. */
  titleAs?: 'h2' | 'h3'
  description?: ReactNode
  /** The row of buttons and links at the bottom. */
  actions?: ReactNode
  as?: 'article' | 'div' | 'section'
}

export function Card({ status, title, titleAs: Heading = 'h3', description, actions, as: Tag = 'article', className, children, ...props }: CardProps) {
  const Element = Tag as 'article'
  return (
    <Element {...props} className={classNames(stylex.props(cardStyles.card).className, className)}>
      {hasContent(status) && <div {...stylex.props(styles.row, styles.status)}>{status}</div>}
      {hasContent(title) && <Heading {...stylex.props(cardStyles.heading)}>{title}</Heading>}
      {hasContent(description) && <div {...stylex.props(cardStyles.muted)}>{description}</div>}
      {children}
      {hasContent(actions) && <div {...stylex.props(styles.row)}>{actions}</div>}
    </Element>
  )
}

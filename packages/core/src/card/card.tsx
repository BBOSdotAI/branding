import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { size } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  actions: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: size['--os-space-2'] },
})

export type CardProps = Omit<ComponentProps<'article'>, 'title'> & {
  title?: ReactNode
  /** The level of the heading. The look stays the same. */
  titleAs?: 'h2' | 'h3'
  description?: ReactNode
  /** The row of buttons and links at the bottom. */
  actions?: ReactNode
  as?: 'article' | 'div' | 'section'
}

export function Card({ title, titleAs: Heading = 'h3', description, actions, as: Tag = 'article', className, children, ...props }: CardProps) {
  const Element = Tag as 'article'
  return (
    <Element {...props} className={classNames(stylex.props(cardStyles.card).className, className)}>
      {hasContent(title) && <Heading {...stylex.props(cardStyles.heading)}>{title}</Heading>}
      {hasContent(description) && <div {...stylex.props(cardStyles.muted)}>{description}</div>}
      {children}
      {hasContent(actions) && <div {...stylex.props(styles.actions)}>{actions}</div>}
    </Element>
  )
}

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  label: { fontWeight: 400, textTransform: 'uppercase' },
  value: { boxSizing: 'border-box', margin: 0, fontSize: type['--os-size-h2'], fontWeight: 600, lineHeight: 1.2 },
})

export type KpiTileProps = Omit<ComponentProps<'article'>, 'children'> & {
  /** What is counted: "Open tasks". */
  label: Exclude<ReactNode, null | undefined | boolean>
  value: Exclude<ReactNode, null | undefined | boolean>
  /** Compared with which period: "+8 vs last week". */
  change?: ReactNode
}

export function KpiTile({ label, value, change, className, ...props }: KpiTileProps) {
  return (
    <article {...props} className={classNames(stylex.props(cardStyles.card).className, className)}>
      <div {...stylex.props(cardStyles.mono, styles.label)}>{label}</div>
      <div {...stylex.props(styles.value)}>{value}</div>
      {hasContent(change) && <div {...stylex.props(cardStyles.muted)}>{change}</div>}
    </article>
  )
}

import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { RollingText } from '../rolling-text.tsx'
import { type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  value: { boxSizing: 'border-box', margin: 0, fontSize: type['--os-size-h2'], fontWeight: 500, letterSpacing: type['--os-tracking-h1'], lineHeight: 1.2 },
})

export type KpiTileProps = Omit<ComponentProps<'article'>, 'children'> & {
  /** What is counted: "Open tasks". */
  label: Exclude<ReactNode, null | undefined | boolean>
  /** A number or a text rolls when it changes. */
  value: Exclude<ReactNode, null | undefined | boolean>
  /** Compared with which period: "+8 vs last week". */
  change?: ReactNode
}

export function KpiTile({ label, value, change, className, ...props }: KpiTileProps) {
  return (
    <article {...props} className={classNames(stylex.props(cardStyles.card).className, className)}>
      <div {...stylex.props(cardStyles.mono, cardStyles.eyebrow)}>{label}</div>
      <div {...stylex.props(styles.value)}>{typeof value === 'string' || typeof value === 'number' ? <RollingText text={String(value)} /> : value}</div>
      {hasContent(change) && <div {...stylex.props(cardStyles.muted)}>{change}</div>}
    </article>
  )
}

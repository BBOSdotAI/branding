import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement } from 'react'
import { StatusBadge, type Status } from '../badge/badge.tsx'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  board: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[hidden]': 'none' },
    // Five columns fit in 1120px.
    gridAutoColumns: 'minmax(216px, 1fr)',
    gridAutoFlow: 'column',
    gap: size['--os-space-2'],
    margin: 0,
    overflowX: 'auto',
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
  column: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'start',
    gap: size['--os-space-2'],
    padding: size['--os-space-2'],
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-surface'],
  },
  head: { boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: size['--os-space-8'] },
  // :is() outranks the border colour of the badge, whichever rule comes first in the stylesheet.
  status: { borderColor: { default: null, ':is(h2)': 'transparent' }, textWrap: 'balance' },
})

export type KanbanBoardProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Names the board, which scrolls sideways. */
  label: string
  /** One column per status, in this order. The header shows the status, so the cards leave it out. */
  columns: { status: Status, statusLabel?: string, cards: ReactElement[] }[]
}

export function KanbanBoard({ label, columns, className, ...props }: KanbanBoardProps) {
  return (
    <div role="region" aria-label={label} tabIndex={0} {...props} className={classNames(stylex.props(styles.board).className, className)}>
      {columns.map((column) => (
        <section key={column.status} {...stylex.props(styles.column)}>
          <header {...stylex.props(styles.head)}>
            <StatusBadge as="h2" status={column.status} className={stylex.props(styles.status).className}>{column.statusLabel}</StatusBadge>
            <span {...stylex.props(cardStyles.mono)}>{column.cards.length}</span>
          </header>
          {column.cards}
        </section>
      ))}
    </div>
  )
}

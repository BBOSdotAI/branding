import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  header: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[hidden]': 'none' },
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: size['--os-space-6'],
    margin: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  row: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: size['--os-space-2'] },
  heading: {
    boxSizing: 'border-box',
    margin: 0,
    fontFamily: type['--os-font-display'],
    fontSize: type['--os-size-h2'],
    fontWeight: 500,
    letterSpacing: type['--os-tracking-h1'],
    lineHeight: 1.2,
    textWrap: 'balance',
  },
  side: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: size['--os-space-4'] },
  note: {
    boxSizing: 'border-box',
    margin: 0,
    color: color['--os-muted'],
    fontFamily: type['--os-font-mono'],
    fontSize: type['--os-size-small'],
    textTransform: 'uppercase',
  },
  filters: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: size['--os-space-4'] },
})

export type PageHeaderProps = Omit<ComponentProps<'header'>, 'title'> & {
  /** The h1 of the page. */
  title: Exclude<ReactNode, null | undefined | boolean>
  /** 'h2' where the page already has its h1. The look stays the same. */
  titleAs?: 'h1' | 'h2'
  /** A small line beside the title: a period, a count, "Example data". */
  note?: ReactNode
  /** A row under the title, for what narrows the content below. */
  filters?: ReactNode
}

/** children are the actions of the page, at the far end of the title. */
export function PageHeader({ title, titleAs: Heading = 'h1', note, filters, className, children, ...props }: PageHeaderProps) {
  return (
    <header {...props} className={classNames(stylex.props(styles.header).className, className)}>
      <div {...stylex.props(styles.row)}>
        <Heading {...stylex.props(styles.heading)}>{title}</Heading>
        {(hasContent(note) || hasContent(children)) && (
          <div {...stylex.props(styles.side)}>
            {hasContent(note) && <p {...stylex.props(styles.note)}>{note}</p>}
            {children}
          </div>
        )}
      </div>
      {hasContent(filters) && <div {...stylex.props(styles.filters)}>{filters}</div>}
    </header>
  )
}

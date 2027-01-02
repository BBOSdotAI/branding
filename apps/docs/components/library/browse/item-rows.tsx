import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { type MouseEvent, type PointerEvent, useRef, useState } from 'react'
import { ItemActions, onItself } from '@/components/library/browse/item-actions'
import { placePeek, RowPeek } from '@/components/library/browse/row-peek'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import type { CardItem } from '@/lib/library-cards'
import { media } from '../../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  table: { width: '100%', borderCollapse: 'separate', borderSpacing: 0, fontSize: 'var(--os-size-ui)' },
  head: { position: 'absolute', width: '1px', height: '1px', padding: 0, overflow: 'hidden', clipPath: 'inset(50%)' },
  row: { cursor: 'pointer' },
  cell: {
    height: '48px',
    paddingBlock: 'var(--os-space-1)',
    paddingInline: '0 var(--os-space-4)',
    borderTopWidth: 'var(--os-stroke)',
    borderTopStyle: 'solid',
    borderTopColor: 'var(--os-border)',
    backgroundColor: { default: 'transparent', ':is(tr:hover *)': 'var(--os-tile)' },
    color: 'var(--os-muted)',
    whiteSpace: 'nowrap',
    textAlign: 'start',
  },
  name: { width: { default: '100%', [media.tablet]: '200px' }, minWidth: { default: 0, [media.tablet]: '200px' }, paddingInlineStart: '12px', fontWeight: 400 },
  link: { color: 'var(--os-text)', fontWeight: 500, textDecoration: { default: 'none', ':hover': 'underline' }, textUnderlineOffset: '3px' },
  text: { display: { default: 'none', [media.tablet]: 'table-cell' }, width: '100%', maxWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' },
  short: { display: { default: 'none', [media.desktop]: 'table-cell' }, width: '124px', minWidth: '124px' },
  kind: { display: { default: 'none', [media.wide]: 'table-cell' } },
  new: { color: 'var(--os-text)', fontWeight: 500 },
  actions: { width: { default: '76px', '@media (pointer: coarse)': '108px' }, paddingInlineEnd: 'var(--os-space-1)' },
})

type ItemRowsProps = { items: CardItem[], onLook: (item: CardItem) => void }

/** The list view: one line for each item. */
export function ItemRows({ items, onLook }: ItemRowsProps) {
  const t = useTranslations('library')
  const peek = useRef<HTMLDivElement>(null)
  const [pointed, setPointed] = useState<CardItem>()

  const leave = () => { delete peek.current!.dataset.on }
  function point(event: PointerEvent<HTMLElement>) {
    const row = (event.target as Element).closest<HTMLElement>('tr[data-item]')
    const end = row?.querySelector<HTMLElement>('[data-after]')?.offsetLeft
    // Over the buttons at the end it would be in the way of their names.
    if (event.pointerType === 'touch' || !row || !end || (event.target as Element).closest('button')) return leave()
    setPointed(items.find(({ id }) => id === row.dataset.item))
    placePeek(peek.current!, event.clientX, event.clientY, row.getBoundingClientRect().left + end)
  }
  const press = (event: MouseEvent, item: CardItem) => {
    if (!onItself(event)) return
    leave()
    onLook(item)
  }

  return (
    <>
      <table {...stylex.props(styles.table)}>
        <thead {...stylex.props(styles.head)}>
          <tr>{(['card.name', 'card.description', 'browse.kind', 'topic', 'browse.status', 'card.actions'] as const).map((key) => <th key={key} scope="col">{t(key)}</th>)}</tr>
        </thead>
        <tbody onPointerMove={point} onPointerOver={point} onPointerLeave={leave}>
          {items.map((item) => (
            <tr key={item.id} data-item={item.id} onClick={(event) => press(event, item)} {...stylex.props(styles.row)}>
              <th scope="row" {...stylex.props(styles.cell, styles.name)}><Link href={item.href} lang={item.lang} {...stylex.props(styles.link)}>{item.name}</Link></th>
              <td lang={item.lang} {...stylex.props(styles.cell, styles.text)}>{item.description}</td>
              <td data-after {...stylex.props(styles.cell, styles.short, styles.kind)}>{t(`kinds.${item.kind}.title`)}</td>
              <td {...stylex.props(styles.cell, styles.short)}>{t(`groups.${item.group}`)}</td>
              <td {...stylex.props(styles.cell, styles.short, item.fresh && styles.new)}>{t(`status.${item.fresh ? 'new' : item.status}`)}</td>
              <td {...stylex.props(styles.cell, styles.actions)}><ItemActions item={item} onLook={onLook} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <RowPeek ref={peek} item={pointed} />
    </>
  )
}

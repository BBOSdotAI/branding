import * as stylex from '@stylexjs/stylex'
import { ItemCard } from '@/components/library/browse/item-card'
import type { CardItem } from '@/lib/library-cards'
import type { Shown } from '@/lib/library-overview'
import { media } from '../../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  list: {
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.tablet]: 'repeat(2, minmax(0, 1fr))', [media.wide]: 'repeat(4, minmax(0, 1fr))' },
    gridAutoRows: { default: '290px', [media.tablet]: '312px' },
    gridAutoFlow: 'dense',
    gap: '10px',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
  },
})

type ItemCardsProps = { items: Shown[], onLook: (item: CardItem) => void }

/** The grid view. Every row is as high as the others. */
export function ItemCards({ items, onLook }: ItemCardsProps) {
  return <ul {...stylex.props(styles.list)}>{items.map(({ item, size }) => <ItemCard key={item.id} item={item} size={size} onLook={onLook} />)}</ul>
}

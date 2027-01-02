import * as stylex from '@stylexjs/stylex'
import { ArrowRight } from 'lucide-react'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import type { CardItem } from '@/components/library/resource-card'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  list: { margin: 0, padding: 0, listStyleType: 'none' },
  row: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr) 16px', [media.tablet]: '200px minmax(0, 1fr) 16px' },
    alignItems: 'center',
    columnGap: 'var(--os-space-4)',
    padding: '12px',
    borderTopWidth: 'var(--os-stroke)',
    borderTopStyle: 'solid',
    borderTopColor: 'var(--os-border)',
    backgroundColor: { default: 'transparent', ':hover': 'var(--os-tile)' },
    fontSize: 'var(--os-size-ui)',
  },
  link: { fontWeight: 500, textDecoration: 'none', '::after': { content: '""', position: 'absolute', inset: 0 } },
  text: { gridColumn: { default: '1', [media.tablet]: '2' }, gridRow: { default: '2', [media.tablet]: '1' } },
  arrow: { gridColumn: '-2', gridRow: '1', color: 'var(--os-muted)' },
})

export function RelatedItems({ items }: { items: CardItem[] }) {
  return (
    <ul {...stylex.props(styles.list)}>
      {items.map(({ href, name, description, lang }) => (
        <li key={href} {...stylex.props(styles.row)}>
          <Link href={href} lang={lang} {...stylex.props(styles.link)}>{name}</Link>
          <span lang={lang} {...stylex.props(shared.muted, styles.text)}>{description}</span>
          <ArrowRight size={16} aria-hidden {...stylex.props(styles.arrow)} />
        </li>
      ))}
    </ul>
  )
}

import * as stylex from '@stylexjs/stylex'
import { ArrowRight } from 'lucide-react'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'

const styles = stylex.create({
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
    gap: 'var(--os-space-4)',
    width: '100%',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
  },
  item: { display: 'grid' },
  link: {
    display: 'grid',
    alignContent: 'start',
    gap: 'var(--os-space-4)',
    padding: 'var(--os-space-6)',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: { default: 'var(--os-border)', ':hover': 'var(--os-border-strong)' },
    borderRadius: 'var(--os-radius)',
    backgroundColor: 'var(--os-surface)',
    textDecoration: 'none',
  },
  title: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: 0, fontSize: 'var(--os-size-body)', fontWeight: 600 },
})

/** titleAs: one level under the heading above the list. */
export function LinkCards({ items, titleAs: Title }: { items: { href: string, title: string, description: string }[], titleAs: 'h2' | 'h3' }) {
  return (
    <ul {...stylex.props(styles.list)}>
      {items.map(({ href, title, description }) => (
        <li key={href} {...stylex.props(styles.item)}>
          <Link href={href} {...stylex.props(styles.link)}>
            <Title {...stylex.props(styles.title)}>{title}<ArrowRight size={20} aria-hidden /></Title>
            <p {...stylex.props(shared.muted)}>{description}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}

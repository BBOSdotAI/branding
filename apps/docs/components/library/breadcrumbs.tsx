import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'

const styles = stylex.create({
  nav: { paddingBottom: 'var(--os-space-2)' },
  list: { display: 'flex', flexWrap: 'wrap', columnGap: 'var(--os-space-2)', margin: 0, padding: 0, listStyleType: 'none', fontSize: 'var(--os-size-ui)' },
  item: { display: 'flex', alignItems: 'center', gap: 'var(--os-space-2)', minHeight: 'var(--os-control)' },
  link: { display: 'flex', alignItems: 'center', minHeight: 'var(--os-control)', color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)' }, textDecoration: 'none' },
})

/** The pages above this one. The heading under it names the page itself. */
export function Breadcrumbs({ links }: { links: { href: string, title: string }[] }) {
  const t = useTranslations('library')
  return (
    <nav aria-label={t('breadcrumbs')} {...stylex.props(styles.nav)}>
      <ol {...stylex.props(styles.list)}>
        {links.map(({ href, title }) => (
          <li key={href} {...stylex.props(styles.item)}>
            <Link href={href} {...stylex.props(styles.link)}>{title}</Link>
            <span aria-hidden {...stylex.props(shared.muted)}>/</span>
          </li>
        ))}
      </ol>
    </nav>
  )
}

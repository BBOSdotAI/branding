import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { DOC_PAGES, docHref, type DocPath } from '@/lib/docs-pages'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  nav: { display: 'grid', gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.tablet]: 'repeat(2, minmax(0, 1fr))' }, gap: 'var(--os-space-4)' },
  link: {
    display: 'grid',
    padding: 'var(--os-space-4)',
    fontWeight: 500,
    textDecoration: 'none',
  },
  next: { gridColumn: { default: null, [media.tablet]: '2' }, textAlign: 'end' },
  label: { fontSize: 'var(--os-size-small)', fontWeight: 400 },
})

/** The pages before and after this one, in the order of the sidebar. */
export function PageSteps({ path }: { path: DocPath }) {
  const t = useTranslations('docs')
  const index = DOC_PAGES.findIndex((page) => page.path === path)
  return (
    <nav aria-label={t('steps')} {...stylex.props(styles.nav)}>
      {([['previous', DOC_PAGES[index - 1]], ['next', DOC_PAGES[index + 1]]] as const).map(([step, page]) => page && (
        <Link key={step} href={docHref(page.path)} {...stylex.props(shared.tile, shared.linkTile, styles.link, step === 'next' && styles.next)}>
          <span {...stylex.props(shared.muted, styles.label)}>{t(step)}</span>
          {t(`pages.${page.path}.title`)}
        </Link>
      ))}
    </nav>
  )
}

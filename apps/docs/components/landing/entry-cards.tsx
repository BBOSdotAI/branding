import * as stylex from '@stylexjs/stylex'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { SECTIONS } from '@/lib/site'

const styles = stylex.create({
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-8)', paddingBlock: 'var(--os-space-16)' },
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
    gap: 'var(--os-space-4)',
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

export function EntryCards() {
  const t = useTranslations()
  return (
    <section {...stylex.props(styles.section)}>
      <h2>{t('home.start')}</h2>
      <ul {...stylex.props(styles.list)}>
        {SECTIONS.map(({ href, key }) => (
          <li key={href} {...stylex.props(styles.item)}>
            <Link href={href} {...stylex.props(styles.link)}>
              <h3 {...stylex.props(styles.title)}>{t(`sections.${key}.title`)}<ArrowRight size={20} aria-hidden /></h3>
              <p {...stylex.props(shared.muted)}>{t(`sections.${key}.description`)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

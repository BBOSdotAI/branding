import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { LinkCards } from '@/components/link-cards'
import { SECTIONS } from '@/lib/site'

const styles = stylex.create({
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-8)', paddingBlock: 'var(--os-space-16)' },
})

export function EntryCards() {
  const t = useTranslations()
  return (
    <section {...stylex.props(styles.section)}>
      <h2>{t('home.start')}</h2>
      <LinkCards titleAs="h3" items={SECTIONS.map(({ href, key }) => ({ href, title: t(`sections.${key}.title`), description: t(`sections.${key}.description`) }))} />
    </section>
  )
}

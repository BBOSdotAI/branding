import { Tag } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Breadcrumbs } from '@/components/library/breadcrumbs'
import { PageHeader } from '@/components/page-header'
import { type Item, itemText, kindPath, LIBRARY } from '@/lib/resources'

const styles = stylex.create({
  header: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  tags: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-2)' },
})

export async function ItemHeader({ item, locale }: { item: Item, locale: Locale }) {
  const t = await getTranslations('library')
  const { kind, status } = item.doc
  const { name, description, englishOnly } = itemText(item, locale)
  return (
    <div {...stylex.props(styles.header)}>
      <div>
        <Breadcrumbs links={[{ href: LIBRARY, title: t('nav') }, { href: kindPath(kind), title: t(`kinds.${kind}.title`) }]} />
        <PageHeader title={name} description={description} lang={englishOnly ? 'en' : undefined} />
      </div>
      <div {...stylex.props(styles.tags)}>
        <Tag>{t(`status.${status}`)}</Tag>
        {englishOnly && <Tag>{t('page.englishOnly')}</Tag>}
      </div>
    </div>
  )
}

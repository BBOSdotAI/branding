import { Table } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import * as lucide from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { PageHeader } from '@/components/page-header'
import { pageLocale } from '@/i18n/page-locale'
import { iconRows, readDesign } from '@/lib/design'
import { docsMetadata } from '@/lib/docs-metadata'

export const generateMetadata = async ({ params }: PageProps<'/[locale]/docs/icons'>) => docsMetadata(await pageLocale(params), 'icons')

const styles = stylex.create({
  content: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-8)' },
})

export default async function IconsPage({ params }: PageProps<'/[locale]/docs/icons'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('docs')
  const rows = iconRows(await readDesign(locale)).map(({ meaning, name }) => {
    const Icon = lucide[name as 'Plus']
    return { id: name, cells: { icon: <Icon size={20} aria-hidden />, meaning, name: <span lang="en">{name}</span> } }
  })
  return (
    <div {...stylex.props(styles.content)}>
      <PageHeader title={t('pages.icons.title')} description={t('pages.icons.description')} />
      <Table
        label={t('pages.icons.title')}
        columns={[{ key: 'icon', header: t('icons.icon') }, { key: 'meaning', header: t('icons.meaning'), wrap: true }, { key: 'name', header: t('icons.name'), mono: true }]}
        rows={rows}
      />
    </div>
  )
}

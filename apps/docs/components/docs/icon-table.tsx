import { Table } from '@88os/core'
import * as lucide from 'lucide-react'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { iconRows, readDesign } from '@/lib/design'

export async function IconTable({ locale }: { locale: Locale }) {
  const t = await getTranslations('docs')
  const rows = iconRows(await readDesign(locale)).map(({ meaning, name }) => {
    const Icon = lucide[name as 'Plus']
    return { id: name, cells: { icon: <Icon size={20} aria-hidden />, meaning, name: <span lang="en">{name}</span> } }
  })
  return (
    <Table
      label={t('pages.foundations/icons.title')}
      columns={[{ key: 'icon', header: t('icons.icon') }, { key: 'meaning', header: t('icons.meaning'), wrap: true }, { key: 'name', header: t('icons.name'), mono: true }]}
      rows={rows}
    />
  )
}

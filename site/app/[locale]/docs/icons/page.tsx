import * as lucide from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { docsMetadata, DocsPage } from '@/components/docs/docs-page'
import { pageLocale } from '@/i18n/page-locale'
import { iconRows } from '@/lib/design-sections'
import { readDesign } from '@/lib/kit-files'

export const generateMetadata = async ({ params }: PageProps<'/[locale]/docs/icons'>) => docsMetadata(await pageLocale(params), 'icons')

export default async function IconsPage({ params }: PageProps<'/[locale]/docs/icons'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('docs')
  return (
    <DocsPage slug="icons">
      <div className="os-table-scroll" role="region" aria-label={t('pages.icons.title')} tabIndex={0}>
        <table className="os-table">
          <thead><tr><th scope="col">{t('icons.icon')}</th><th scope="col">{t('icons.meaning')}</th><th scope="col">{t('icons.name')}</th></tr></thead>
          <tbody>
            {iconRows(readDesign(locale)).map(({ meaning, name }) => {
              const Icon = lucide[name as 'Plus']
              return <tr key={name}><td><Icon className="os-icon size-5" aria-hidden /></td><td>{meaning}</td><td><code lang="en">{name}</code></td></tr>
            })}
          </tbody>
        </table>
      </div>
    </DocsPage>
  )
}

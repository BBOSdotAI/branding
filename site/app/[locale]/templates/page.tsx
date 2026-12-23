import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { PageHeader } from '@/components/page-header'
import { TemplateGallery } from '@/components/templates/template-gallery'
import { getPathname, Link } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'

export async function generateMetadata({ params }: PageProps<'/[locale]/templates'>): Promise<Metadata> {
  const locale = await pageLocale(params)
  const t = await getTranslations()
  return { title: t('sections.templates.title'), description: t('templates.description'), alternates: { canonical: getPathname({ locale, href: '/templates' }) } }
}

export default async function TemplatesPage({ params }: PageProps<'/[locale]/templates'>) {
  await pageLocale(params)
  const t = await getTranslations()
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-8 sm:py-16">
      <PageHeader title={t('sections.templates.title')} description={t('templates.description')} />
      <p className="os-muted os-text-ui">{t.rich('templates.help', { link: (text) => <Link className="text-os-text underline underline-offset-4" href="/docs/components">{text}</Link> })}</p>
      <TemplateGallery />
    </div>
  )
}

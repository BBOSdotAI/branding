import { ButtonLink } from '@88os/core'
import { useTranslations } from 'next-intl'
import { Page } from '@/components/page'
import { PageHeader } from '@/components/page-header'
import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('notFound')
  return (
    <Page>
      <PageHeader title={t('title')} description={t('text')} />
      <ButtonLink variant="primary" render={<Link href="/" />}>{t('home')}</ButtonLink>
    </Page>
  )
}

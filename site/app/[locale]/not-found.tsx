import { useTranslations } from 'next-intl'
import { LinkButton } from '@/components/link-button'

export default function NotFound() {
  const t = useTranslations('notFound')
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8">
      <div className="os-empty">
        <h1 className="text-(length:--os-size-h2)">{t('title')}</h1>
        <p>{t('text')}</p>
        <LinkButton href="/">{t('home')}</LinkButton>
      </div>
    </div>
  )
}

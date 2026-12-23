import { useTranslations } from 'next-intl'
import { LanguageMenu } from '@/components/language-menu'
import { LinkButton } from '@/components/link-button'
import { MobileMenu } from '@/components/mobile-menu'
import { SectionLinks } from '@/components/section-links'
import { Link } from '@/i18n/navigation'
import { GET_STARTED } from '@/lib/site'

export function SiteHeader() {
  const t = useTranslations()
  return (
    <header className="os-topbar sticky top-0 z-10 bg-os-bg sm:px-8">
      <Link className="os-logo" href="/">88OS</Link>
      <nav className="hidden sm:flex" aria-label={t('nav.main')}>
        <SectionLinks />
      </nav>
      <div className="flex gap-2">
        <LinkButton variant="outline" href={GET_STARTED}>{t('site.getStarted')}</LinkButton>
        <LanguageMenu />
        <MobileMenu />
      </div>
    </header>
  )
}

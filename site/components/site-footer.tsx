import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { SECTIONS } from '@/lib/site'

const LINK = 'os-muted flex min-h-(--os-control) min-w-(--os-control) items-center no-underline hover:text-os-text'

export function SiteFooter() {
  const t = useTranslations()
  return (
    <footer className="border-t border-os-border">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-8 sm:px-8">
        <Link className="os-logo" href="/">88OS</Link>
        <nav className="os-text-ui flex flex-wrap gap-x-6" aria-label={t('nav.footer')}>
          {SECTIONS.map(({ href, key }) => <Link key={href} className={LINK} href={href}>{t(`sections.${key}.title`)}</Link>)}
          <a className={LINK} href="/kit/DESIGN.md">DESIGN.md</a>
        </nav>
      </div>
    </footer>
  )
}

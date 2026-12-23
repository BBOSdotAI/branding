import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { SECTIONS } from '@/lib/site'

export function EntryCards() {
  const t = useTranslations()
  return (
    <section className="grid gap-8 py-16">
      <h2>{t('home.start')}</h2>
      <ul className="grid list-none gap-4 p-0 md:grid-cols-3">
        {SECTIONS.map(({ href, key }) => (
          <li key={href} className="grid">
            <Link className="os-card gap-4 p-6 no-underline transition-[border-color] duration-(--os-duration-fast) ease-(--os-ease) hover:border-os-border-strong" href={href}>
              <h3 className="flex items-center justify-between">{t(`sections.${key}.title`)}<ArrowRight className="os-icon" aria-hidden /></h3>
              <p className="os-muted os-text-ui">{t(`sections.${key}.description`)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

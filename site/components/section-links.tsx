'use client'

import { useTranslations } from 'next-intl'
import { LinkButton } from '@/components/link-button'
import { usePathname } from '@/i18n/navigation'
import { SECTIONS } from '@/lib/site'

export function SectionLinks({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations('sections')
  const pathname = usePathname()
  return SECTIONS.map(({ href, key }) => {
    const current = pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined
    return (
      <LinkButton key={href} className="justify-start text-os-muted hover:text-os-text aria-[current]:text-os-text" variant="ghost" href={href} aria-current={current} onClick={onNavigate}>
        {t(`${key}.title`)}
      </LinkButton>
    )
  })
}

'use client'

import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { SECTIONS } from '@/lib/site'

const styles = stylex.create({
  link: {
    justifyContent: 'flex-start',
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-current]': 'var(--os-text)' },
  },
})

export function SectionLinks({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations('sections')
  const pathname = usePathname()
  return SECTIONS.map(({ href, key }) => {
    const current = pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined
    return (
      <ButtonLink key={href} variant="ghost" render={<Link href={href} aria-current={current} onClick={onNavigate} />} {...stylex.props(styles.link)}>
        {t(`${key}.title`)}
      </ButtonLink>
    )
  })
}

'use client'

import { usePathname } from 'next/navigation'
import { LinkButton } from '@/components/link-button'
import { SECTIONS } from '@/lib/site'

export function SectionLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return SECTIONS.map(({ href, title }) => {
    const current = pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined
    return (
      <LinkButton key={href} className="justify-start text-os-muted hover:text-os-text aria-[current]:text-os-text" variant="ghost" href={href} aria-current={current} onClick={onNavigate}>
        {title}
      </LinkButton>
    )
  })
}

import Link from 'next/link'
import { LinkButton } from '@/components/link-button'
import { MobileMenu } from '@/components/mobile-menu'
import { SectionLinks } from '@/components/section-links'
import { GET_STARTED } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="os-topbar sticky top-0 z-10 bg-os-bg sm:px-8">
      <Link className="os-logo" href="/">88OS</Link>
      <nav className="hidden sm:flex" aria-label="Main">
        <SectionLinks />
      </nav>
      <div className="flex gap-2">
        <LinkButton variant="outline" href={GET_STARTED}>Get started</LinkButton>
        <MobileMenu />
      </div>
    </header>
  )
}

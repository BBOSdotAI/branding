'use client'

import { Menu } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { SectionLinks } from '@/components/section-links'
import { Button } from '@/components/ui/button'

/** A native popover: the browser closes it on Escape and on a tap outside, and tells screen readers whether it is open. */
export function MobileMenu() {
  const menu = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    menu.current?.hidePopover?.() // the browser's Back button leaves it open; Safari 16 has no popover
  }, [pathname])

  return (
    <>
      <Button className="sm:hidden" variant="ghost" size="icon-lg" aria-label="Menu" popoverTarget="site-menu">
        <Menu aria-hidden />
      </Button>
      <nav ref={menu} className="fixed inset-x-0 top-14 bottom-auto m-0 w-full border-b border-os-border bg-os-bg p-2 text-os-text sm:hidden" id="site-menu" popover="auto" aria-label="Main">
        <div className="grid">
          <SectionLinks onNavigate={() => menu.current?.hidePopover?.()} />
        </div>
      </nav>
    </>
  )
}

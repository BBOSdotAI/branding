'use client'

import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'

export type NavGroup = { title: string, links: { href: string, title: string }[] }

/** A column on a wide screen, and a list behind a button on a narrow one. */
export function SideNav({ label, groups }: { label: string, groups: NavGroup[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    setOpen(false) // also for the browser's Back button
    // The braces matter: new versions of Chrome return a promise here, and React would call it as the cleanup.
    nav.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' })
  }, [pathname])

  return (
    <div className="pt-4 lg:pt-0">
      <Button className="w-full justify-between px-4 lg:hidden" variant="outline" size="lg" aria-expanded={open} aria-controls="side-nav" onClick={() => setOpen(!open)}>
        {label}
        <ChevronDown className="transition-transform duration-(--os-duration-base) ease-(--os-ease) in-aria-expanded:rotate-180" aria-hidden />
      </Button>
      <nav ref={nav} className={`${open ? 'grid' : 'hidden'} content-start gap-6 py-6 lg:sticky lg:top-14 lg:grid lg:h-[calc(100svh-57px)] lg:overflow-y-auto lg:py-12 lg:pr-2`} id="side-nav" aria-label={label}>
        {groups.map(({ title, links }) => (
          <div key={title}>
            <p className="os-eyebrow px-2 pb-2">{title}</p>
            <ul className="list-none p-0">
              {links.map(({ href, title }) => (
                <li key={href}>
                  <Link className="os-text-ui flex min-h-(--os-control) items-center rounded-sm px-2 text-os-muted no-underline transition-colors duration-(--os-duration-fast) ease-(--os-ease) hover:text-os-text focus-visible:-outline-offset-2 aria-[current]:bg-os-surface-raised aria-[current]:text-os-text"
                    href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>{title}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}

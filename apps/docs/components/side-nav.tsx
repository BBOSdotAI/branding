'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { shared } from '@/components/shared-styles'
import { Link, usePathname } from '@/i18n/navigation'

export type NavGroup = { title: string, links: { href: string, title: string }[] }

const column = '@media (min-width: 1024px)'
const styles = stylex.create({
  wrapper: { paddingTop: { default: 'var(--os-space-4)', [column]: 0 } },
  toggle: { width: '100%', justifyContent: 'space-between', display: { default: null, [column]: 'none' } },
  chevron: {
    transitionProperty: 'transform',
    transitionDuration: 'var(--os-duration-base)',
    transitionTimingFunction: 'var(--os-ease)',
  },
  turned: { transform: 'rotate(180deg)' },
  nav: {
    display: { default: 'none', [column]: 'grid' },
    alignContent: 'start',
    gap: 'var(--os-space-6)',
    paddingBlock: { default: 'var(--os-space-6)', [column]: 'var(--os-space-12)' },
    position: { default: 'static', [column]: 'sticky' },
    top: '56px',
    height: { default: 'auto', [column]: 'calc(100svh - 57px)' },
    overflowY: { default: 'visible', [column]: 'auto' },
    paddingInlineEnd: { default: 0, [column]: 'var(--os-space-2)' },
  },
  open: { display: 'grid' },
  title: { paddingInline: 'var(--os-space-2)', paddingBottom: 'var(--os-space-2)' },
  list: { margin: 0, padding: 0, listStyleType: 'none' },
  link: {
    display: 'flex',
    alignItems: 'center',
    minHeight: 'var(--os-control)',
    paddingInline: 'var(--os-space-2)',
    borderRadius: 'var(--os-radius-sm)',
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-current]': 'var(--os-text)' },
    backgroundColor: { default: 'transparent', '[aria-current]': 'var(--os-surface-raised)' },
    fontSize: 'var(--os-size-ui)',
    textDecoration: 'none',
    outlineOffset: { default: null, ':focus-visible': '-2px' },
  },
})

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
    <div {...stylex.props(styles.wrapper)}>
      <Button aria-expanded={open} aria-controls="side-nav" onClick={() => setOpen(!open)} {...stylex.props(styles.toggle)}>
        {label}
        <ChevronDown size={16} aria-hidden {...stylex.props(styles.chevron, open && styles.turned)} />
      </Button>
      <nav ref={nav} id="side-nav" aria-label={label} {...stylex.props(styles.nav, open && styles.open)}>
        {groups.map(({ title, links }) => (
          <div key={title}>
            <p {...stylex.props(shared.eyebrow, styles.title)}>{title}</p>
            <ul {...stylex.props(styles.list)}>
              {links.map(({ href, title }) => (
                <li key={href}>
                  <Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)} {...stylex.props(styles.link)}>{title}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}

'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { shared } from '@/components/shared-styles'
import { Link, usePathname } from '@/i18n/navigation'
import { media } from '../lib/breakpoints.stylex.ts'

type NavLink = { href: string, title: string }
/** section: also current on the pages under its address. pages: they show while the reader is on one of them. */
type NavRow = NavLink & { count?: number, section?: boolean, pages?: NavLink[] }
export type NavGroup = { title: string, rows: NavRow[] }

const styles = stylex.create({
  wrapper: { paddingTop: { default: 'var(--os-space-4)', [media.desktop]: 0 } },
  toggle: { width: '100%', justifyContent: 'space-between', display: { default: null, [media.desktop]: 'none' } },
  chevron: {
    transitionProperty: 'transform',
    transitionDuration: 'var(--os-duration-base)',
    transitionTimingFunction: 'var(--os-ease)',
  },
  turned: { transform: 'rotate(180deg)' },
  nav: {
    display: { default: 'none', [media.desktop]: 'grid' },
    alignContent: 'start',
    gap: 'var(--os-space-6)',
    paddingBlock: { default: 'var(--os-space-6)', [media.desktop]: 'var(--os-space-12)' },
    position: { default: 'static', [media.desktop]: 'sticky' },
    top: '65px',
    height: { default: 'auto', [media.desktop]: 'calc(100svh - 65px)' },
    overflowY: { default: 'visible', [media.desktop]: 'auto' },
    paddingInlineEnd: { default: 0, [media.desktop]: 'var(--os-space-2)' },
    overflowWrap: 'anywhere',
  },
  open: { display: 'grid' },
  title: { paddingInline: '12px', paddingBottom: 'var(--os-space-2)', fontSize: 'var(--os-size-ui)', fontWeight: 500 },
  list: { margin: 0, padding: 0, listStyleType: 'none' },
  link: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 'var(--os-space-2)',
    minHeight: 'var(--os-control)',
    paddingInline: '12px',
    borderRadius: 'var(--os-radius-sm)',
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-current]': 'var(--os-text)' },
    backgroundColor: { default: 'transparent', '[aria-current]': 'var(--os-surface-raised)' },
    fontSize: 'var(--os-size-ui)',
    textDecoration: 'none',
    outlineOffset: { default: null, ':focus-visible': '-2px' },
  },
  here: { color: 'var(--os-text)' },
  pages: { paddingInlineStart: '12px' },
})

/** A column on a wide screen, and a list behind a button on a narrow one. */
export function SideNav({ label, groups }: { label: string, groups: NavGroup[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const isIn = (pages?: NavLink[]) => !!pages?.some(({ href }) => href === pathname)

  const link = ({ href, title, count, section, pages }: NavRow) => {
    const here = pathname === href ? 'page' : !!section && pathname.startsWith(`${href}/`)
    return (
      <Link href={href} aria-current={(!pages && here) || undefined} onClick={() => setOpen(false)} {...stylex.props(styles.link, isIn(pages) && styles.here)}>
        {title}
        {count !== undefined && <span {...stylex.props(shared.muted)}>{count}</span>}
      </Link>
    )
  }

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
        {groups.map(({ title, rows }) => (
          <div key={title}>
            <p {...stylex.props(styles.title)}>{title}</p>
            <ul {...stylex.props(styles.list)}>
              {rows.map((row) => (
                <li key={row.href}>
                  {link(row)}
                  {isIn(row.pages) && <ul {...stylex.props(styles.list, styles.pages)}>{row.pages!.map((page) => <li key={page.href}>{link(page)}</li>)}</ul>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}

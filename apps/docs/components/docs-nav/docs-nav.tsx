'use client'

import { Accordion } from '@base-ui/react/accordion'
import * as stylex from '@stylexjs/stylex'
import { ChevronRight, Menu, X } from 'lucide-react'
import { Fragment, type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import { Link, usePathname } from '@/i18n/navigation'
import { navStyles as styles } from './docs-nav-styles.ts'
import { useOpenGroups } from './use-open-groups.ts'

type NavLink = { href: string, title: string }
export type DocsNavGroup = { id: string, title: string, icon: ReactNode, count?: number, lists: { caption?: string, links: NavLink[] }[] }

type DocsNavProps = { label: string, index: NavLink & { icon: ReactNode }, groups: DocsNavGroup[] }

/** The pages of the docs: a column on a wide screen, and a panel behind a bar on a narrow one. */
export function DocsNav({ label, index, groups }: DocsNavProps) {
  const pathname = usePathname()
  const group = groups.find(({ lists }) => lists.some(({ links }) => links.some(({ href }) => href === pathname)))
  const page = group?.lists.flatMap(({ links }) => links).find(({ href }) => href === pathname)
  const [openGroups, setOpenGroups] = useOpenGroups(group?.id ?? groups[0].id, pathname)
  const [shown, setShown] = useState(false)
  const [moves, setMoves] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const following = useRef(true)

  // Only the column scrolls: scrollIntoView() would move the page too.
  function follow() {
    const link = nav.current?.querySelector('a[aria-current]')
    if (!nav.current || !link || !following.current) return
    const [box, row] = [nav.current.getBoundingClientRect(), link.getBoundingClientRect()]
    if (row.top < box.top || row.bottom > box.bottom) nav.current.scrollTop += row.top - box.top - box.height / 2
  }

  useEffect(() => {
    setShown(false) // also for the browser's Back button
    following.current = true
    follow()
    // The groups that the browser remembers are there at once, without a movement.
    const timer = setTimeout(() => setMoves(true), 100)
    return () => clearTimeout(timer)
  }, [pathname])

  const link = ({ href, title }: NavLink) => (
    <Link href={href} aria-current={href === pathname ? 'page' : undefined} onClick={() => setShown(false)} {...stylex.props(styles.link)}>{title}</Link>
  )
  const close = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !shown) return
    setShown(false)
    toggle.current?.focus()
  }

  return (
    <>
      <div id="docs-bar" onKeyDown={close} {...stylex.props(styles.bar)}>
        <button ref={toggle} type="button" aria-expanded={shown} aria-controls="side-nav" onClick={() => setShown(!shown)} {...stylex.props(styles.toggle)}>
          {shown ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
          {label}
        </button>
        {group && page && <span {...stylex.props(styles.place)}>{group.title} / {page.title}</span>}
      </div>
      <nav
        ref={nav}
        id="side-nav"
        aria-label={label}
        onKeyDown={close}
        onBlur={(event) => { if (event.relatedTarget && event.relatedTarget !== toggle.current && !nav.current?.contains(event.relatedTarget)) setShown(false) }}
        onTransitionEnd={(event) => { if (event.propertyName === 'height') follow() }}
        {...stylex.props(styles.nav, shown && styles.shown)}
      >
        <Link href={index.href} aria-current={index.href === pathname ? 'page' : undefined} onClick={() => setShown(false)} {...stylex.props(styles.row)}>
          <span {...stylex.props(styles.icon)}>{index.icon}</span>
          {index.title}
        </Link>
        <Accordion.Root multiple hiddenUntilFound value={openGroups} onValueChange={(ids: string[]) => { following.current = false; setOpenGroups(ids) }}>
          {groups.map(({ id, title, icon, count, lists }) => (
            <Accordion.Item key={id} value={id}>
              <Accordion.Header render={<div />}>
                <Accordion.Trigger {...stylex.props(styles.row)}>
                  <span {...stylex.props(styles.icon)}>{icon}</span>
                  {title}
                  {count !== undefined && <span {...stylex.props(styles.count)}>{count}</span>}
                  <ChevronRight size={14} aria-hidden {...stylex.props(styles.arrow)} />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel {...stylex.props(styles.panel, !moves && styles.still)}>
                {lists.map(({ caption, links }, at) => (
                  <Fragment key={caption ?? ''}>
                    {caption && <p id={`${id}-${at}`} {...stylex.props(styles.caption)}>{caption}</p>}
                    <ul aria-labelledby={caption && `${id}-${at}`} {...stylex.props(styles.list)}>
                      {links.map((entry) => <li key={entry.href}>{link(entry)}</li>)}
                    </ul>
                  </Fragment>
                ))}
                <div {...stylex.props(styles.end)} />
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </nav>
    </>
  )
}

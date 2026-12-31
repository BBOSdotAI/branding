'use client'

import { NavigationMenu } from '@base-ui/react/navigation-menu'
import * as stylex from '@stylexjs/stylex'
import { ChevronDown } from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { shared } from '@/components/shared-styles'
import { Link, usePathname } from '@/i18n/navigation'
import { useRowGlide } from '@/lib/use-row-glide'
import { navStyles as styles } from './nav-menu-styles.ts'

export type NavPanel = { href: string, title: string, links: { href: string, icon: ReactNode, title: string, text: string, count?: number }[] }

/** The sections of the site. Their panels share one surface, which moves and changes its size between them. */
export function NavMenu({ label, panels }: { label: string, panels: NavPanel[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => setOpen(null), [pathname]) // also for the browser's Back button
  return (
    <NavigationMenu.Root aria-label={label} value={open} onValueChange={setOpen} delay={70} closeDelay={180}>
      <NavigationMenu.List {...stylex.props(styles.list)}>
        {panels.map((panel) => (
          <NavigationMenu.Item key={panel.href} value={panel.href}>
            <NavigationMenu.Trigger aria-current={pathname === panel.href || pathname.startsWith(`${panel.href}/`) || undefined} {...stylex.props(styles.trigger)}>
              {panel.title}
              <NavigationMenu.Icon {...stylex.props(styles.chevron)}><ChevronDown size={14} aria-hidden /></NavigationMenu.Icon>
            </NavigationMenu.Trigger>
            <NavigationMenu.Content {...stylex.props(styles.content)}><Rows links={panel.links} /></NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner align="start" sideOffset={8} collisionPadding={12} collisionAvoidance={{ side: 'none' }} {...stylex.props(styles.positioner)}>
          <NavigationMenu.Popup {...stylex.props(styles.popup)}>
            <NavigationMenu.Viewport {...stylex.props(styles.viewport)} />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}

function Rows({ links }: { links: NavPanel['links'] }) {
  const pathname = usePathname()
  return (
    <ul ref={useRowGlide()} {...stylex.props(shared.glide, styles.rows)}>
      {links.map(({ href, icon, title, text, count }) => (
        <li key={href}>
          <NavigationMenu.Link closeOnClick active={pathname === href} render={<Link href={href} />} {...stylex.props(shared.row, styles.row)}>
            <span {...stylex.props(styles.icon)}>{icon}</span>
            <span>
              <span {...stylex.props(styles.title)}>{title}</span>
              <span {...stylex.props(styles.text)}>{text}</span>
            </span>
            {count !== undefined && <span {...stylex.props(styles.count)}>{count}</span>}
          </NavigationMenu.Link>
        </li>
      ))}
    </ul>
  )
}

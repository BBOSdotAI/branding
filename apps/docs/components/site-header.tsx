import { Logo } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { AppWindow, Braces, ChartColumn, Image, Layers, LayoutTemplate, type LucideIcon, Play, SlidersHorizontal, SquareStack, ToggleRight, Waves } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { LanguageMenu } from '@/components/language-menu'
import { shared } from '@/components/shared-styles'
import { NavMenu, type NavPanel } from '@/components/shell/nav-menu'
import { ThemeMenu } from '@/components/shell/theme-menu'
import { SiteSearch } from '@/components/site-search'
import { Link } from '@/i18n/navigation'
import { DOCS, docHref } from '@/lib/docs-pages'
import { byKind, kindPath, LIBRARY } from '@/lib/resources'
import { GET_STARTED } from '@/lib/site'

const KIND_ICONS: Record<ReturnType<typeof byKind>[number]['kind'], LucideIcon> = {
  primitive: ToggleRight, component: ChartColumn, block: SquareStack, screen: AppWindow, template: LayoutTemplate, illustration: Image, motion: Waves,
}
const DOC_LINKS = [
  { key: 'start', href: GET_STARTED, Icon: Play },
  { key: 'foundations', href: docHref('foundations/colors'), Icon: Layers },
  { key: 'tokens', href: docHref('theming/css-variables'), Icon: Braces },
  { key: 'customize', href: docHref('theming/custom-themes'), Icon: SlidersHorizontal },
] as const

// Where the page is at its top there is no line under the header.
const lift = stylex.keyframes({ from: { borderBottomColor: 'transparent' } })
const SCROLL_DRIVEN = '@supports (animation-timeline: scroll())'

const styles = stylex.create({
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    borderBottomWidth: 'var(--os-stroke)',
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--os-border)',
    backgroundColor: 'var(--os-bg)',
    animationName: { default: null, '@media (prefers-reduced-motion: no-preference)': { default: null, [SCROLL_DRIVEN]: lift } },
    animationTimeline: 'scroll()',
    animationRange: '0 24px',
    animationFillMode: 'both',
    animationTimingFunction: 'linear',
  },
  bar: { display: 'flex', alignItems: 'center', gap: { default: 'var(--os-space-4)', '@media (min-width: 480px)': 'var(--os-space-6)' }, height: '64px' },
  // Only the mark on a phone: the word is cut off, not hidden from screen readers.
  brand: { display: 'flex', alignItems: 'center', width: { default: '28px', '@media (min-width: 480px)': 'auto' }, minHeight: 'var(--os-control)', overflow: 'hidden', borderRadius: 'var(--os-radius-sm)', textDecoration: 'none' },
  tools: { display: 'flex', gap: 'var(--os-space-2)', marginInlineStart: 'auto' },
})

export function SiteHeader() {
  const t = useTranslations()
  const panels: NavPanel[] = [
    {
      href: LIBRARY,
      title: t('sections.library.title'),
      links: byKind().map(({ kind, items }) => {
        const Icon = KIND_ICONS[kind]
        return { href: kindPath(kind), icon: <Icon size={20} aria-hidden />, title: t(`library.kinds.${kind}.title`), text: t(`library.kinds.${kind}.brief`), count: items.length }
      }),
    },
    {
      href: DOCS,
      title: t('sections.docs.title'),
      links: DOC_LINKS.map(({ key, href, Icon }) => ({ href, icon: <Icon size={20} aria-hidden />, title: t(`nav.docs.${key}.title`), text: t(`nav.docs.${key}.text`) })),
    },
  ]
  return (
    <header {...stylex.props(styles.header)}>
      <div {...stylex.props(shared.container, styles.bar)}>
        <Link href="/" {...stylex.props(styles.brand)}><Logo /></Link>
        <NavMenu label={t('nav.main')} panels={panels} />
        <div {...stylex.props(styles.tools)}>
          <SiteSearch key={useLocale()} />
          <LanguageMenu />
          <ThemeMenu />
        </div>
      </div>
    </header>
  )
}

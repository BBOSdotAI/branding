'use client'

import { Button, CommandPalette } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Search } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useState, useSyncExternalStore } from 'react'
import type { SearchIndex } from '@/app/[locale]/search-index/route'
import { shared } from '@/components/shared-styles'
import { getPathname, useRouter } from '@/i18n/navigation'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  button: { paddingInline: { default: '12px', [media.desktop]: 'var(--os-space-4)' } },
  keys: {
    display: { default: 'none', [media.desktop]: 'inline' },
    marginInlineEnd: 'calc(-1 * var(--os-space-1))',
    paddingInline: 'var(--os-space-1)',
    borderRadius: 'var(--os-radius-sm)',
    backgroundColor: 'var(--os-tile)',
    color: 'var(--os-muted)',
    fontFamily: 'inherit',
    fontSize: 'var(--os-size-small)',
  },
})

const never = () => () => {}
/** The key of a Mac is known only in the browser. */
const useShortcut = () => useSyncExternalStore(never, () => (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'), () => 'Ctrl K')

/** Finds a page of the library or the docs, from the button or with Ctrl K. */
export function SiteSearch() {
  const t = useTranslations('search')
  const locale = useLocale()
  const router = useRouter()
  const [index, setIndex] = useState<SearchIndex>()
  const [failed, setFailed] = useState(false)

  async function load() {
    setFailed(false)
    try {
      const response = await fetch(getPathname({ locale, href: '/search-index' }))
      if (!response.ok) throw new Error(`${response.status}`)
      setIndex(await response.json())
    } catch {
      setFailed(true)
    }
  }

  return (
    <CommandPalette
      groups={index ?? []}
      onOpenChange={(open) => { if (open && !index) load() }}
      onSelect={(id) => router.push(id)}
      label={t('label')}
      placeholder={t('placeholder')}
      emptyLabel={index ? t('none') : t(failed ? 'failed' : 'loading')}
      closeLabel={t('close')}
      trigger={
        <Button aria-keyshortcuts="Control+K Meta+K" {...stylex.props(styles.button)}>
          <Search size={16} aria-hidden />
          <span {...stylex.props(shared.wideWord)}>{t('open')}</span>
          <span aria-hidden {...stylex.props(styles.keys)}>{useShortcut()}</span>
        </Button>
      }
    />
  )
}

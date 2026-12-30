'use client'

import { Button, CommandPalette } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Search } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import type { SearchIndex } from '@/app/[locale]/search-index/route'
import { getPathname, useRouter } from '@/i18n/navigation'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  // Only the icon on a narrow screen. The word stays the name of the button.
  button: { paddingInline: { default: '11px', [media.desktop]: 'var(--os-space-4)' } },
  word: {
    position: { default: 'absolute', [media.desktop]: 'static' },
    width: { default: '1px', [media.desktop]: 'auto' },
    height: { default: '1px', [media.desktop]: 'auto' },
    overflow: 'hidden',
    clipPath: { default: 'inset(50%)', [media.desktop]: 'none' },
    whiteSpace: 'nowrap',
  },
})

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
        <Button variant="ghost" aria-keyshortcuts="Control+K Meta+K" {...stylex.props(styles.button)}>
          <Search size={20} aria-hidden />
          <span {...stylex.props(styles.word)}>{t('open')}</span>
        </Button>
      }
    />
  )
}

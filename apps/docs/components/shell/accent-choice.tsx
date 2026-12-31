'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Check } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { ACCENT_COLORS, ACCENTS, accentCode } from '@/lib/accents'
import { useCopy } from '@/lib/use-copy'
import { useRowGlide } from '@/lib/use-row-glide'
import { chooseAccent, useAccent, usePageTheme } from '@/lib/use-theme'

const styles = stylex.create({
  list: { display: 'grid' },
  dot: { flex: 'none', width: '16px', height: '16px', borderRadius: '50%' },
  colour: (value: string) => ({ backgroundColor: value }),
  copy: { width: '100%' },
})

/** The colour of the site, and the CSS that gives a project the same one. */
export function AccentChoice() {
  const t = useTranslations('theme')
  const accent = useAccent()
  const theme = usePageTheme()
  const { result, copy } = useCopy()
  return (
    <>
      <div ref={useRowGlide()} role="group" aria-label={t('accent')} {...stylex.props(shared.glide, styles.list)}>
        {ACCENTS.map((name) => (
          <button key={name} type="button" aria-pressed={name === accent} onClick={() => chooseAccent(name)} {...stylex.props(shared.row)}>
            <span aria-hidden {...stylex.props(styles.dot, styles.colour(name === 'mono' ? 'var(--os-text)' : ACCENT_COLORS[name][theme]))} />
            {t(`accents.${name}`)}
            {name === accent && <Check size={16} aria-hidden {...stylex.props(shared.tick)} />}
          </button>
        ))}
      </div>
      <Button variant="primary" onClick={() => copy(accentCode(accent))} {...stylex.props(styles.copy)}>{result || t('copy')}</Button>
      <span role="status" {...stylex.props(shared.hidden)}>{result}</span>
    </>
  )
}

'use client'

import * as stylex from '@stylexjs/stylex'
import { Check, Plus } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { ACCENT_COLORS, ACCENTS } from '@/lib/accents'
import seeds from '@/lib/accents.json'
import colours from '@/lib/look-colours.json'
import { tune } from '@/lib/tune-colour'
import { chooseAccent, chooseOwnColour, useAccent, useOwnColour, usePageTheme } from '@/lib/use-theme'

const COARSE = '@media (pointer: coarse)'

const styles = stylex.create({
  // All nine in a row, or two rows that a finger can hit.
  list: { display: 'grid', gridTemplateColumns: { default: 'repeat(9, 1fr)', [COARSE]: 'repeat(5, 1fr)' }, justifyItems: 'center' },
  swatch: {
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    width: { default: '28px', [COARSE]: 'var(--os-touch)' },
    height: { default: '28px', [COARSE]: 'var(--os-touch)' },
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: '50%',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    outline: { default: null, ':has(:focus-visible)': '2px solid var(--os-ring)' },
  },
  dot: {
    display: 'grid',
    placeItems: 'center',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    boxShadow: 'inset 0 0 0 1px var(--os-mark)',
    forcedColorAdjust: 'none',
    scale: { default: 'none', ':is(button:active *, label:active *)': { default: '0.88', '@media (prefers-reduced-motion: reduce)': 'none' } },
    transitionProperty: 'scale',
    transitionDuration: { default: 'var(--os-duration-fast)', '@media (prefers-reduced-motion: reduce)': '0s' },
  },
  colour: (value: string, words: string) => ({ backgroundColor: value, color: words }),
  empty: { backgroundColor: 'var(--os-surface-raised)', color: 'var(--os-text)' },
  picker: { position: 'absolute', inset: 0, width: '100%', height: '100%', margin: 0, opacity: 0, cursor: 'pointer' },
  now: { margin: 0, minHeight: '1.5em', color: 'var(--os-muted)', fontSize: 'var(--os-size-small)' },
})

/** The accent of the site: one of eight, or any colour, which is moved until it can be read. */
export function AccentChoice() {
  const t = useTranslations('theme')
  const accent = useAccent()
  const theme = usePageTheme()
  const own = useOwnColour()
  const tuned = accent === 'mono' ? undefined : accent === 'own' ? own && tune(own, theme) : ACCENT_COLORS[accent][theme]
  const seed = accent === 'mono' ? undefined : accent === 'own' ? own : seeds[accent]
  const ownTuned = own && tune(own, theme)
  const tick = <Check size={12} strokeWidth={3} />
  return (
    <>
      <div role="group" aria-label={t('accent')} {...stylex.props(styles.list)}>
        {ACCENTS.map((name) => {
          const { accent: value, on } = name === 'mono' ? { accent: 'var(--os-text)', on: 'var(--os-bg)' } : ACCENT_COLORS[name][theme]
          return (
            <button key={name} type="button" aria-pressed={name === accent} aria-label={t(`accents.${name}`)} title={t(`accents.${name}`)} onClick={() => chooseAccent(name)} {...stylex.props(styles.swatch)}>
              <span aria-hidden {...stylex.props(styles.dot, styles.colour(value, on))}>{name === accent && tick}</span>
            </button>
          )
        })}
        <label title={t('accents.own')} {...stylex.props(styles.swatch)}>
          <input type="color" aria-label={t('accents.own')} value={own ?? colours.firstOwn} onClick={() => own && chooseAccent('own')} onChange={(event) => chooseOwnColour(event.target.value)} {...stylex.props(styles.picker)} />
          <span aria-hidden {...stylex.props(styles.dot, ownTuned ? styles.colour(ownTuned.accent, ownTuned.on) : styles.empty)}>{accent === 'own' ? tick : <Plus size={12} strokeWidth={3} />}</span>
        </label>
      </div>
      <p role="status" {...stylex.props(styles.now)}>{tuned && tuned.accent !== seed ? t(theme === 'dark' ? 'lighter' : 'darker', { name: t(`accents.${accent}`) }) : t(`accents.${accent}`)}</p>
    </>
  )
}

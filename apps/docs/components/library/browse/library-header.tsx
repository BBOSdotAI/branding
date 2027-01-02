import { Button, Input, ParticleCanvas } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Pause, Play, Search } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { type KeyboardEvent as Press, useEffect, useRef, useState } from 'react'
import type { Kind } from '@/components/library/browse/kind-links'
import { shared } from '@/components/shared-styles'
import type { Shape } from '@/lib/particle-looks'
import { media } from '../../../lib/breakpoints.stylex.ts'

const SHAPES: Record<Kind | 'all', Shape> = {
  all: 'sphere', primitive: 'cube', component: 'cluster', block: 'matrix', screen: 'matrix', template: 'matrix', illustration: 'radial', motion: 'galaxy',
}

const styles = stylex.create({
  header: { display: 'grid', gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.desktop]: 'minmax(0, 560px) minmax(0, 1fr)' }, alignItems: 'center', columnGap: 'var(--os-space-6)' },
  words: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: { default: '12px', [media.desktop]: 'var(--os-space-4)' }, overflowWrap: 'anywhere' },
  title: { fontSize: 'clamp(40px, 7vw, 64px)', letterSpacing: '-0.045em', lineHeight: 1.05 },
  search: { '--os-control': { default: '40px', [media.desktop]: '48px' }, '--os-radius-sm': '16px', gap: 0, maxWidth: '520px', marginTop: { default: 'var(--os-space-1)', [media.desktop]: 'var(--os-space-4)' } },
  key: {
    display: { default: 'none', [media.desktop]: 'inline-grid' },
    placeItems: 'center',
    minWidth: '20px',
    height: '20px',
    borderRadius: '6px',
    backgroundColor: 'var(--os-selected)',
    color: 'var(--os-text)',
    fontFamily: 'var(--os-font-mono)',
    fontSize: 'var(--os-size-small)',
  },
  // Beside the title only: above it, a phone would show dots in place of the cards.
  glyph: { position: 'relative', display: { default: 'none', [media.desktop]: 'block' } },
  canvas: { height: '280px' },
  // Reduced motion has already stopped the dots.
  pause: { position: 'absolute', right: 0, bottom: 0, display: { default: null, '@media (prefers-reduced-motion: reduce)': 'none' } },
})

type LibraryHeaderProps = {
  kind?: Kind
  /** The kind under the pointer: the dots take its shape. */
  pointed?: Kind | 'all'
  total: number
  text: string
  onType: (text: string) => void
}

export function LibraryHeader({ kind, pointed, total, text, onType }: LibraryHeaderProps) {
  const t = useTranslations('library')
  const stage = useTranslations('home.stage')
  const input = useRef<HTMLInputElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    function find(event: KeyboardEvent) {
      const at = event.target as HTMLElement
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || at.isContentEditable || at.closest('input, textarea, select, [role=dialog]')) return
      event.preventDefault()
      input.current!.focus()
    }
    document.addEventListener('keydown', find)
    return () => document.removeEventListener('keydown', find)
  }, [])

  const clear = (event: Press) => {
    if (event.key !== 'Escape' || !text) return
    event.preventDefault()
    onType('')
  }

  return (
    <header {...stylex.props(styles.header)}>
      <div {...stylex.props(styles.words)}>
        <h1 {...stylex.props(styles.title)}>{kind ? t(`kinds.${kind}.title`) : t('nav')}</h1>
        <p {...stylex.props(shared.muted)}>{kind ? t(`kinds.${kind}.description`) : t('browse.lead')}</p>
        <Input
          ref={input}
          id="library-search"
          type="search"
          size="lg"
          label={<span {...stylex.props(shared.hidden)}>{t('browse.search')}</span>}
          aria-keyshortcuts="/"
          placeholder={t('browse.searchIn', { count: total })}
          autoComplete="off"
          enterKeyHint="search"
          value={text}
          onChange={(event) => onType(event.target.value)}
          onKeyDown={clear}
          start={<Search size={18} aria-hidden />}
          end={text ? undefined : <kbd aria-hidden {...stylex.props(styles.key)}>/</kbd>}
          {...stylex.props(styles.search)}
        />
      </div>
      <div {...stylex.props(styles.glyph)}>
        <ParticleCanvas shape={SHAPES[pointed ?? kind ?? 'all']} paused={paused} count={2200} {...stylex.props(styles.canvas)} />
        <Button variant="ghost" size="sm" iconOnly aria-label={stage(paused ? 'play' : 'pause')} onClick={() => setPaused(!paused)} {...stylex.props(styles.pause)}>
          {paused ? <Play size={14} fill="currentColor" aria-hidden /> : <Pause size={14} fill="currentColor" aria-hidden />}
        </Button>
      </div>
    </header>
  )
}

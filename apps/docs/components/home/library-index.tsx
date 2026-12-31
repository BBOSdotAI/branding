'use client'

import { ParticleCanvas } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { media } from '../../lib/breakpoints.stylex.ts'
import { KIND_SHAPES } from './kind-shapes.ts'
import { usePaused } from './motion-pause.tsx'
import { useHomeMotion } from './use-home-motion.ts'

// Here the page stands still and steps through the kinds. Everywhere else it is a plain list with every text on it.
const TALL = '@media (scripting: enabled) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'
const REDUCED = '@media (prefers-reduced-motion: reduce)'

const styles = stylex.create({
  section: { height: { default: 'auto', [TALL]: '340vh' }, marginTop: 'clamp(64px, 9vw, 120px)' },
  pin: {
    position: { default: 'static', [TALL]: 'sticky' },
    top: 0,
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.tablet]: 'minmax(0, 1fr) minmax(0, 1fr)' },
    gridTemplateRows: { default: 'auto auto', [media.tablet]: 'minmax(0, 1fr)' },
    alignItems: 'center',
    gap: 'var(--os-space-6)',
    height: { default: 'auto', [TALL]: '100svh' },
    paddingTop: '64px', // the header
    paddingBottom: { default: 'var(--os-space-8)', [media.tablet]: 0 },
  },
  shape: { position: 'relative', order: { default: -1, [media.tablet]: 0 }, alignSelf: 'stretch', minHeight: { default: '240px', [media.tablet]: '320px' } },
  canvas: { position: 'absolute', inset: 0, height: '100%' },
  title: { marginBottom: 'var(--os-space-4)', color: 'var(--os-muted)', fontSize: 'var(--os-size-body)' },
  list: { margin: 0, padding: 0, listStyleType: 'none' },
  link: { display: 'block', paddingBlock: 'var(--os-space-1)', borderRadius: 'var(--os-radius)', textDecoration: 'none' },
  name: {
    display: 'inline-flex',
    alignItems: 'flex-start',
    gap: 'var(--os-space-2)',
    color: { default: 'var(--os-text)', [TALL]: 'var(--os-border-strong)' },
    fontSize: 'min(var(--os-size-display), 8svh)',
    fontWeight: 500,
    letterSpacing: { default: 'var(--os-tracking-h1)', ':lang(zh)': '-0.01em' },
    lineHeight: 1.12,
    transitionProperty: 'color, transform',
    transitionDuration: { default: '350ms, 500ms', [REDUCED]: '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
  nameOn: {
    color: { default: 'var(--os-text)', [TALL]: { default: 'var(--os-text)', '@media (forced-colors: active)': 'Highlight' } },
    transform: { default: null, [TALL]: 'translateX(6px)' },
  },
  count: { marginTop: '0.5em', color: 'var(--os-muted)', fontSize: 'var(--os-size-body)', fontWeight: 400, letterSpacing: 0, lineHeight: 1 },
  more: {
    display: 'grid',
    gridTemplateRows: { default: '1fr', [TALL]: '0fr' },
    opacity: { default: 1, [TALL]: 0 },
    transitionProperty: 'grid-template-rows, opacity',
    transitionDuration: { default: '500ms, 300ms', [REDUCED]: '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
  moreOn: { gridTemplateRows: '1fr', opacity: 1 },
  text: { minHeight: 0, overflow: 'hidden', paddingInlineStart: 'var(--os-space-2)', color: 'var(--os-muted)' },
  line: { display: 'flex', alignItems: 'center', gap: 'var(--os-space-2)', minHeight: 'var(--os-control)' },
})

type LibraryIndexProps = { kinds: { kind: string, href: string, title: string, text: string, count: number }[] }

/** The kinds of the library. The page steps through them, and the pointer or the keyboard picks one. */
export function LibraryIndex({ kinds }: LibraryIndexProps) {
  const t = useTranslations('home')
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<number>()
  const [paused] = usePaused()
  const section = useRef<HTMLElement>(null)
  useHomeMotion((motion) => motion.stepThroughKinds(section.current!, kinds.length, setStep))
  const on = picked ?? step

  return (
    <section ref={section} {...stylex.props(styles.section)}>
      <div {...stylex.props(shared.container, styles.pin)}>
        <div>
          <h2 {...stylex.props(styles.title)}>{t('kinds')}</h2>
          <ul onPointerLeave={() => setPicked(undefined)} {...stylex.props(styles.list)}>
            {kinds.map(({ kind, href, title, text, count }, i) => (
              <li key={kind} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPicked(i) }}>
                <Link
                  href={href}
                  onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setPicked(i) }}
                  onBlur={() => setPicked(undefined)}
                  {...stylex.props(styles.link)}
                >
                  <span {...stylex.props(styles.name, i === on && styles.nameOn)}>{title}{' '}<span {...stylex.props(styles.count)}>{count}</span></span>
                  <span {...stylex.props(styles.more, i === on && styles.moreOn)}>
                    <span {...stylex.props(styles.text)}><span {...stylex.props(styles.line)}>{text}<ArrowRight size={16} aria-hidden /></span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div data-shape {...stylex.props(styles.shape)}><ParticleCanvas shape={KIND_SHAPES[kinds[on].kind]} count={1700} paused={paused} {...stylex.props(styles.canvas)} /></div>
      </div>
    </section>
  )
}

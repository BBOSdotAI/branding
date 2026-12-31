'use client'

import { Button, ParticleCanvas, type ParticleShape, type ParticleState } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { ChoiceButtons } from '@/components/library/choice-buttons'
import { media } from '../../lib/breakpoints.stylex.ts'
import { usePaused } from './motion-pause.tsx'
import { useHomeMotion } from './use-home-motion.ts'

const SHAPES = ['sphere', 'ring', 'wave', 'galaxy', 'helix', 'cube', 'matrix', 'field', 'dither', 'orbital', 'radial', 'cluster'] as const satisfies ParticleShape[]
const STATES: ParticleState[] = ['idle', 'listening', 'thinking', 'speaking']

const styles = stylex.create({
  stage: { paddingTop: 'var(--os-space-2)' },
  canvas: { height: { default: '380px', [media.tablet]: 'clamp(360px, calc(100svh - 440px), 620px)' }, touchAction: 'pan-y', cursor: 'crosshair' },
  // The scrolling fades them out, but not from under the keyboard.
  controls: { opacity: { default: null, ':has(:focus-visible)': '1 !important' }, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--os-space-2)', paddingInline: 'var(--os-space-4)' },
  shape: { display: 'flex', alignItems: 'center', borderRadius: 'var(--os-radius-full)', backgroundColor: 'var(--os-surface-raised)' },
  name: { minWidth: '56px', fontSize: 'var(--os-size-ui)', fontWeight: 500, textAlign: 'center', textTransform: 'capitalize' },
  // Reduced motion has already stopped the dots.
  pause: { display: { default: null, '@media (prefers-reduced-motion: reduce)': 'none' } },
})

/** The dots of the brand, to play with. */
export function HeroStage() {
  const t = useTranslations('home.stage')
  const [shape, setShape] = useState<(typeof SHAPES)[number]>('sphere')
  const [state, setState] = useState<ParticleState>('idle')
  const [spread, setSpread] = useState(0)
  const [paused, setPaused] = usePaused()
  const stage = useRef<HTMLDivElement>(null)
  const controls = useRef<HTMLDivElement>(null)
  useHomeMotion((motion) => motion.openStage(stage.current!, controls.current!, setSpread))

  function turn(by: number) {
    setShape(SHAPES[(SHAPES.indexOf(shape) + by + SHAPES.length) % SHAPES.length])
    if (state === 'thinking') setState('idle') // it has a figure of its own, which would hide the new one
  }

  return (
    <div ref={stage} {...stylex.props(styles.stage)}>
      <ParticleCanvas shape={shape} state={state} spread={spread} paused={paused} {...stylex.props(styles.canvas)} />
      <div ref={controls} {...stylex.props(styles.controls)}>
        <ChoiceButtons label={t('state')} options={STATES.map((value) => ({ value, label: t(value) }))} value={state} onChange={setState} />
        <div role="group" aria-label={t('shape')} {...stylex.props(styles.shape)}>
          <Button variant="ghost" iconOnly aria-label={t('previous')} onClick={() => turn(-1)}><ChevronLeft size={16} aria-hidden /></Button>
          <span aria-live="polite" lang="en" {...stylex.props(styles.name)}>{shape}</span>
          <Button variant="ghost" iconOnly aria-label={t('next')} onClick={() => turn(1)}><ChevronRight size={16} aria-hidden /></Button>
        </div>
        <Button iconOnly aria-label={t(paused ? 'play' : 'pause')} onClick={() => setPaused(!paused)} {...stylex.props(styles.pause)}>
          {paused ? <Play size={16} fill="currentColor" aria-hidden /> : <Pause size={16} fill="currentColor" aria-hidden />}
        </Button>
      </div>
    </div>
  )
}

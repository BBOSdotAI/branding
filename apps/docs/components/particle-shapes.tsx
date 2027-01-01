'use client'

import { Button, ParticleCanvas, type ParticleState } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { ChoiceButtons } from '@/components/library/choice-buttons'
import { type Shape, SHAPES, STATES } from '@/lib/particle-looks'

const styles = stylex.create({
  buttons: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--os-space-2)' },
  canvas: { width: '100%', height: '360px' },
  // Reduced motion has already stopped the dots.
  pause: { display: { default: null, '@media (prefers-reduced-motion: reduce)': 'none' } },
})

/** Every shape and every state of the particles, to try. */
export function ParticleShapes() {
  const t = useTranslations('home.stage')
  const [shape, setShape] = useState<Shape>('sphere')
  const [state, setState] = useState<ParticleState>('idle')
  const [paused, setPaused] = useState(false)

  function choose(name: Shape) {
    setShape(name)
    if (state === 'thinking') setState('idle') // it has a figure of its own, which would hide the new one
  }

  return (
    <>
      <div role="group" aria-label={t('shape')} {...stylex.props(styles.buttons)}>
        {SHAPES.map((name) => (
          <Button key={name} lang="en" variant={name === shape ? 'primary' : 'secondary'} aria-pressed={name === shape} onClick={() => choose(name)}>{name}</Button>
        ))}
      </div>
      <ParticleCanvas shape={shape} state={state} paused={paused} {...stylex.props(styles.canvas)} />
      <div {...stylex.props(styles.buttons)}>
        <ChoiceButtons label={t('state')} options={STATES.map((value) => ({ value, label: t(value) }))} value={state} onChange={setState} />
        <Button onClick={() => setPaused(!paused)} {...stylex.props(styles.pause)}>{t(paused ? 'play' : 'pause')}</Button>
      </div>
    </>
  )
}

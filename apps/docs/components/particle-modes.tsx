'use client'

import { Button, ParticleCanvas, type ParticleMode } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

const MODES: ParticleMode[] = ['wave', 'attract', 'disperse', 'orbit', 'sphere']

const styles = stylex.create({
  buttons: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-2)' },
  canvas: { width: '100%', height: '360px' },
})

export function ParticleModes() {
  const t = useTranslations('docs.particles')
  const [mode, setMode] = useState<ParticleMode>('sphere')
  return (
    <>
      <div role="group" aria-label={t('label')} {...stylex.props(styles.buttons)}>
        {MODES.map((name) => (
          <Button key={name} lang="en" variant={name === mode ? 'primary' : 'secondary'} aria-pressed={name === mode} onClick={() => setMode(name)}>{name}</Button>
        ))}
      </div>
      <ParticleCanvas mode={mode} {...stylex.props(styles.canvas)} />
    </>
  )
}

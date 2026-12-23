'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { ParticleCanvas } from '@/components/88os/particle-canvas'
import { PARTICLE_MODES, type ParticleMode } from '@/components/88os/particle-field.js'
import { ToggleButtons } from '@/components/toggle-buttons'

export function ParticleModes() {
  const t = useTranslations('docs.particles')
  const [mode, setMode] = useState<ParticleMode>('sphere')
  return (
    <>
      <ToggleButtons label={t('label')} names={PARTICLE_MODES} value={mode} onChange={setMode} textOf={(name) => <span lang="en">{name}</span>} />
      <ParticleCanvas className="h-90 w-full" mode={mode} />
    </>
  )
}

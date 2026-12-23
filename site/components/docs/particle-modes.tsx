'use client'

import { useState } from 'react'
import { ParticleCanvas } from '@/components/88os/particle-canvas'
import { PARTICLE_MODES, type ParticleMode } from '@/components/88os/particle-field.js'
import { ToggleButtons } from '@/components/toggle-buttons'

export function ParticleModes() {
  const [mode, setMode] = useState<ParticleMode>('sphere')
  return (
    <>
      <ToggleButtons label="Particle mode" names={PARTICLE_MODES} value={mode} onChange={setMode} />
      <ParticleCanvas className="h-90 w-full" mode={mode} />
    </>
  )
}

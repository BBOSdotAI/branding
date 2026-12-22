'use client'

import { useEffect, useRef, type ComponentProps } from 'react'
import { createParticleField, type ParticleField, type ParticleMode } from './particle-field.js'

/** One per screen, in a hero, a loading or an empty state. A new mode morphs. Give it a size unless its parent is os-hero or os-empty. */
export function ParticleCanvas({ mode = 'wave', ...props }: Omit<ComponentProps<'canvas'>, 'ref'> & { mode?: ParticleMode }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const field = useRef<ParticleField | null>(null)
  const firstMode = useRef(mode)

  useEffect(() => {
    const created = createParticleField(canvas.current!, { mode: firstMode.current })
    field.current = created
    return created.destroy
  }, [])
  useEffect(() => field.current?.setMode(mode), [mode])

  return <canvas ref={canvas} aria-hidden="true" {...props} />
}

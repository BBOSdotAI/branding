import { render } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { PARTICLE_MODES as OLD_MODES, particlePosition } from '../../../../kit/particle-field.js'
import { PARTICLE_MODES, particleModes } from '../particle-modes.ts'
import { ParticleCanvas } from './particle-canvas.tsx'

test('the five modes of the kit', () => {
  expect(PARTICLE_MODES).toEqual(OLD_MODES)
})

test.each(PARTICLE_MODES)('%s puts its dots where the kit puts them', (mode) => {
  for (const time of [0, 4, 61.5]) {
    for (let index = 0; index < 50; index++) expect(particleModes[mode](index, 50, time, 640, 200)).toEqual(particlePosition(mode, index, 50, time, 640, 200))
  }
})

test('a canvas a screen reader skips, with the props and the ref of the project', () => {
  const ref = createRef<HTMLCanvasElement>()
  const { container } = render(<ParticleCanvas ref={ref} mode="sphere" className="mine" hidden />)
  const canvas = container.querySelector('canvas')!
  expect([canvas.getAttribute('aria-hidden'), canvas.classList.contains('mine'), canvas.hidden, ref.current === canvas]).toEqual(['true', true, true, true])
})

import { render } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { PARTICLE_MODES, particleModes } from '../particle-modes.ts'
import { ParticleCanvas } from './particle-canvas.tsx'

const SIZES = [[1440, 900], [1080, 1350], [390, 120], [96, 96], [1440, 200]]

test('has the five brand modes', () => {
  expect(PARTICLE_MODES).toEqual(['wave', 'attract', 'disperse', 'orbit', 'sphere'])
})

test.each(PARTICLE_MODES)('%s keeps every dot inside the canvas at any size and time', (mode) => {
  const outside: string[] = []
  for (const [width, height] of SIZES) {
    for (const count of [1, 7, 650]) {
      for (const time of [0, 3.7, 1000]) {
        for (let index = 0; index < count; index++) {
          const { x, y, radius, alpha } = particleModes[mode](index, count, time, width, height)
          const inside = x - radius >= 0 && x + radius <= width && y - radius >= 0 && y + radius <= height
          if (!(inside && radius > 0 && alpha >= 0 && alpha <= 1)) outside.push(`${width}x${height} n=${count} t=${time} i=${index}`)
        }
      }
    }
  }
  expect(outside).toEqual([])
})

test('a canvas a screen reader skips, with the props and the ref of the project', () => {
  const ref = createRef<HTMLCanvasElement>()
  const { container } = render(<ParticleCanvas ref={ref} mode="sphere" className="mine" hidden />)
  const canvas = container.querySelector('canvas')!
  expect([canvas.getAttribute('aria-hidden'), canvas.classList.contains('mine'), canvas.hidden, ref.current === canvas]).toEqual(['true', true, true, true])
})

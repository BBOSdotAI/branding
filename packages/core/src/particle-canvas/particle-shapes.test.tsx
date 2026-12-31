import { expect, test } from 'vitest'
import { PARTICLE_SHAPES, PARTICLE_STATES, place } from '../particle-shapes.ts'

// The canvas ends at 1.06 on its shorter side, and "wide" times further on the longer one.
const EDGE = 1.06

test('has the twelve shapes and the four states', () => {
  expect(PARTICLE_SHAPES).toEqual(['sphere', 'ring', 'wave', 'galaxy', 'helix', 'cube', 'matrix', 'field', 'dither', 'orbital', 'radial', 'cluster'])
  expect(PARTICLE_STATES).toEqual(['idle', 'listening', 'thinking', 'speaking'])
})

test.each(PARTICLE_SHAPES)('%s keeps every dot on the canvas, at any width, time and state', (shape) => {
  const outside: string[] = []
  for (const state of PARTICLE_STATES) {
    for (const wide of [1, 2.4]) {
      for (const count of [1, 7, 650]) {
        for (const time of [0, 3.7, 1000]) {
          for (let index = 0; index < count; index++) {
            const { x, y, z } = place(shape, state, index, count, time, 1, wide)
            if (!(Math.abs(x) <= EDGE * wide && Math.abs(y) <= EDGE && Number.isFinite(z))) outside.push(`${state} wide=${wide} n=${count} t=${time} i=${index}: ${x} ${y} ${z}`)
          }
        }
      }
    }
  }
  expect(outside).toEqual([])
})

test.each(PARTICLE_SHAPES)('%s is the same for the same time, and each state moves it', (shape) => {
  const at = (state: (typeof PARTICLE_STATES)[number]) => Array.from({ length: 50 }, (_, index) => place(shape, state, index, 50, 5, 1, 2))
  expect(at('idle')).toEqual(at('idle'))
  for (const state of ['listening', 'thinking', 'speaking'] as const) expect(at(state), state).not.toEqual(at('idle'))
})

test('a shape of the project gets the number of the dot, how many there are and the time', () => {
  const calls: number[][] = []
  const shape = (...values: [number, number, number]) => { calls.push(values); return { x: 0.5, y: 0.25, z: 0 } }
  expect(place(shape, 'idle', 3, 10, 2, 0, 1)).toEqual({ x: 0.5, y: 0.25, z: 0 })
  expect(calls).toEqual([[3, 10, 2]])
})

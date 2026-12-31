// Animates the dots of a mode on one canvas.
import { createParticleLoop } from './particle-loop.ts'
import { particleModes, type Dot, type ParticleMode } from './particle-modes.ts'

const MORPH_MS = 1200
const MAX_PARTICLES = 2000
const easeInOut = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2)

export type ParticleField = { setMode(mode: ParticleMode): void, pause(on: boolean): void, destroy(): void }

export function createParticleField(canvas: HTMLCanvasElement, mode: ParticleMode, count: number): ParticleField {
  let time = 4 // the first and the static frame show a formed shape
  let drawn: Dot[] = []
  let morphFrom: Dot[] = []
  let morph = 1

  const loop = createParticleLoop(canvas, {
    settle() { morph = 1 },
    draw(context, width, height, elapsed) {
      time += elapsed / 1000
      morph = Math.min(1, morph + elapsed / MORPH_MS)
      const total = Math.floor(Math.min(count, MAX_PARTICLES, (width * height) / 100))
      const k = easeInOut(morph)
      context.clearRect(0, 0, width, height)
      context.fillStyle = getComputedStyle(canvas).color
      drawn = Array.from({ length: total }, (_, i) => {
        const dot = particleModes[mode](i, total, time, width, height)
        const from = morph < 1 ? morphFrom[i] : undefined
        if (from) for (const key of ['x', 'y', 'radius', 'alpha'] as const) dot[key] = from[key] + (dot[key] - from[key]) * k
        context.globalAlpha = dot.alpha
        context.beginPath()
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
        context.fill()
        return dot
      })
    },
  })

  return {
    setMode(next) {
      if (next === mode) return
      mode = next
      morphFrom = drawn
      morph = 0
      loop?.update()
    },
    pause: (on) => loop?.pause(on),
    destroy: () => loop?.destroy(),
  }
}

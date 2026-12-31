// Animates the dots of a shape on one canvas. A spring pulls each dot to its place, so that anything can change on the way.
import { createParticleLoop } from './particle-loop.ts'
import { noise, place, random, type ParticleShape, type ParticleState } from './particle-shapes.ts'

const MAX_PARTICLES = 5000
const FRAME_MS = 1000 / 60
const TONES = [0.35, 0.55, 0.78, 1]
const DEPTHS = [0.28, 0.5, 0.8, 1]

type SpringDot = { x: number, y: number, z: number, vx: number, vy: number }
export type ParticleLook = { shape: ParticleShape, state: ParticleState, spread: number }
export type ParticleSprings = { setLook(look: ParticleLook): void, pause(on: boolean): void, destroy(): void }

const limit = (value: number, most: number) => Math.max(0, Math.min(most, Math.floor(value)))

export function createParticleSprings(canvas: HTMLCanvasElement, look: ParticleLook, count: number): ParticleSprings {
  let time = 2 // the first and the static frame show a formed shape
  let level = 0
  let arrive = true
  let scale = 1
  let dots: SpringDot[] = []
  let pointer: { x: number, y: number } | null = null

  function target(i: number, wide: number) {
    const { shape, state, spread } = look
    const point = place(shape, state, i, dots.length, time, level, wide)
    if (!spread) return point
    const far = 1 + spread * (0.5 + random(i, 20) * 1.9)
    const turn = spread * (random(i, 21) - 0.5) * 1.4
    return { x: (point.x * Math.cos(turn) - point.y * Math.sin(turn)) * far, y: (point.x * Math.sin(turn) + point.y * Math.cos(turn)) * far, z: point.z }
  }

  function move(dot: SpringDot, x: number, y: number, step: number) {
    dot.vx += (x - dot.x) * 0.045 * step
    dot.vy += (y - dot.y) * 0.045 * step
    if (pointer) push(dot, pointer, (distance) => Math.max(0, 1 - distance / 0.28) * 0.02 * step)
    dot.vx *= 0.8 ** step
    dot.vy *= 0.8 ** step
    dot.x += dot.vx * step
    dot.y += dot.vy * step
  }

  const loop = createParticleLoop(canvas, {
    settle() { arrive = true },
    draw(context, width, height, elapsed) {
      const step = Math.min(3, elapsed / FRAME_MS)
      const total = Math.floor(Math.min(count, MAX_PARTICLES, (width * height) / 20) * (width < 640 ? 0.55 : 1))
      const wide = width / Math.min(width, height)
      time += elapsed / 1000
      scale = Math.min(width, height) / 2.12
      const loud = look.state === 'listening' || look.state === 'speaking'
      if (arrive) level = loud ? 0.7 : 0
      else level += ((loud ? Math.max(0, 0.5 + 0.35 * Math.sin(time * 9) + 0.25 * Math.sin(time * 3.7)) : 0) - level) * Math.min(1, 0.2 * step)
      if (dots.length !== total) {
        dots = Array.from({ length: total }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0 }))
        arrive = true
      }

      // Dots of one tone and one depth are one path: thousands of single ones are slow.
      const groups = Array.from({ length: 20 }, (): SpringDot[] => [])
      dots.forEach((dot, i) => {
        if (arrive || step) {
          const { x, y, z } = target(i, wide)
          dot.z = z
          if (arrive) Object.assign(dot, { x, y, vx: 0, vy: 0 })
          else move(dot, x, y, step)
        }
        const light = 0.5 - dot.y * 0.5 + 0.4 * noise(dot.x * 1.4, dot.y * 1.4, dot.z, time * 0.7)
        groups[limit(light * 5, 4) * 4 + limit((dot.z + 1) * 2, 3)].push(dot)
      })
      arrive = false

      const { color, borderTopColor } = getComputedStyle(canvas)
      context.clearRect(0, 0, width, height)
      groups.forEach((group, index) => {
        const [tone, depth] = [Math.floor(index / 4), index % 4]
        const radius = Math.max(0.45, scale * (0.0042 + 0.0021 * depth))
        context.fillStyle = tone === 4 ? borderTopColor : color
        context.globalAlpha = (TONES[tone] ?? 1) * DEPTHS[depth] * (1 - look.spread * 0.92)
        context.beginPath()
        for (const dot of group) {
          const [x, y] = [width / 2 + dot.x * scale, height / 2 + dot.y * scale]
          context.moveTo(x + radius, y)
          context.arc(x, y, radius, 0, Math.PI * 2)
        }
        context.fill()
      })
    },
  })

  const at = (event: PointerEvent) => {
    const { left, top, width, height } = canvas.getBoundingClientRect()
    const zoom = width / canvas.clientWidth
    return { x: (event.clientX - left - width / 2) / zoom / scale, y: (event.clientY - top - height / 2) / zoom / scale }
  }
  const onMove = (event: PointerEvent) => { pointer = at(event) }
  const onLeave = () => { pointer = null }
  const onDown = (event: PointerEvent) => {
    if (loop?.still) return
    const from = at(event)
    for (const dot of dots) push(dot, from, (distance) => 0.16 * Math.exp(-distance * 1.6))
  }
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerdown', onDown)
  for (const type of ['pointerleave', 'pointercancel'] as const) canvas.addEventListener(type, onLeave)

  return {
    setLook(next) {
      look = next
      loop?.update()
    },
    pause: (on) => loop?.pause(on),
    destroy() {
      loop?.destroy()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerdown', onDown)
      for (const type of ['pointerleave', 'pointercancel'] as const) canvas.removeEventListener(type, onLeave)
    },
  }
}

function push(dot: SpringDot, from: { x: number, y: number }, force: (distance: number) => number) {
  const [x, y] = [dot.x - from.x, dot.y - from.y]
  const distance = Math.hypot(x, y) || 1
  dot.vx += (x / distance) * force(distance)
  dot.vy += (y / distance) * force(distance)
}

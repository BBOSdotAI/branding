// Where each dot of a shape is. The canvas is 2 units high; x and y start in its middle, z goes from -1, far, to 1, near.
import { patternPaths } from './pattern-paths.ts'

const TURN = Math.PI * 2
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

export type Point = { x: number, y: number, z: number }

const fraction = (value: number) => value - Math.floor(value)
export const random = (i: number, salt: number) => fraction(Math.sin(i * 127.1 + salt * 311.7) * 43758.5453)
/** From -1 to 1, a little different from the place beside it. */
export const noise = (x: number, y: number, z: number, t: number) => (Math.sin(x * 3.1 + t * 1.3) + Math.sin(y * 4.2 - t * 1.7) + Math.sin(z * 3.7 + t * 1.1)) / 3
const spin = (x: number, y: number, z: number, angle: number): Point => ({ x: x * Math.cos(angle) + z * Math.sin(angle), y, z: z * Math.cos(angle) - x * Math.sin(angle) })

/** Dot i of n, spread evenly over a ball. */
function onBall(i: number, n: number, angle: number): Point {
  const y = 1 - (2 * (i + 0.5)) / n
  const radius = Math.sqrt(1 - y * y)
  return spin(Math.cos(i * GOLDEN_ANGLE) * radius, y, Math.sin(i * GOLDEN_ANGLE) * radius, angle)
}

type Pixel = { x: number, y: number, size: number, opacity: number }
const pixels = new Map<string, Pixel[]>()
function pixelsOf(name: keyof typeof patternPaths) {
  if (!pixels.has(name)) {
    pixels.set(name, (patternPaths[name] as [number, string][]).flatMap(([opacity, path]) =>
      [...path.matchAll(/M([\d.]+) ([\d.]+)h([\d.]+)/g)].map(([, x, y, size]) => ({ x: +x + +size / 2 - 32, y: +y + +size / 2 - 32, size: +size, opacity }))))
  }
  return pixels.get(name)!
}

// The dots of one pixel fill a square of three by three, corners first, so that a few still look square.
const CELLS = [0, 8, 2, 6, 4, 1, 7, 3, 5]
const pattern = (name: keyof typeof patternPaths) => (i: number): Point => {
  const all = pixelsOf(name)
  const { x, y, size, opacity } = all[i % all.length]
  const cell = CELLS[Math.floor(i / all.length) % 9]
  return { x: (x + ((cell % 3) - 1) * size * 0.42) / 34, y: (y + (Math.floor(cell / 3) - 1) * size * 0.42) / 34, z: opacity * 2 - 1 }
}

/** Dot i of n at time t, in seconds, on a canvas "wide" times as wide as it is high. */
const shapes = {
  sphere(i: number, n: number, t: number): Point {
    const still = onBall(i, n, 0)
    const radius = 0.86 + 0.05 * noise(still.x, still.y, still.z, t)
    return spin(still.x * radius, still.y * radius, still.z * radius, t * 0.35)
  },
  ring(i: number, n: number, t: number): Point {
    const angle = (i / n) * TURN + t * 0.3
    const around = random(i, 1) * TURN
    const tube = 0.15 * Math.sqrt(random(i, 2))
    const radius = 0.76 + Math.cos(around) * tube + 0.03 * Math.sin(angle * 5 + t * 2)
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, z: Math.sin(around) * tube * 6 }
  },
  // Seven lines over the whole width.
  wave(i: number, n: number, t: number, wide: number): Point {
    const line = i % 7
    const along = (Math.floor(i / 7) / (n / 7)) * 2 - 1
    return { x: along * wide, y: Math.sin(along * wide * 2.1 + t * 1.6 + line * 0.55) * 0.42 * (1 - along * along) + (random(i, 3) - 0.5) * 0.05, z: (line - 3) / 3 }
  },
  galaxy(i: number, _: number, t: number, wide: number): Point {
    const radius = Math.sqrt(random(i, 4))
    const angle = ((i % 3) / 3) * TURN + radius * 4.5 + t * 0.4 + (random(i, 5) - 0.5) * 0.7
    return { x: Math.cos(angle) * radius * Math.min(wide * 0.92, 1.7), y: Math.sin(angle) * radius * 0.82, z: Math.sin(angle) * radius }
  },
  helix(i: number, n: number, t: number, wide: number): Point {
    const x = ((Math.floor(i / 2) / (n / 2)) * 2 - 1) * Math.min(wide * 0.9, 2.4)
    const angle = x * 3.4 + t * 1.4 + (i % 2) * Math.PI
    return { x: x + (random(i, 7) - 0.5) * 0.05, y: Math.cos(angle) * 0.46 + (random(i, 6) - 0.5) * 0.08, z: Math.sin(angle) }
  },
  cube(i: number, _: number, t: number): Point {
    const face = i % 6
    const [a, b, side] = [random(i, 8) * 2 - 1, random(i, 9) * 2 - 1, face % 2 ? 1 : -1]
    const [x, y, z] = face < 2 ? [side, a, b] : face < 4 ? [a, side, b] : [a, b, side]
    const turned = spin(x * 0.55, y * 0.55, z * 0.55, t * 0.5)
    return { x: turned.x, y: turned.y * Math.cos(0.5) - turned.z * Math.sin(0.5), z: turned.z * Math.cos(0.5) + turned.y * Math.sin(0.5) }
  },
  matrix: pattern('matrix'),
  field: pattern('field'),
  dither: pattern('dither'),
  orbital: pattern('orbital'),
  radial: pattern('radial'),
  cluster: pattern('cluster'),
}

export type ParticleShape = keyof typeof shapes | ((index: number, count: number, time: number) => Point)
export const PARTICLE_SHAPES = Object.keys(shapes) as (keyof typeof shapes)[]

export type ParticleState = 'idle' | 'listening' | 'thinking' | 'speaking'
export const PARTICLE_STATES: ParticleState[] = ['idle', 'listening', 'thinking', 'speaking']

/** "level" is how loud the voice is, from 0 to 1. */
export function place(shape: ParticleShape, state: ParticleState, i: number, n: number, t: number, level: number, wide: number): Point {
  if (state === 'thinking') {
    // Four balls in a row, each a moment behind the one before.
    const ball = i % 4
    const { x, y, z } = onBall(Math.floor(i / 4), Math.ceil(n / 4), t * 2.2)
    const fit = Math.min(1, wide * 0.8)
    return { x: ((ball - 1.5) * 0.68 + x * 0.25) * fit, y: (0.16 * Math.sin(t * 6 - ball * 0.9) + y * 0.25) * fit, z }
  }
  const { x, y, z } = typeof shape === 'function' ? shape(i, n, t) : shapes[shape](i, n, t, wide)
  if (state === 'idle') return { x, y, z }
  if (state === 'speaking' && shape === 'wave') return { x, y: y * (1 + level), z }
  // At its largest it still fits.
  const size = state === 'listening'
    ? 1 + level * (0.2 * noise(x, y, z, t * 3) - 0.08)
    : 1 + level * (0.13 * Math.sin(Math.hypot(x, y) * 9 - t * 10) - 0.01)
  return { x: shape === 'wave' ? x : x * size, y: y * size, z }
}

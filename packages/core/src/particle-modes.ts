// Where each dot is, ported from kit/particle-field.js. The unit tests compare the two while the kit is there.
const TURN = Math.PI * 2
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

export type Dot = { x: number, y: number, radius: number, alpha: number }

const fraction = (value: number) => value - Math.floor(value)
const random = (i: number, salt: number) => fraction(Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453)
const fadeEnds = (progress: number) => Math.min(1, progress * 6, (1 - progress) * 6) // hides the jump where a loop restarts

/** Dot i of n at time t (seconds) on a w × h canvas. */
export const particleModes = {
  // A ribbon that runs away to the right: dots circle a tube, so they gather along its two edges.
  wave(i: number, n: number, t: number, w: number, h: number): Dot {
    const u = random(i, 1)
    const across = Math.sin(TURN * random(i, 2) + t * 0.2)
    const center = 0.4 + 0.2 * u + 0.05 * Math.sin(u * 5 - t * 0.6)
    const spread = 0.27 + 0.05 * Math.sin(u * 4 + t * 0.4)
    const near = 1 - u
    return { x: 4 + u * (w - 8), y: (center + spread * Math.sign(across) * Math.abs(across) ** 0.65) * h, radius: 0.6 + near * 0.9, alpha: 0.2 + 0.7 * near }
  },

  // Two streams meet in the middle: work coming in.
  attract(i: number, n: number, t: number, w: number, h: number): Dot {
    const progress = fraction(random(i, 1) + t * 0.06)
    const distance = 1 - progress
    const y = h / 2 + (random(i, 2) - 0.5) * 2 * distance * h * 0.38
    return { x: w / 2 + (i % 2 ? 1 : -1) * distance * w * 0.47, y, radius: 0.6 + random(i, 3) * 0.8, alpha: Math.min(1, progress * 6) * (0.25 + (0.65 * y) / h) }
  },

  // Dots leave the middle and fill the frame evenly: growth.
  disperse(i: number, n: number, t: number, w: number, h: number): Dot {
    const progress = fraction(random(i, 1) + t * 0.03)
    const edge = random(i, 2) * 4
    const along = fraction(edge) * 2 - 1
    const [dx, dy] = [[along, -1], [1, along], [along, 1], [-1, along]][Math.floor(edge)]
    const distance = Math.sqrt(progress) * 0.47
    const y = h / 2 + dy * distance * h
    return { x: w / 2 + dx * distance * w, y, radius: 0.6 + (0.9 * y) / h, alpha: fadeEnds(progress) * (0.2 + (0.7 * y) / h) }
  },

  // A flat ring, dense on its inner edge: continuous processing.
  orbit(i: number, n: number, t: number, w: number, h: number): Dot {
    const reach = 0.28 + 0.19 * random(i, 2) ** 2
    const angle = TURN * random(i, 1) + (t * 0.05) / reach
    const size = Math.min(w, h * 2) * reach
    const near = (1 - Math.cos(angle)) / 2
    return { x: w / 2 + Math.cos(angle) * size, y: h / 2 + Math.sin(angle) * size * 0.42, radius: 0.6 + near * 0.8, alpha: 0.15 + 0.75 * near }
  },

  // The Fabric Core: the logo's golden-angle disc, with light moving through it.
  sphere(i: number, n: number, t: number, w: number, h: number): Dot {
    const spacing = (Math.min(w, h) * 0.47) / Math.sqrt(n)
    const angle = (i + 1) * GOLDEN_ANGLE + t * 0.05
    const distance = spacing * Math.sqrt(i + 0.5)
    return {
      x: w / 2 + Math.cos(angle) * distance,
      y: h / 2 + Math.sin(angle) * distance,
      radius: spacing * (0.215 + 0.065 * (i % 4)),
      alpha: 0.65 + 0.35 * Math.sin(i * 0.22 - t * 0.8),
    }
  },
}

export type ParticleMode = keyof typeof particleModes

export const PARTICLE_MODES = Object.keys(particleModes) as ParticleMode[]

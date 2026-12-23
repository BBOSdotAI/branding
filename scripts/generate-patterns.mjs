// Writes kit/patterns/*.svg. Run: node scripts/generate-patterns.mjs
//
// Square pixels on a 21 x 21 grid inside a circle, after docs/full/Screenshot 2026-12-22 at 14.49.53.png.
// Four sizes and four brightness steps. The colour comes from the page: the files are masks.
import { mkdirSync, writeFileSync } from 'node:fs'

const HALF = 10
const PITCH = 3
const SIZES = [0.6, 1.1, 1.6, 2.1]
const LIGHTS = [0.35, 0.55, 0.8, 1]

/** A number from 0 to 1 that depends only on the pixel, so every run writes the same file. */
function noise(x, y) {
  let n = Math.imul(x + 31, 374761393) ^ Math.imul(y + 67, 668265263)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 2 ** 32
}

const wave = (value) => 0.5 + 0.5 * Math.sin(value)

/** x and y run from -10 to 10. Returns [size, brightness] from 0 to 1, or nothing for an empty place. */
export const PATTERNS = {
  matrix: () => [1, 1],

  field(x, y, r, angle) {
    const flow = wave(2 * angle + 0.55 * r)
    if (noise(x, y) > 0.35 + 0.5 * flow) return
    return [0.25 * noise(y, x) + 0.75 * flow, 0.3 + 0.7 * noise(x + 5, y - 9)]
  },

  dither(x, y) {
    const across = (((x + y + 5) % 9) + 9) % 9
    if (across > 5) return
    return [1 - across / 6, 0.1 + 0.9 * wave((x - y) * 0.28 + across * 0.2)]
  },

  orbital(x, y, r, angle) {
    const ring = [0, 4.6, 9].findIndex((at) => Math.abs(r - at) < (at ? 1.15 : 1.5))
    if (ring < 0) return
    const turn = angle + ring * 2.2
    return ring ? [0.3 + 0.7 * wave(turn), 0.15 + 0.85 * wave(turn + 0.9)] : [1, 1]
  },

  radial(x, y, r, angle) {
    const arm = Math.round(angle / (Math.PI / 4))
    const side = Math.abs(r * Math.sin(angle - arm * (Math.PI / 4)))
    if (side > (r > 6 ? 1.45 : 0.6)) return
    const out = r / HALF
    return [r < 1 ? 1 : 0.2 + 0.8 * out, 0.3 + 0.7 * wave(arm * 1.7 + 0.5 * r)]
  },

  cluster(x, y) {
    const groups = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [6.9 * Math.cos((i + 0.5) * Math.PI / 3), 6.9 * Math.sin((i + 0.5) * Math.PI / 3)])]
    const near = groups.map(([cx, cy], group) => [Math.hypot(x - cx, y - cy), group]).sort((a, b) => a[0] - b[0])[0]
    if (near[0] > 3.05) return
    return [1 - near[0] / 4.2, near[1] ? 0.25 + 0.75 * wave(near[1] * 1.9 + (x - y) * 0.18) : 1]
  },
}

export function patternSvg(name) {
  const paths = {}
  for (let y = -HALF; y <= HALF; y++) {
    for (let x = -HALF; x <= HALF; x++) {
      const r = Math.hypot(x, y)
      const pixel = r <= HALF + 0.35 && PATTERNS[name](x, y, r, Math.atan2(y, x))
      if (!pixel) continue
      const [size, light] = [SIZES, LIGHTS].map((steps, i) => steps[Math.min(3, Math.floor(pixel[i] * 4 + 1e-9))]) // sin and cos differ in the last digit between machines
      const at = (value) => +(32 + value * PITCH - size / 2).toFixed(2)
      ;(paths[light] ??= []).push(`M${at(x)} ${at(y)}h${size}v${size}h-${size}z`)
    }
  }
  const body = Object.entries(paths).sort(([a], [b]) => a - b).map(([light, d]) => `<path opacity="${light}" d="${d.join('')}"/>`)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="#fff">\n${body.join('\n')}\n</svg>\n`
}

if (process.argv[1]?.endsWith('generate-patterns.mjs')) {
  const folder = new URL('../kit/patterns/', import.meta.url)
  mkdirSync(folder, { recursive: true })
  for (const name of Object.keys(PATTERNS)) writeFileSync(new URL(`${name}.svg`, folder), patternSvg(name))
}

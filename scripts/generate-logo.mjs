// Writes kit/logo-mark.svg and kit/logo-mark-inverse.svg. Run: node scripts/generate-logo.mjs
//
// The numbers were measured on docs/init/photo_2026-12-22_11-29-05.jpg: 94 equal dots on a
// golden-angle spiral (0.08px mean error), dot radius 0.48 of the spacing, seven brightness steps.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const DOTS = 94
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const SPACING = 3
const CENTER = 32

export function logoMark(color) {
  const dots = Array.from({ length: DOTS }, (_, index) => {
    const i = index + 1
    const distance = SPACING * Math.sqrt(i)
    const x = CENTER + distance * Math.cos(i * GOLDEN_ANGLE)
    const y = CENTER + distance * Math.sin(i * GOLDEN_ANGLE)
    return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="1.44" opacity="${(0.3 + 0.1 * (i % 7)).toFixed(1)}"/>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="${color}">\n<title>88OS</title>\n${dots.join('\n')}\n</svg>\n`
}

export const LOGO_FILES = { 'logo-mark.svg': '#ffffff', 'logo-mark-inverse.svg': '#000000' }

if (process.argv[1]?.endsWith('generate-logo.mjs')) {
  for (const [name, color] of Object.entries(LOGO_FILES)) {
    writeFileSync(fileURLToPath(new URL(`../kit/${name}`, import.meta.url)), logoMark(color))
  }
}

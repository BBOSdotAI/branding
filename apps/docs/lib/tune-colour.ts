// Any colour as an accent: moved towards white or black only as far as it takes to be read. tests/accents.test.mjs holds the same rules.
import colours from './look-colours.json' with { type: 'json' }

export type Theme = 'dark' | 'light'
export type Tuned = { accent: string, on: string, ring: string }

/** The colours of packages/tokens that the accent stands on. */
const SURFACES = colours.surfaces
const [BLACK, WHITE] = [SURFACES.dark[0], SURFACES.light[0]]
/** How much of the accent a hovered primary button and the ring keep. */
const HOVER = 0.92
const RING = 0.75

const channels = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))
const linear = (value: number) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
const luminance = (hex: string) => channels(hex).reduce((sum, value, index) => sum + linear(value / 255) * [0.2126, 0.7152, 0.0722][index], 0)

export function contrast(a: string, b: string) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

/** "share" of the first colour over the second. */
export function mix(top: string, under: string, share: number) {
  const below = channels(under)
  return `#${channels(top).map((value, index) => Math.round(value * share + below[index] * (1 - share)).toString(16).padStart(2, '0')).join('')}`
}

function move(from: string, theme: Theme, good: (hex: string) => boolean) {
  const end = theme === 'dark' ? WHITE : BLACK
  for (let share = 1; share > 0; share -= 0.01) {
    const hex = mix(from, end, share)
    if (good(hex)) return hex
  }
  return end
}

/** Words on it, also while the pointer is on the button. */
const carries = (accent: string, on: string, theme: Theme) => Math.min(contrast(accent, on), contrast(mix(accent, SURFACES[theme][0], HOVER), on)) >= 4.5
/** Black words on the dark steps of a light page would pass too, and look dirty. */
const WORDS = { dark: [WHITE, BLACK], light: [WHITE] }
const wordsOn = (accent: string, theme: Theme) => WORDS[theme].find((on) => carries(accent, on, theme))
const seen = (hex: string, theme: Theme, share = 1) => SURFACES[theme].every((surface) => contrast(mix(hex, surface, share), surface) >= 3)

export function tune(hex: string, theme: Theme): Tuned {
  const accent = move(hex, theme, (one) => seen(one, theme) && !!wordsOn(one, theme))
  return { accent, on: wordsOn(accent, theme)!, ring: move(accent, theme, (one) => seen(one, theme, RING)) }
}

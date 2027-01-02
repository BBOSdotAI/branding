// The accents of the Theme button: readable on every surface, and the same in the CSS of the site and in "Copy theme".
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ACCENT_COLORS, ACCENT_CSS, ACCENTS, accentCode, ON_ACCENT } from '../lib/accents.ts'
import { light, tokens } from '../../../packages/tokens/generate.mjs'

const channel = (value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
const luminance = (hex) => [1, 3, 5].map((at) => channel(parseInt(hex.slice(at, at + 2), 16) / 255))
  .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0)
const contrast = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

test('each accent has 3:1 on every surface as a line, and 4.5:1 under words', () => {
  assert.deepEqual(['mono', ...Object.keys(ACCENT_COLORS)], [...ACCENTS])
  for (const [name, colors] of Object.entries(ACCENT_COLORS)) {
    for (const [theme, surfaces] of Object.entries({ dark: tokens.color, light: { ...tokens.color, ...light.color } })) {
      for (const surface of ['bg', 'surface', 'tile', 'surface-raised']) {
        const ratio = contrast(colors[theme], surfaces[surface].$value)
        assert.ok(ratio >= 3, `${name} on ${surface}, ${theme}: ${ratio.toFixed(2)}`)
      }
      assert.ok(contrast(colors[theme], ON_ACCENT[theme]) >= 4.5, `words on ${name}, ${theme}`)
    }
  }
})

test('the ring of the focus has 3:1 on every surface with each accent', () => {
  const share = Number(tokens.color.ring.$value.match(/ (\d+)%/)[1]) / 100
  const mix = (top, under) => `#${[1, 3, 5].map((at) => Math.round(parseInt(top.slice(at, at + 2), 16) * share + parseInt(under.slice(at, at + 2), 16) * (1 - share)).toString(16).padStart(2, '0')).join('')}`
  const low = Object.entries(ACCENT_COLORS).flatMap(([name, colors]) => Object.entries({ dark: tokens.color, light: { ...tokens.color, ...light.color } }).flatMap(([theme, surfaces]) =>
    ['bg', 'surface', 'tile', 'surface-raised'].map((surface) => [`${name} on ${surface}, ${theme}`, contrast(mix(colors[theme], surfaces[surface].$value), surfaces[surface].$value)]).filter(([, ratio]) => ratio < 3)))
  assert.deepEqual(low, [])
})

test('the site has a rule for each accent in each theme, and mono points at the text', () => {
  assert.equal(ACCENT_CSS.split('\n').length, 8)
  assert.match(ACCENT_CSS, /\[data-accent=blue\]\[data-theme=light\], \[data-accent=blue\] \[data-theme=light\] \{ --os-accent: #0b57d0; --os-on-accent: #ffffff; \}/)
  assert.equal(accentCode('blue'), ':root, [data-theme="dark"] { --os-accent: #6aa5ff; --os-on-accent: #000000; }\n[data-theme="light"] { --os-accent: #0b57d0; --os-on-accent: #ffffff; }\n')
  assert.equal(accentCode('mono').split('--os-accent: var(--os-text); --os-on-accent: var(--os-bg);').length, 3)
})

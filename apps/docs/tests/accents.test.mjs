// The accents of the Theme button and any colour of a person: readable on every surface, and the same in the CSS of the site and in "Copy theme".
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ACCENT_COLORS, ACCENT_CSS, ACCENTS, accentCode, BRAND_STATUS, OWN, ownAccent } from '../lib/accents.ts'
import seeds from '../lib/accents.json' with { type: 'json' }
import { THEME_SCRIPT, themeCode } from '../lib/theme.ts'
import { contrast, mix, tune } from '../lib/tune-colour.ts'
import { light, tokens } from '../../../packages/tokens/generate.mjs'

const THEMES = { dark: tokens.color, light: { ...tokens.color, ...light.color } }
const surfacesOf = (theme) => ['bg', 'surface', 'tile', 'surface-raised'].map((name) => THEMES[theme][name].$value)
const RING = Number(tokens.color.ring.$value.match(/ (\d+)%/)[1]) / 100

/** What is wrong with a tuned colour. */
function faults(name, { accent, on, ring }, theme) {
  const need = (what, ratio, least) => ratio >= least ? [] : [`${name}, ${theme}, ${what}: ${ratio.toFixed(2)}`]
  return [
    ...surfacesOf(theme).flatMap((surface) => [
      ...need(`on ${surface}`, contrast(accent, surface), 3),
      ...need(`ring on ${surface}`, contrast(mix(ring, surface, RING), surface), 3),
    ]),
    ...need('words on it', contrast(accent, on), 4.5),
    // button-styles.ts: a hovered primary button has 8% of the page in it.
    ...need('words on it, hovered', contrast(mix(accent, THEMES[theme].bg.$value, 0.92), on), 4.5),
  ]
}

test('each accent has 3:1 on every surface as a line and as a ring, and 4.5:1 under words', () => {
  assert.deepEqual(['mono', ...Object.keys(ACCENT_COLORS)], [...ACCENTS])
  assert.deepEqual(Object.entries(ACCENT_COLORS).flatMap(([name, colours]) => Object.keys(THEMES).flatMap((theme) => faults(name, colours[theme], theme))), [])
})

test('any colour a person picks passes the same rules, and one that passes stays as it is', () => {
  // All the corners and a grid between them.
  const steps = ['00', '33', '66', '99', 'cc', 'ff']
  const colours = steps.flatMap((r) => steps.flatMap((g) => steps.map((b) => `#${r}${g}${b}`)))
  assert.deepEqual(colours.flatMap((hex) => Object.keys(THEMES).flatMap((theme) => faults(hex, tune(hex, theme), theme))), [])
  for (const name of ['cyan', 'teal', 'lime', 'orange', 'rose', 'violet']) assert.equal(ACCENT_COLORS[name].dark.accent, seeds[name])
  assert.equal(ACCENT_COLORS.blue.light.accent, seeds.blue)
})

test('the status colours of the brand have 3:1 as a dot and 4.5:1 as words on every surface', () => {
  assert.deepEqual(Object.entries(BRAND_STATUS).flatMap(([theme, colours]) => Object.entries(colours).flatMap(([name, hex]) =>
    surfacesOf(theme).filter((surface) => contrast(hex, surface) < (name.startsWith('priority') ? 4.5 : 3)).map((surface) => `${name} on ${surface}, ${theme}`))), [])
})

test('the site has a rule for each accent in each theme, and mono points at the text', () => {
  assert.equal(ACCENT_CSS.split('\n').length, 18)
  assert.match(ACCENT_CSS, /\[data-accent=blue\]\[data-theme=light\], \[data-accent=blue\] \[data-theme=light\] \{ --os-accent: #3859f9; --os-on-accent: #ffffff; --os-ring: color-mix\(in srgb, #3859f9 75%, transparent\); \}/)
  assert.equal(accentCode('blue'), ':root, [data-theme="dark"] { --os-accent: #4261f9; --os-on-accent: #ffffff; --os-ring: color-mix(in srgb, #6881fa 75%, transparent); }\n[data-theme="light"] { --os-accent: #3859f9; --os-on-accent: #ffffff; --os-ring: color-mix(in srgb, #3859f9 75%, transparent); }\n')
  assert.equal(accentCode('mono').split('--os-accent: var(--os-text); --os-on-accent: var(--os-bg);').length, 3)
})

test('the copied theme has the own colour, the status colours and the style, and nothing more than was chosen', () => {
  const look = { accent: 'mono', status: 'standard', style: 'signal' }
  assert.equal(themeCode(look), accentCode('mono'))
  const all = themeCode({ accent: 'own', hex: '#8b5cf6', status: 'brand', style: 'orbit' })
  assert.match(all, /^\/\* <html data-style="orbit"> \*\/\n:root/)
  assert.ok(all.includes(`--os-accent: ${tune('#8b5cf6', 'dark').accent};`))
  assert.equal(all.match(/--os-status-done/g).length, 2)
})

/** The script of the page, with a storage of its own. */
function look(stored, runs = 1) {
  const vars = {}
  const root = { dataset: {}, style: { setProperty: (name, value) => { vars[name] = value }, removeProperty: (name) => { delete vars[name] } } }
  const run = new Function('document', 'localStorage', 'matchMedia', 'addEventListener', THEME_SCRIPT)
  for (let i = 0; i < runs; i++) run({ documentElement: root }, { getItem: (key) => stored[key] ?? null }, () => ({ matches: false, addEventListener() {} }), () => {})
  return { ...root.dataset, vars }
}

test('the script takes only choices that exist, and sets an own colour only when it is whole', () => {
  assert.deepEqual(look({}), { theme: 'dark', vars: {} })
  assert.deepEqual(look({ theme: 'light', accent: 'rose', style: 'precision', 'status-colours': 'brand' }), { theme: 'light', accent: 'rose', style: 'precision', statusColours: 'brand', vars: {} })
  assert.deepEqual(look({ accent: 'constructor', style: 'signal', 'status-colours': 'x' }), { theme: 'dark', vars: {} })
  const kept = ownAccent('#8b5cf6')
  const { accent, vars } = look({ accent: 'own', 'own-accent': kept })
  assert.equal(accent, 'own')
  assert.deepEqual(OWN.map((name) => vars[name]), kept.split(' ').slice(1))
  for (const bad of [undefined, '#8b5cf6', `${kept} #000000`, kept.replace('#', 'url(')]) assert.deepEqual(look({ accent: 'own', 'own-accent': bad }), { theme: 'dark', vars: {} }, bad)
})

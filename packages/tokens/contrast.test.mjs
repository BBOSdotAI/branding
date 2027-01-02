import assert from 'node:assert/strict'
import { test } from 'node:test'
import { light, tokens } from './generate.mjs'

const channel = (value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
const luminance = (hex) => [1, 3, 5].map((at) => channel(parseInt(hex.slice(at, at + 2), 16) / 255))
  .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0)
const contrast = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

const SURFACES = ['bg', 'surface', 'tile', 'surface-raised']
const isText = (name) => /^(text|muted|danger|priority-)/.test(name)
const isMark = (name) => /^(status-|border-strong|accent)/.test(name)

for (const [theme, overrides] of Object.entries({ dark: {}, light: light.color })) {
  const colors = { ...tokens.color, ...overrides }
  const hex = (name) => {
    const value = colors[name].$value
    const alias = value.match(/^var\(--os-(.+)\)$/)?.[1]
    return alias ? hex(alias) : value
  }

  test(`${theme}: text has 4.5:1 and dots and outlines 3:1 on every surface`, () => {
    const low = Object.keys(colors).filter((name) => isText(name) || isMark(name)).flatMap((name) => SURFACES.flatMap((surface) => {
      const ratio = contrast(hex(name), hex(surface))
      return ratio < (isText(name) ? 4.5 : 3) ? [`${name} on ${surface}: ${ratio.toFixed(2)}`] : []
    }))
    assert.deepEqual(low, [])
  })

  test(`${theme}: the words on the accent and on a selected item have 4.5:1`, () => {
    for (const [words, surface] of [['on-accent', 'accent'], ['text', 'selected']]) {
      const ratio = contrast(hex(words), hex(surface))
      assert.ok(ratio >= 4.5, `${words} on ${surface}: ${ratio.toFixed(2)}`)
    }
  })

  test(`${theme}: the ring of the focus has 3:1 on every surface`, () => {
    const share = Number(colors.ring.$value.match(/^color-mix\(in srgb, var\(--os-accent\) (\d+)%, transparent\)$/)[1]) / 100
    const part = (name, at) => parseInt(hex(name).slice(at, at + 2), 16)
    for (const surface of SURFACES) {
      const ring = `#${[1, 3, 5].map((at) => Math.round(part('accent', at) * share + part(surface, at) * (1 - share)).toString(16).padStart(2, '0')).join('')}`
      const ratio = contrast(ring, hex(surface))
      assert.ok(ratio >= 3, `ring on ${surface}: ${ratio.toFixed(2)}`)
    }
  })
}

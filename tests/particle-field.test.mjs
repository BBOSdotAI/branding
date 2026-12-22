import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PARTICLE_MODES, particlePosition } from '../kit/particle-field.js'
import { LOGO_FILES, logoMark } from '../scripts/generate-logo.mjs'

const SIZES = [[1440, 900], [1080, 1350], [390, 120], [96, 96], [1440, 200]]

test('has the five brand modes', () => {
  assert.deepEqual(PARTICLE_MODES, ['wave', 'attract', 'disperse', 'orbit', 'sphere'])
})

for (const mode of PARTICLE_MODES) {
  test(`${mode}: every dot stays inside the canvas at any size and time`, () => {
    for (const [width, height] of SIZES) {
      for (const count of [1, 7, 650]) {
        for (const time of [0, 3.7, 1000]) {
          for (let i = 0; i < count; i++) {
            const { x, y, radius, alpha } = particlePosition(mode, i, count, time, width, height)
            const at = `${mode} ${width}x${height} n=${count} t=${time} i=${i}`
            assert.ok(x - radius >= 0 && x + radius <= width, `${at}: x=${x}`)
            assert.ok(y - radius >= 0 && y + radius <= height, `${at}: y=${y}`)
            assert.ok(radius > 0 && alpha >= 0 && alpha <= 1, `${at}: radius=${radius} alpha=${alpha}`)
          }
        }
      }
    }
  })
}

test('an unknown mode names the valid ones', () => {
  assert.throws(() => particlePosition('spiral', 0, 1, 0, 10, 10), /spiral.*wave, attract/)
})

test('the logo files match the generator', () => {
  for (const [name, color] of Object.entries(LOGO_FILES)) {
    const svg = readFileSync(new URL(`../kit/${name}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
    assert.equal(svg, logoMark(color), `${name}: run node scripts/generate-logo.mjs`)
  }
})

// The logo, the patterns and the section title. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { PATTERNS } from './consumer-brand-page.mjs'
import { bareDifferences, openPage, readStyles } from './consumer-browser.mjs'

const inCase = (page, name) => page.locator(`[data-case="${name}"]`)

const LOGOS = ['large', 'small', 'huge', 'mark', 'light', 'bar']

/** How many pixels of two screenshots have colours far apart. */
const farApart = (page, images) => page.evaluate(async (urls) => {
  const [a, b] = await Promise.all(urls.map(async (url) => {
    const image = await createImageBitmap(await (await fetch(url)).blob())
    const context = new OffscreenCanvas(image.width, image.height).getContext('2d', { willReadFrequently: true })
    context.drawImage(image, 0, 0)
    return context.getImageData(0, 0, image.width, image.height)
  }))
  if (a.width !== b.width || a.height !== b.height) return Infinity
  let far = 0
  for (let index = 0; index < a.data.length; index += 4) if ([0, 1, 2].some((channel) => Math.abs(a.data[index + channel] - b.data[index + channel]) > 64)) far++
  return far
}, images.map((image) => `data:image/png;base64,${image.toString('base64')}`))

for (const forced of [false, true]) {
  test(`brand: the logo and the patterns are drawn${forced ? ', also with forced colours' : ''}`, async (t) => {
    const page = await openPage(t, '/brand', forced ? { forcedColors: 'active', colorScheme: 'light', reducedMotion: 'reduce' } : {})
    for (const name of [...LOGOS, 'title', ...PATTERNS]) {
      const drawn = await inCase(page, name).screenshot()
      await inCase(page, name).locator('svg').first().evaluate((svg) => { svg.style.visibility = 'hidden' })
      // One missing dot of the large mark is over 100 pixels; the small mark has few.
      assert.ok(await farApart(page, [drawn, await inCase(page, name).screenshot()]) > (PATTERNS.includes(name) ? 1000 : 20), name)
    }
    const link = inCase(page, 'bar').locator('a')
    assert.equal((await readStyles(link.locator('svg'))).fill, (await readStyles(link)).color)
  })
}

test('brand: the logo in the top bar is one link named 88OS', async (t) => {
  const page = await openPage(t, '/brand')
  assert.equal(await inCase(page, 'bar').getByRole('link', { name: '88OS', exact: true }).count(), 1)
  assert.equal(await page.getByRole('img').count(), 0)
})

test('brand: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/brand', 'main > div :not(path, [data-case="light"])'), [])
})

test('brand: a theme on a part of the page reaches the logo and the section title', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (name, selector, expected) => {
    const styles = await readStyles(page.locator(`.probe [data-case="${name}"]`).locator(selector).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((key) => [key, styles[key]])), expected, `${name} ${selector}`)
  }
  await pick('logo', ':scope', { 'font-family': probe('font-sans') })
  await pick('heading', ':scope', { color: probe('text'), 'column-gap': probe('space-8') })
  await pick('heading', 'h2', { 'font-family': probe('font-display'), 'font-size': probe('size-h2') })
  await pick('heading', 'p', { color: probe('muted'), 'font-size': probe('size-small') })
  await pick('heading', 'svg', { fill: probe('text') })
})

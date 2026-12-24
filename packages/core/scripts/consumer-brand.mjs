// The logo, the patterns and the section title next to the old kit. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { OLD_BRAND, PATTERNS } from './consumer-brand-page.mjs'
import { bareDifferences, box, compareElements, openOldKit, openPage, readStyles } from './consumer-browser.mjs'

const old = `<main><div class="os-stack">${OLD_BRAND}</div></main>`
const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
const narrow = { viewport: { width: 320, height: 700 } }
// Kept: the old kit paints a box through a mask, the new one draws the dots.
const PAINT = /^(background-color|mask[a-z-]*|-webkit-mask[a-z-]*):/
const PARTS = [
  ['large', ':scope'], ['small', ':scope'], ['huge', ':scope'], ['mark', ':scope'], ['mark', ':scope > span'], ['light', ':scope'], ['light', ':scope > span'],
  ['bar', ':scope'], ['title', ':scope'], ['title', ':scope > div:first-child'], ['title', 'p'], ['title', 'h2'],
  ['title', ':scope > div:last-child', PAINT], ...PATTERNS.map((name) => [name, ':scope', PAINT]),
]

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
  'narrow screen': narrow,
})) {
  test(`${device}: the logo, the patterns and the section title have the computed styles and the boxes of the old kit`, async (t) => {
    const [page, before] = await Promise.all([openPage(t, '/brand', options), openOldKit(t, old, options)])
    const all = []
    for (const [name, part, kept] of PARTS) all.push(...await compareElements(`${name} ${part}`, inCase(page, name).locator(part), inCase(before, name).locator(part), kept))
    assert.deepEqual(all, [])
    assert.deepEqual(await box(inCase(page, 'bar').locator('a')), await box(inCase(before, 'bar').locator('a')))
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
}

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

// A mask and an SVG smooth their edges a little differently. One missing dot is over 100 pixels.
const SAME = 50
const differingFromOld = async (page, before, names) => {
  const all = []
  for (const name of names) {
    const far = await farApart(page, [await inCase(page, name).screenshot(), await inCase(before, name).screenshot()])
    if (far > SAME) all.push(`${name}: ${far}`)
  }
  return all
}
const LOGOS = ['large', 'small', 'huge', 'mark', 'light', 'bar']

test('brand: the drawings show the dots of the old kit', async (t) => {
  const [page, before] = await Promise.all([openPage(t, '/brand'), openOldKit(t, old)])
  assert.deepEqual(await differingFromOld(page, before, [...LOGOS, 'title', ...PATTERNS]), [])
})

test('brand: with forced colours the logo and the patterns are still drawn', async (t) => {
  const options = { forcedColors: 'active', colorScheme: 'light', reducedMotion: 'reduce' }
  const [page, before] = await Promise.all([openPage(t, '/brand', options), openOldKit(t, old, options)])
  // Kept: in a link the mark takes the colour of the link, as the word does. The old mark stayed in the text colour.
  assert.deepEqual(await differingFromOld(page, before, LOGOS.filter((name) => name !== 'bar')), [])
  const link = inCase(page, 'bar').locator('a')
  assert.equal((await readStyles(link.locator('svg'))).fill, (await readStyles(link)).color)
  // The old kit's patterns are a background, which forced colours take away: here only ours are looked at.
  for (const name of PATTERNS) {
    const drawn = await inCase(page, name).screenshot()
    await inCase(page, name).locator('svg').evaluate((svg) => { svg.style.visibility = 'hidden' })
    assert.ok(await farApart(page, [drawn, await inCase(page, name).screenshot()]) > 1000, name)
  }
})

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

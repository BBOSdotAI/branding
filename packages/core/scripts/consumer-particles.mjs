// The dot field next to kit/particle-field.js. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { app, compareElements, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import { MODES, OLD_PARTICLES } from './consumer-motion-page.mjs'

const still = { reducedMotion: 'reduce' }
const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
const pixels = (canvas) => canvas.evaluate((element) => element.toDataURL())
const openOld = async (t, options) => {
  const page = await openOldKit(t, OLD_PARTICLES, options)
  await page.waitForFunction(() => window.started)
  return page
}
/** The width in CSS pixels between the leftmost and the rightmost dot, and the mean colour of the drawn pixels. */
const dots = (canvas) => canvas.evaluate((element) => {
  // Read through a copy: reading the canvas itself makes Chrome warn.
  const copy = Object.assign(document.createElement('canvas'), { width: element.width, height: element.height }).getContext('2d', { willReadFrequently: true })
  copy.drawImage(element, 0, 0)
  const { data } = copy.getImageData(0, 0, element.width, element.height)
  const { width } = element
  const columns = []
  const sum = [0, 0, 0]
  for (let index = 0; index < data.length; index += 4) {
    if (data[index + 3] < 100) continue
    columns.push((index / 4) % width)
    for (const channel of [0, 1, 2]) sum[channel] += data[index + channel]
  }
  return { count: columns.length, span: columns.length ? (columns.reduce((most, x) => Math.max(most, x), 0) - columns.reduce((least, x) => Math.min(least, x), width)) / devicePixelRatio : 0, colour: sum.map((value) => Math.round(value / columns.length)) }
})

for (const [device, options] of Object.entries({ desktop: still, 'narrow screen': { viewport: { width: 320, height: 700 }, ...still } })) {
  test(`${device}: the still frame of each mode has the pixels and the box of the old kit`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/particles', options), openOld(t, options)])
    const all = []
    for (const mode of MODES) {
      all.push(...await compareElements(mode, inCase(page, mode), inCase(old, mode)))
      assert.ok((await dots(inCase(page, mode))).count > 100, mode)
      assert.ok(await pixels(inCase(page, mode)) === await pixels(inCase(old, mode)), `${mode}: other pixels`)
    }
    assert.deepEqual(all, [])
  })
}

test('particles: with reduced motion a new mode is drawn at once, as a still frame', async (t) => {
  const [page, old] = await Promise.all([openPage(t, '/particles', still), openOld(t, still)])
  await page.getByRole('button', { name: 'Change mode' }).click()
  await page.waitForTimeout(100)
  assert.ok(await pixels(inCase(page, 'live')) === await pixels(inCase(old, 'sphere')))
})

test('particles: the dots move, and a new mode moves over from the old one', async (t) => {
  const page = await openPage(t, '/particles')
  const live = inCase(page, 'live')
  await live.scrollIntoViewIfNeeded()
  const first = await pixels(live)
  await page.waitForTimeout(300)
  assert.ok(first !== await pixels(live))
  assert.ok((await dots(live)).span > 800)
  await page.getByRole('button', { name: 'Change mode' }).click()
  await live.scrollIntoViewIfNeeded()
  await page.waitForTimeout(150)
  assert.ok((await dots(live)).span > 500, 'the change is instant')
  await page.waitForTimeout(1600)
  assert.ok((await dots(live)).span < 210)
})

/** How many frames the page asks for in half a second. */
const frames = async (page) => {
  await page.waitForTimeout(200)
  const before = await page.evaluate(() => window.asked)
  await page.waitForTimeout(500)
  return await page.evaluate(() => window.asked) - before
}

test('particles: the loop rests off screen and in a hidden tab, and ends with the canvas', async (t) => {
  const page = await openPage(t, null)
  await page.addInitScript(() => {
    window.asked = 0
    const ask = window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame = (callback) => { window.asked++; return ask(callback) }
  })
  await page.goto(`${app.url}/particles-below`, { waitUntil: 'networkidle' })
  const running = async (expected, when) => {
    const count = await frames(page)
    assert.ok(expected ? count > 10 : count === 0, `${when}: ${count}`)
  }
  await running(false, 'below the screen')
  await page.locator('canvas').scrollIntoViewIfNeeded()
  await running(true, 'on screen')
  const hide = (hidden) => page.evaluate((hidden) => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden })
    document.dispatchEvent(new Event('visibilitychange'))
  }, hidden)
  await hide(true)
  await running(false, 'hidden tab')
  await hide(false)
  await running(true, 'shown again')
  await page.getByRole('button', { name: 'Remove' }).evaluate((button) => button.click())
  await running(false, 'removed')
})

test('particles: the bitmap follows the size of the canvas', async (t) => {
  const page = await openPage(t, '/particles', { ...still, deviceScaleFactor: 2 })
  const canvas = inCase(page, 'wave')
  const size = () => canvas.evaluate((element) => [element.clientWidth, element.width, element.height])
  assert.deepEqual(await size(), [1000, 2000, 400])
  await canvas.evaluate((element) => { element.style.width = '300px' })
  await page.waitForFunction(() => document.querySelector('[data-case="wave"]').width === 600)
  assert.deepEqual(await size(), [300, 600, 400])
  // Without a CSS size the bitmap sets the size of the element: it must not keep growing.
  await canvas.evaluate((element) => Object.assign(element.style, { width: 'auto', height: 'auto' }))
  await page.waitForTimeout(300)
  assert.deepEqual(await size(), [600, 1200, 800])
})

test('particles: as the icon of an empty state they keep their size and the colour of the text', async (t) => {
  const page = await openPage(t, '/particles', still)
  const canvas = inCase(page, 'empty').locator('canvas')
  const { width, height } = await canvas.boundingBox()
  assert.deepEqual([width, height, (await dots(canvas)).colour], [160, 160, [255, 255, 255]])
})

test('particles: with forced colours, light, the dots are drawn in the colour of the text', async (t) => {
  const page = await openPage(t, '/particles', { forcedColors: 'active', colorScheme: 'light', ...still })
  assert.deepEqual((await dots(inCase(page, 'wave'))).colour, [0, 0, 0])
})

test('particles: a theme on a part of the page colours the dots', async (t) => {
  const page = await openPage(t, '/probe', still)
  const canvas = page.locator('.probe [data-case="particles"]')
  assert.equal((await readStyles(canvas)).color, PROBE['--os-text'])
  await canvas.scrollIntoViewIfNeeded()
  const [red, green, blue] = PROBE['--os-text'].match(/\d+/g).map(Number)
  const { colour } = await dots(canvas)
  assert.ok([red, green, blue].every((value, index) => Math.abs(colour[index] - value) <= 3), `${colour}`)
})

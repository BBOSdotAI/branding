// The browser side of consumer.check.mjs: one app, one Chrome, and how to compare what they show.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { after, before } from 'node:test'
import { chromium } from 'playwright-core'
import { startConsumerApp } from './consumer-app.mjs'

const kit = new URL('../../../kit/', import.meta.url)
export let app
let browser
// One after the other: when the second fails, "after" still closes the first.
before(async () => {
  browser = await chromium.launch({ channel: 'chrome' })
  app = await startConsumerApp()
})
after(() => Promise.all([app?.stop(), browser?.close()]))

/** Every message in the console and every script error fails the test. */
export async function openPage(t, path, options) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 }, ...options })
  const problems = []
  await context.route('https://kit.test/**', async (route) => {
    const path = new URL(route.request().url()).pathname.slice(1)
    // A mask loads across origins only with this header.
    await route.fulfill({ body: await readFile(new URL(path, kit)), contentType: path.endsWith('.svg') ? 'image/svg+xml' : path.endsWith('.js') ? 'text/javascript' : 'text/css', headers: { 'access-control-allow-origin': '*' } })
  })
  const page = await context.newPage()
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type())) problems.push(message.text()) })
  t.after(async () => { await context.close(); assert.deepEqual(problems, []) })
  if (path) await page.goto(`${app.url}${path}`, { waitUntil: 'networkidle' })
  return page
}

export async function openOldKit(t, body, options) {
  const page = await openPage(t, null, options)
  await page.setContent(`<!doctype html><html lang="en"><link rel="stylesheet" href="https://kit.test/tokens.css"><link rel="stylesheet" href="https://kit.test/88os.css">${body}`)
  return page
}

/** All computed properties, after the running transitions. The spinner never ends, so it is left out. */
export const readStyles = (locator, pseudo) => locator.evaluate(async (element, pseudo) => {
  await new Promise((resolve) => requestAnimationFrame(resolve))
  await Promise.all(element.getAnimations().filter((animation) => animation instanceof CSSTransition).map((animation) => animation.finished))
  const computed = getComputedStyle(element, pseudo)
  return Object.fromEntries([...computed].map((name) => [name, computed.getPropertyValue(name)]))
}, pseudo)

/** "0.12s, 0.12s" is "0.12s": the old kit writes its transitions as a list. */
const once = (value) => { const parts = value.split(/, (?![^(]*\))/); return new Set(parts).size === 1 ? parts[0] : value }
export function differences(now, old) {
  const animated = [now, old].map((styles) => styles['animation-name'] !== 'none')
  if (animated[0] !== animated[1]) return [`animated: ${animated[0]}, was ${animated[1]}`]
  // The keyframes have another name, and a spinner turns while we read it.
  const ignored = (name) => name.startsWith('--') || name === 'animation-name' || (animated[0] ? name === 'transform' : name.startsWith('animation-'))
  return Object.keys(old).filter((name) => !ignored(name) && once(now[name]) !== once(old[name])).map((name) => `${name}: ${now[name]}, was ${old[name]}`)
}

/** In the page, not in the window: a hover may scroll, and two pages may differ in height. */
export const box = (locator) => locator.evaluate((element) => {
  const { x, y, width, height } = element.getBoundingClientRect()
  return [x + scrollX, y + scrollY, width, height].map(Math.round)
})

/** What differs between the elements of two locators, in computed styles and boxes. "kept" names what differs on purpose. */
export async function compareElements(label, now, before, kept) {
  const count = await before.count()
  assert.equal(await now.count(), count, label)
  const all = []
  for (let index = 0; index < count; index++) {
    const found = differences(await readStyles(now.nth(index)), await readStyles(before.nth(index))).filter((line) => !kept?.test(line))
    const boxes = await Promise.all([box(now.nth(index)), box(before.nth(index))])
    const moved = `box: ${boxes[0]}, was ${boxes[1]}`
    if (boxes[0].join() !== boxes[1].join() && !kept?.test(moved)) found.push(moved)
    if (found.length) all.push(`${label} ${index} -> ${found.join('; ')}`)
  }
  return all
}

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')

/** The WCAG 2.x A and AA violations of the page, as "rule: elements". */
export async function axeViolations(page) {
  await page.addScriptTag({ path: axe })
  const found = await page.evaluate(async () => (await window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations)
  return found.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(' ')).join(', ')}`)
}

/** What differs on a page when only styles.css is loaded. */
export async function bareDifferences(t, path, selector) {
  const [page, bare] = await Promise.all([openPage(t, path, { reducedMotion: 'reduce' }), openPage(t, null, { reducedMotion: 'reduce' })])
  const styles = await readFile(new URL('../dist/styles.css', import.meta.url), 'utf8')
  await bare.setContent(`<!doctype html><html lang="en"><style>body { margin: 0 } ${styles}</style><body><main>${await page.locator('main').innerHTML()}</main>`)
  const [now, before] = [bare, page].map((target) => target.locator(selector))
  assert.equal(await now.count(), await before.count())
  const all = []
  for (let index = 0; index < await before.count(); index++) {
    // base.css sets the text size adjust of the page.
    const found = differences(await readStyles(now.nth(index)), await readStyles(before.nth(index))).filter((line) => !line.includes('text-size-adjust'))
    if (found.length) all.push(`${index} -> ${found.join('; ')}`)
  }
  return all
}

/** The largest difference of a colour channel between two screenshots, -1 when the sizes differ. */
export const mostOff = (page, images) => page.evaluate(async (urls) => {
  const [a, b] = await Promise.all(urls.map(async (url) => {
    const image = await createImageBitmap(await (await fetch(url)).blob())
    const context = new OffscreenCanvas(image.width, image.height).getContext('2d', { willReadFrequently: true })
    context.drawImage(image, 0, 0)
    return context.getImageData(0, 0, image.width, image.height)
  }))
  if (a.width !== b.width || a.height !== b.height) return -1
  return a.data.reduce((most, value, index) => Math.max(most, Math.abs(value - b.data[index])), 0)
}, images.map((image) => `data:image/png;base64,${image.toString('base64')}`))

/** The colour of a screenshot at these points of its width, in the middle of its height. */
export const coloursAt = (page, image, points) => page.evaluate(async ([url, points]) => {
  const bitmap = await createImageBitmap(await (await fetch(url)).blob())
  const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d', { willReadFrequently: true })
  context.drawImage(bitmap, 0, 0)
  return points.map((point) => `rgb(${[...context.getImageData(Math.floor(point * bitmap.width), Math.floor(bitmap.height / 2), 1, 1).data.slice(0, 3)].join(', ')})`)
}, [`data:image/png;base64,${image.toString('base64')}`, points])

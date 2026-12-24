// The browser side of consumer.check.mjs: one app, one Chrome, and how to compare what they show.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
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
  await context.route('https://kit.test/**', async (route) => route.fulfill({ body: await readFile(new URL(new URL(route.request().url()).pathname.slice(1), kit)), contentType: 'text/css' }))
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
    if (boxes[0].join() !== boxes[1].join()) found.push(`box: ${boxes[0]}, was ${boxes[1]}`)
    if (found.length) all.push(`${label} ${index} -> ${found.join('; ')}`)
  }
  return all
}

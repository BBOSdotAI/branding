// The agent components next to the old kit. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { OLD_AGENTS } from './consumer-agents-page.mjs'
import { bareDifferences, compareElements, differences, openOldKit, openPage, readStyles } from './consumer-browser.mjs'

/** The largest difference of a colour channel between two screenshots, -1 when the sizes differ. */
const mostOff = (page, images) => page.evaluate(async (urls) => {
  const [a, b] = await Promise.all(urls.map(async (url) => {
    const image = await createImageBitmap(await (await fetch(url)).blob())
    const context = new OffscreenCanvas(image.width, image.height).getContext('2d')
    context.drawImage(image, 0, 0)
    return context.getImageData(0, 0, image.width, image.height)
  }))
  if (a.width !== b.width || a.height !== b.height) return -1
  return a.data.reduce((most, value, index) => Math.max(most, Math.abs(value - b.data[index])), 0)
}, images.map((image) => `data:image/png;base64,${image.toString('base64')}`))

// [here, in the old kit], inside the element of the case.
const PARTS = {
  agent: [[':scope', ':scope'], [':scope > div', ':scope > div'], ['h3', 'h3'], ['h3 a', 'h3 a'], [':scope > div > h3 + div', 'p'], [':scope > div > span', 'span']],
  failed: [[':scope', ':scope'], [':scope > div:first-child', ':scope > div:first-child'], [':scope > div:first-child > span', 'span'], ['h3', 'h3'],
    [':scope > h3 + div', 'h3 + p'], [':scope > h3 + div + div', 'h3 + p + p'], ['button', 'button'], [':scope > div:last-child', ':scope > div:last-child']],
  states: [[':scope > span', ':scope > span']],
  marks: [[':scope > span', ':scope > span']],
}

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: the agent cards, the failed run and the marks have the computed styles and the boxes of the old kit`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/agents', options), openOldKit(t, OLD_AGENTS, options)])
    const all = []
    for (const [name, parts] of Object.entries(PARTS)) {
      for (const [here, there] of parts) {
        all.push(...await compareElements(`${name} ${here}`, page.locator(`[data-case="${name}"]`).locator(here), old.locator(`[data-case="${name}"]`).locator(there)))
      }
    }
    assert.deepEqual(all, [])
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
}

test('agents: the cards look the same in the pixels, shapes included, and so do the dots', async (t) => {
  const options = { reducedMotion: 'reduce' }
  const [page, old] = await Promise.all([openPage(t, '/agents', options), openOldKit(t, OLD_AGENTS, options)])
  for (let index = 0; index < 5; index++) {
    const shots = await Promise.all([page, old].map((target) => target.locator('[data-case="agent"]').nth(index).screenshot()))
    const off = await mostOff(old, shots)
    assert.ok(off >= 0 && off <= 8, `agent card ${index} differs by ${off}`) // anti-aliasing only
  }
  const dots = await Promise.all([page, old].map((target) => Promise.all([0, 1, 2, 3, 4, 5, 6].map((index) => readStyles(target.locator('[data-case="states"] > span').nth(index), '::before')))))
  assert.deepEqual(dots[0].flatMap((dot, index) => differences(dot, dots[1][index])), [])
})

test('agents: only the dot of a running agent pulses', async (t) => {
  const page = await openPage(t, '/agents')
  const names = await page.locator('[data-case="states"] > span').evaluateAll((spans) => spans.map((span) => getComputedStyle(span, '::before').animationName !== 'none'))
  assert.deepEqual(names, [false, true, false, false, false, false, false])
})

test('agents: a card with a link is one tab stop with the ring around it, and a press anywhere follows the link', async (t) => {
  const page = await openPage(t, '/agents')
  const [first, second] = [0, 1].map((index) => page.locator('[data-case="agent"]').nth(index))
  await page.keyboard.press('Shift')
  await first.locator('a').focus()
  assert.equal((await readStyles(first))['outline-style'], 'solid')
  await page.keyboard.press('Tab')
  assert.equal(await second.locator('a').evaluate((element) => element === document.activeElement), true)
  await page.evaluate(() => { window.stayed = true })
  await first.click({ position: { x: 10, y: 10 } })
  await page.waitForURL('**/forms')
  assert.equal(await page.evaluate(() => window.stayed), true)
})

test('agents: with styles.css alone, without base.css, they look the same', async (t) => {
  // The wrappers and the text of the page itself are not components.
  assert.deepEqual(await bareDifferences(t, '/agents', 'main :not(path, polygon, [data-case="states"], [data-case="marks"])'), [])
})

test('agents: a theme on a part of the page reaches the agent card and the marks', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (selector, expected, pseudo) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first(), pseudo)
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick('[data-case="agent"]', { 'background-color': probe('surface'), color: probe('text'), 'column-gap': probe('space-4') })
  await pick('[data-case="agent"] > div', { 'row-gap': probe('space-1') })
  await pick('[data-case="agent"] > div > span', { color: probe('text'), 'font-size': probe('size-small') })
  await pick('[data-case="agent"] > div > span', { 'background-color': probe('status-review') }, '::before')
  await pick('[data-case="tag"]', { 'background-color': probe('surface-raised'), 'font-size': probe('size-small') })
  await pick('[data-case="late"]', { 'background-color': probe('text'), color: probe('bg') })
})

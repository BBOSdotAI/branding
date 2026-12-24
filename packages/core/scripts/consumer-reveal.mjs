// Reveal: what is held back, what shows, and when. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { app, bareDifferences, compareElements, openOldKit, openPage } from './consumer-browser.mjs'
import { OLD_REVEAL } from './consumer-motion-page.mjs'

const still = { reducedMotion: 'reduce' }
const items = (page, name) => page.locator(`[data-case="${name}"] > div`)
const read = (page, name) => items(page, name).evaluateAll((elements) => elements.map((element) => {
  const { opacity, animationName, animationDelay } = getComputedStyle(element)
  return [Number(opacity), animationName === 'none', animationDelay]
}))
const shown = (page, name) => page.waitForFunction((name) => [...document.querySelectorAll(`[data-case="${name}"] > div`)].every((element) => getComputedStyle(element).opacity === '1'), name)
const held = (page, name) => page.waitForFunction((name) => [...document.querySelectorAll(`[data-case="${name}"] > div`)].every((element) => getComputedStyle(element).opacity === '0'), name)

test('reveal: what is in view rises at once, one after another, and is never held back', async (t) => {
  const page = await openPage(t, null)
  // The class of an item changes when it is held back.
  await page.addInitScript(() => {
    window.changed = 0
    new MutationObserver((records) => { for (const { target } of records) if (target.parentElement?.dataset.case === 'top') window.changed++ })
      .observe(document, { subtree: true, attributeFilter: ['class'] })
  })
  await page.goto(`${app.url}/reveal`, { waitUntil: 'networkidle' })
  assert.deepEqual((await read(page, 'top')).map(([, none, delay]) => [none, delay]), [[false, '0s'], [false, '0.08s'], [false, '0.16s']])
  await shown(page, 'top')
  await held(page, 'below')
  assert.equal(await page.evaluate(() => window.changed), 0)
})

test('reveal: what is below the screen waits, and rises when scrolled into view', async (t) => {
  const page = await openPage(t, '/reveal')
  await held(page, 'below')
  await items(page, 'below').first().scrollIntoViewIfNeeded()
  await page.waitForFunction(() => getComputedStyle(document.querySelector('[data-case="below"] > div')).animationName !== 'none')
  await shown(page, 'below')
})

test('reveal: the keyboard reaches what waits, and it shows', async (t) => {
  const page = await openPage(t, '/reveal')
  await held(page, 'below')
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Read more')
  await shown(page, 'below')
})

test('reveal: with reduced motion and in print everything is simply there', async (t) => {
  const page = await openPage(t, '/reveal', still)
  await page.waitForTimeout(300)
  for (const name of ['top', 'below']) assert.ok((await read(page, name)).every(([opacity, none]) => opacity === 1 && none), name)
  const printed = await openPage(t, '/reveal')
  await held(printed, 'below')
  await printed.emulateMedia({ media: 'print' })
  assert.ok((await read(printed, 'below')).every(([opacity, none]) => opacity === 1 && none))
})

test('reveal: without script the content still appears', async (t) => {
  const page = await openPage(t, null, { javaScriptEnabled: false })
  await page.goto(`${app.url}/reveal`)
  await page.waitForTimeout(1500)
  for (const name of ['top', 'below']) assert.ok((await read(page, name)).every(([opacity]) => opacity === 1), name)
})

for (const [device, options] of Object.entries({ desktop: still, 'narrow screen': { viewport: { width: 320, height: 700 }, ...still } })) {
  test(`${device}: the cards inside Reveal have the computed styles and the boxes of the old kit`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/reveal', options), openOldKit(t, OLD_REVEAL, options)])
    assert.deepEqual(await compareElements('cards', page.locator('[data-case="top"] article'), old.locator('[data-case="top"] article')), [])
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
}

test('reveal: with styles.css alone, without base.css, the cards look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/reveal', 'main article, main article *'), [])
})

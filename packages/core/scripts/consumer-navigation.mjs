// The top bar and the dock. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CARD_SHADOW, PROBE } from './consumer-app.mjs'
import { bareDifferences, openPage, readStyles } from './consumer-browser.mjs'

const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
const heights = (locator) => locator.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height))
const touch = { hasTouch: true, isMobile: true, reducedMotion: 'reduce' }

test('navigation: a narrow screen shows the current page only, a long name cut with an ellipsis, and no sideways scroll', async (t) => {
  const page = await openPage(t, '/navigation', { viewport: { width: 320, height: 700 } })
  const crumbs = inCase(page, 'linked').locator('li')
  assert.deepEqual(await crumbs.evaluateAll((items) => items.map((item) => getComputedStyle(item).display)), ['none', 'none', 'flex'])
  assert.ok(await crumbs.last().locator('a').evaluate((link) => link.scrollWidth > link.clientWidth && getComputedStyle(link).textOverflow === 'ellipsis'))
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
})

test('navigation: a theme cannot make the links of a top bar smaller than 44px on a touch screen', async (t) => {
  const page = await openPage(t, '/themed', touch)
  const found = await heights(page.locator('header a'))
  assert.equal(found.length, 2)
  for (const height of found) assert.ok(height >= 44, `${height}`)
})

test('navigation: the links of the router, given by a Server Component, change the page without a reload', async (t) => {
  for (const [name, link, path] of [['linked', 'Task OS', '/cards'], ['dock', 'Tasks', '/forms']]) {
    const page = await openPage(t, '/navigation')
    await page.evaluate(() => { window.stayed = true })
    await inCase(page, name).getByRole('link', { name: link }).click()
    await page.waitForURL(`**${path}`)
    assert.equal(await page.evaluate(() => window.stayed), true, name)
  }
})

test('navigation: the keyboard shows where it is, and the slash between crumbs has no words', async (t) => {
  const page = await openPage(t, '/navigation')
  // The brand of the first bar has no place to go, so the first stop is its first crumb.
  for (const name of ['Projects', 'Task OS', 'Create task', '88OS']) {
    await page.keyboard.press('Tab')
    assert.deepEqual(await page.locator(':focus').evaluate((element) => [element.textContent, getComputedStyle(element).outlineStyle]), [name, 'solid'])
  }
  assert.equal(await inCase(page, 'bar').locator('li').nth(1).evaluate((item) => getComputedStyle(item, '::before').content), '"/" / ""')
})

test('navigation: with forced colours the current place of the dock is underlined', async (t) => {
  const page = await openPage(t, '/navigation', { forcedColors: 'active', reducedMotion: 'reduce' })
  assert.deepEqual(await inCase(page, 'dock').locator('a').evaluateAll((links) => links.map((link) => getComputedStyle(link).textDecorationLine)), ['underline', 'none', 'none'])
})

test('navigation: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/navigation', 'main :not(path, button, [href="#account"])'), []) // those two are tested with the buttons
})

test('navigation: a theme on a part of the page reaches the top bar and the dock', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick('header', { 'border-bottom-color': probe('border'), 'border-bottom-width': probe('stroke'), 'padding-left': probe('space-4'), color: probe('text') })
  await pick('header ol', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('[aria-label="Apps"]', { 'background-color': probe('surface'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'box-shadow': CARD_SHADOW })
  await pick('[aria-label="Apps"] a[aria-current]', { 'background-color': probe('surface-raised'), 'font-size': probe('size-small') })
})

// The top bar and the dock next to the old kit. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { bareDifferences, compareElements, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import { OLD_NAVIGATION } from './consumer-navigation-page.mjs'

// Kept: no mark, so the brand needs no gap; the box around the right side takes the auto margin, not the button in it.
const BAR = [[':scope', ':scope'], [':scope > :first-child', ':scope > .os-logo', /^(column|row)-gap:/], ['nav', 'nav'], ['ol', 'ol'], ['li', 'li'], ['li a', 'li a'], [':scope > div > *', ':scope > :last-child', /^margin-(left|inline-start):/]]
// [here, in the old kit, what differs on purpose], inside the element of the case.
const PARTS = { bar: BAR, linked: BAR, dock: [[':scope', ':scope'], ['a', 'a']] }
const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
const heights = (locator) => locator.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height))
const touch = { hasTouch: true, isMobile: true, reducedMotion: 'reduce' }

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': touch,
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: the top bar and the dock have the computed styles and the boxes of the old kit`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/navigation', options), openOldKit(t, OLD_NAVIGATION, options)])
    const all = []
    for (const [name, parts] of Object.entries(PARTS)) {
      for (const [here, there, kept] of parts) all.push(...await compareElements(`${name} ${here}`, inCase(page, name).locator(here), inCase(old, name).locator(there), kept))
    }
    assert.deepEqual(all, [])
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    if (options.hasTouch) {
      for (const height of await heights(page.locator('header a, nav a'))) assert.ok(height >= 44, `${height}`)
    }
  })
}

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
  await pick('[aria-label="Apps"]', { 'background-color': probe('surface'), 'border-top-color': probe('border') })
  await pick('[aria-label="Apps"] a[aria-current]', { 'background-color': probe('surface-raised'), 'font-size': probe('size-small') })
})

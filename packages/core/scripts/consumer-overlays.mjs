// The tabs and the toast. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { CARD_SHADOW, PROBE } from './consumer-app.mjs'
import { axeViolations, bareDifferences, differences, openPage, readStyles } from './consumer-browser.mjs'
import { TITLE } from './consumer-overlays-page.mjs'

const touch = { hasTouch: true, isMobile: true, reducedMotion: 'reduce' }
const tabs = (page) => page.getByRole('tab')
const item = (page) => page.getByRole('dialog', { name: TITLE })
const save = async (page) => {
  await page.getByRole('button', { name: 'Save' }).first().click()
  await item(page).waitFor()
}
const focused = (page) => page.locator(':focus').evaluate((element) => [element.getAttribute('role') ?? element.tagName, element.textContent])

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': touch,
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: the toast is on the screen`, async (t) => {
    const page = await openPage(t, '/overlays', options)
    await save(page)
    await page.waitForTimeout(600) // longer than the motion that brings it in
    const { x, y, width, height } = await item(page).boundingBox()
    const screen = page.viewportSize()
    assert.ok(x >= 0 && y >= 0 && x + width <= screen.width && y + height <= screen.height, JSON.stringify({ x, y, width, height }))
  })
}

test('tabs: the arrow keys, Home and End switch, the ring stays inside, and a narrow row follows the focus', async (t) => {
  const page = await openPage(t, '/overlays', { viewport: { width: 320, height: 700 } })
  await page.keyboard.press('Tab')
  for (const [key, name] of [['ArrowRight', 'List'], ['End', 'Customer onboarding pipeline'], ['Home', 'Board'], ['ArrowLeft', 'Customer onboarding pipeline']]) {
    await page.keyboard.press(key)
    assert.deepEqual(await focused(page), ['tab', name])
    // The old panel stays for a frame, for a closing transition.
    await page.waitForFunction(() => document.querySelectorAll('[role=tabpanel]').length === 1)
    assert.equal(await page.getByRole('tabpanel').textContent(), `Panel of ${name}`)
  }
  const ring = await page.locator(':focus').evaluate((tab) => {
    const [own, row] = [tab, tab.parentElement].map((element) => element.getBoundingClientRect())
    return [getComputedStyle(tab).outlineStyle, getComputedStyle(tab).outlineOffset, own.left >= row.left - 1 && own.right <= row.right + 1]
  })
  assert.deepEqual(ring, ['solid', '-2px', true])
})

test('tabs: with forced colours only the open tab has a line', async (t) => {
  const page = await openPage(t, '/overlays', { forcedColors: 'active', reducedMotion: 'reduce' })
  const [first, ...rest] = await tabs(page).evaluateAll((all) => all.map((tab) => getComputedStyle(tab).borderBottomColor))
  const background = await page.evaluate(() => {
    const element = document.body.appendChild(document.createElement('i'))
    element.style.color = 'Canvas'
    const { color } = getComputedStyle(element)
    element.remove()
    return color
  })
  assert.deepEqual(rest, rest.map(() => background))
  assert.notEqual(first, background)
})

test('toast: F6 goes to it, it stays while it has the focus, and Dismiss gives the focus back', async (t) => {
  const page = await openPage(t, '/overlays')
  await save(page)
  await page.mouse.move(0, 0)
  await page.keyboard.press('F6')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  assert.deepEqual(await focused(page), ['BUTTON', 'Dismiss'])
  await page.waitForTimeout(6000)
  assert.equal(await item(page).count(), 1)
  await page.keyboard.press('Enter')
  await item(page).waitFor({ state: 'detached' })
  assert.deepEqual(await focused(page), ['BUTTON', 'Save'])
})

test('toast: with a dialog open it is announced, on top, and Dismiss works with a press', async (t) => {
  const page = await openPage(t, '/overlays', { reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Reject' }).click()
  const dialog = page.getByRole('dialog', { name: 'Reject task' })
  await dialog.getByRole('button', { name: 'Save' }).click()
  await item(page).waitFor()
  // A role is not found under aria-hidden or inert.
  await page.getByRole('region', { name: 'Notifications' }).getByRole('dialog', { name: TITLE }).waitFor()
  assert.equal(await page.locator('[aria-live="polite"]').evaluate((region) => !!region.closest('[aria-hidden="true"], [inert]')), false)
  assert.deepEqual(await axeViolations(page), [])
  await item(page).getByRole('button', { name: 'Dismiss' }).click({ timeout: 3000 })
  await item(page).waitFor({ state: 'detached' })
  assert.equal(await dialog.isVisible(), true)
})

test('toast: with a dialog open, F6 reaches it and the focus goes back into the dialog', async (t) => {
  const page = await openPage(t, '/overlays', { reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Reject' }).click()
  await page.getByRole('dialog', { name: 'Reject task' }).getByRole('button', { name: 'Save' }).focus()
  await page.keyboard.press('Enter')
  await item(page).waitFor()
  for (const key of ['F6', 'Tab', 'Tab', 'Enter']) await page.keyboard.press(key)
  await item(page).waitFor({ state: 'detached' })
  assert.deepEqual(await focused(page), ['BUTTON', 'Save'])
})

test('axe: no WCAG A or AA violation with a toast shown', async (t) => {
  const page = await openPage(t, '/overlays', { reducedMotion: 'reduce' })
  await save(page)
  assert.deepEqual(await axeViolations(page), [])
})

test('overlays: a theme cannot make a tab smaller than 44px on a touch screen or bring motion back', async (t) => {
  const page = await openPage(t, '/themed', touch)
  await page.getByRole('button', { name: 'Cancel' }).click()
  const styles = await readStyles(tabs(page).first())
  assert.deepEqual([styles['min-height'], styles['transition-duration']], ['44px', '0s'])
})

test('overlays: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/overlays', 'main [data-case="tabs"], main [data-case="tabs"] *'), [])
  const [page, bare] = await Promise.all([openPage(t, '/overlays', { reducedMotion: 'reduce' }), openPage(t, null, { reducedMotion: 'reduce' })])
  await save(page)
  await item(page).hover()
  await page.mouse.move(980, 690) // off the button, still on the toasts
  const styles = await readFile(new URL('../dist/styles.css', import.meta.url), 'utf8')
  await bare.setContent(`<!doctype html><html lang="en"><style>body { margin: 0 } ${styles}</style><body>${await page.getByRole('region').evaluate((region) => region.outerHTML)}`)
  const all = []
  const parts = '[role="region"], [role="region"] *'
  assert.equal(await bare.locator(parts).count(), await page.locator(parts).count())
  for (let index = 0; index < await page.locator(parts).count(); index++) {
    const [now, before] = await Promise.all([bare, page].map((target) => readStyles(target.locator(parts).nth(index))))
    const found = differences(now, before).filter((line) => !line.includes('text-size-adjust'))
    if (found.length) all.push(`${index} -> ${found.join('; ')}`)
  }
  assert.deepEqual(all, [])
})

test('overlays: a theme on a part of the page reaches the tabs, and the toast added to it', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  await page.keyboard.press('Escape') // the dialog of the page
  await page.getByRole('button', { name: 'Notify' }).click()
  await page.locator('.probe [role="region"] [role="dialog"]').waitFor()
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick('[role="tablist"]', { 'background-color': probe('surface-raised'), 'border-top-left-radius': probe('radius-full') })
  await pick('[role="tab"][aria-selected="true"]', { color: probe('text'), 'font-size': probe('size-ui'), 'padding-left': probe('space-4') })
  await pick('[role="tablist"] > :first-child', { 'background-color': probe('selected'), 'box-shadow': CARD_SHADOW })
  await pick('[role="tab"][aria-selected="false"]', { color: probe('muted') })
  await pick('[role="region"] [role="dialog"]', { 'background-color': probe('surface'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'padding-left': probe('space-4'), color: probe('text') })
})

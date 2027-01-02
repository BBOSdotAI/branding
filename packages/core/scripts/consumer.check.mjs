// Run with "pnpm check:consumer". Needs Chrome on this computer.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { app, openPage, readStyles } from './consumer-browser.mjs'
import './consumer-agents.mjs'
import './consumer-approvals.mjs'
import './consumer-axe.mjs'
import './consumer-benchmarks.mjs'
import './consumer-brand.mjs'
import './consumer-cards.mjs'
import './consumer-chart.mjs'
import './consumer-controls.mjs'
import './consumer-data.mjs'
import './consumer-forms.mjs'
import './consumer-layout.mjs'
import './consumer-moves.mjs'
import './consumer-navigation.mjs'
import './consumer-overlays.mjs'
import './consumer-press.mjs'
import './consumer-palette-keys.mjs'
import './consumer-palette.mjs'
import './consumer-particles.mjs'
import './consumer-shapes.mjs'
import './consumer-popups.mjs'
import './consumer-primitives.mjs'
import './consumer-reveal.mjs'
import './consumer-runs-theme.mjs'
import './consumer-runs.mjs'
import './consumer-theme.mjs'
import './consumer-themes.mjs'
import './consumer-workflow.mjs'

test('the project wins with a class in "utilities", and its reset in "base" loses', async (t) => {
  const page = await openPage(t, '/')
  const styles = await readStyles(page.locator('[data-case="wide"]'))
  assert.deepEqual([styles['padding-left'], styles['background-color'], styles['border-top-left-radius']], ['40px', 'color(srgb 0.156863 0.156863 0.172549)', '999px'])
})

test('built with Turbopack, and the button is in the HTML from the server', async () => {
  assert.match(app.buildLog, /Turbopack/)
  assert.match(await (await fetch(app.url)).text(), /<button[^>]*data-case="primary "/)
})

test('dialog with the keyboard: opens, keeps the focus inside, closes, gives the focus back', async (t) => {
  const page = await openPage(t, '/')
  const trigger = page.getByRole('button', { name: 'Reject' })
  const dialog = page.getByRole('dialog', { name: 'Reject task' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  await dialog.waitFor()
  for (let press = 0; press < 5; press++) {
    await page.waitForFunction(() => document.querySelector('[role="dialog"]').contains(document.activeElement))
    await page.keyboard.press('Tab')
  }
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'detached' })
  assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
})

test('dialog: covers a sticky bar, and a press outside does not close it', async (t) => {
  const page = await openPage(t, '/')
  await page.getByRole('button', { name: 'Reject' }).click()
  await page.getByRole('dialog').waitFor()
  assert.equal(await page.evaluate(() => document.elementFromPoint(5, 5).closest('header')), null)
  await page.mouse.click(5, 5)
  await page.waitForTimeout(500) // longer than the closing motion
  assert.equal(await page.getByRole('dialog').isVisible(), true)
  await page.getByRole('button', { name: 'Cancel' }).click()
  await page.getByRole('dialog').waitFor({ state: 'detached' })
})

test('dialog: opens over 372 ms, and not at all with reduced motion', async (t) => {
  for (const [reducedMotion, expected] of [['no-preference', ['::after opacity 170', 'clip-path 372', 'opacity 372', 'translate 372']], ['reduce', []]]) {
    const page = await openPage(t, '/', { reducedMotion })
    await page.evaluate(() => {
      window.motion = []
      document.addEventListener('transitionrun', (event) => { if (event.target.matches('[role="dialog"]')) window.motion.push(`${event.pseudoElement} ${event.propertyName} ${parseFloat(getComputedStyle(event.target, event.pseudoElement || null).transitionDuration) * 1000}`.trim()) })
    })
    await page.getByRole('button', { name: 'Reject' }).click()
    await page.getByRole('dialog').waitFor()
    await page.waitForTimeout(100)
    assert.deepEqual(await page.evaluate(() => window.motion.sort()), expected)
  }
})

test('dialog: starts with the place and the size of its button', async (t) => {
  const page = await openPage(t, '/')
  await page.addStyleTag({ content: ':root { --os-duration-morph: 60s }' })
  const button = page.getByRole('button', { name: 'Reject' })
  const from = await button.boundingBox()
  await button.click()
  await page.getByRole('dialog').waitFor()
  const { middle, cut } = await page.getByRole('dialog').evaluate((dialog) => {
    const { x, y, width, height } = dialog.getBoundingClientRect()
    return { middle: [x + width / 2, y + height / 2], cut: dialog.style.getPropertyValue('--grow-clip') }
  })
  assert.ok(Math.hypot(middle[0] - from.x - from.width / 2, middle[1] - from.y - from.height / 2) < 20, `${middle} is not at the button`)
  assert.ok(cut.startsWith(`inset(calc(50% - ${from.height / 2}px)`), cut)
})

test('dialog: fits a 360px screen', async (t) => {
  const page = await openPage(t, '/', { viewport: { width: 360, height: 700 }, reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Reject' }).click()
  const { x, width } = await page.getByRole('dialog').boundingBox()
  assert.deepEqual([x, width], [0, 360])
})

test('a theme cannot make a touch target smaller than 44px or bring motion back', async (t) => {
  const page = await openPage(t, '/themed', { hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  const [popup, button] = await Promise.all([readStyles(page.getByRole('dialog')), readStyles(page.getByRole('dialog').getByRole('button', { name: 'Cancel' }))])
  assert.deepEqual([popup['transition-duration'], button['min-height']], ['0s', '44px'])
})

test('a theme is a CSS file: --os-* on :root changes both components, and a long dialog stays on the screen', async (t) => {
  const page = await openPage(t, '/themed')
  const dialog = page.getByRole('dialog')
  const [popup, primary] = await Promise.all([readStyles(dialog), readStyles(dialog.getByRole('button', { name: 'Send back' }))])
  assert.deepEqual([popup.color, popup['border-top-left-radius']], ['rgb(1, 2, 3)', '2px'])
  assert.deepEqual([primary['background-color'], primary['border-top-left-radius']], ['rgb(1, 2, 3)', '2px'])
  const box = await dialog.boundingBox()
  assert.ok(box.y >= 0 && box.y + box.height <= 700, JSON.stringify(box))
})

test('the hidden attribute hides a component, as a prop and set on the element', async (t) => {
  const page = await openPage(t, '/hidden')
  // The attribute off and on again, as code with a ref does it.
  const shown = await page.locator('main > *').evaluateAll((elements) => elements.map((element) => [true, false, true].map((hidden) => {
    element.hidden = hidden
    return `${element.tagName} ${getComputedStyle(element).display !== 'none'}`
  })))
  assert.deepEqual(shown, ['BUTTON', 'DIV', 'DIV', 'SPAN', 'DIV', 'LABEL', 'LABEL', 'FIELDSET', 'A', 'ARTICLE', 'DIV', 'DIV', 'SPAN', 'ARTICLE', 'ARTICLE', 'SPAN', 'SPAN', 'ARTICLE', 'ARTICLE', 'ARTICLE', 'UL', 'LI', 'ARTICLE', 'HEADER', 'NAV', 'DIV', 'DIV', 'UL', 'DIV', 'FIGURE', 'SPAN', 'DIV', 'DIV', 'HEADER', 'DIV', 'DIV', 'CANVAS', 'DIV', 'LABEL', 'SPAN', 'DIV', 'DIV', 'DIV', 'ARTICLE', 'DIV', 'FORM', 'DIV', 'SPAN', 'NAV', 'DIV', 'NAV', 'DIV', 'DIV', 'DIV'].map((tag) => [`${tag} false`, `${tag} true`, `${tag} false`]))
})

test('base.css: a dark page with the brand font, and the ring on a link of the project', async (t) => {
  const page = await openPage(t, '/')
  await page.locator('main').evaluate((main) => main.insertAdjacentHTML('beforeend', '<a href="#">Link</a>'))
  await page.keyboard.press('Shift')
  await page.getByRole('link').focus()
  const pick = async (selector, names) => { const styles = await readStyles(page.locator(selector)); return names.map((name) => styles[name]) }
  assert.deepEqual(await pick('a', ['outline-style', 'outline-width', 'outline-color', 'outline-offset']), ['solid', '2px', 'color(srgb 0.960784 0.960784 0.964706 / 0.75)', '2px'])
  assert.deepEqual(await pick('html', ['color-scheme', 'background-color', 'color']), ['dark', 'rgb(0, 0, 0)', 'rgb(245, 245, 246)'])
  assert.deepEqual(await pick('body', ['margin-top', 'font-size', 'font-variant-numeric']), ['0px', '16px', 'tabular-nums'])
})

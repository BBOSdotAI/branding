// The switch, the avatar, the tooltip, the popover and the menu in a real browser. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, bareDifferences, openPage, readStyles } from './consumer-browser.mjs'
import { HINT } from './consumer-controls-page.mjs'

const calm = { reducedMotion: 'reduce' }
const focused = (locator) => locator.evaluate((element) => element === document.activeElement)
const onScreen = async (page, locator) => {
  const { x, y, width, height } = await locator.boundingBox()
  const screen = page.viewportSize()
  return x >= 0 && y >= 0 && x + width <= screen.width && y + height <= screen.height
}

test('switch: Space and a press on its words change it, and the form sends it', async (t) => {
  const page = await openPage(t, '/controls', calm)
  const sent = () => page.locator('form').evaluate((form) => [...new FormData(form).keys()])
  assert.deepEqual(await sent(), ['notify'])
  await page.getByRole('switch', { name: 'Notify the owner on Telegram' }).focus()
  await page.keyboard.press('Space')
  await page.getByText('Pause new runs').click()
  await page.getByText('Keep a log').click({ force: true })
  assert.deepEqual(await sent(), ['pause'])
  assert.equal(await page.getByRole('switch', { name: 'Keep a log' }).isChecked(), true)
})

test('switch: the thumb and the track of on, off and locked are not the same', async (t) => {
  const page = await openPage(t, '/controls', calm)
  const looks = await Promise.all(['notify', 'pause', 'log'].map(async (name) => {
    const input = page.locator(`[name="${name}"]`)
    const [track, thumb] = await Promise.all([readStyles(input), readStyles(input, '::before')])
    return [track['background-color'], thumb.transform]
  }))
  assert.deepEqual(looks, [
    ['rgb(245, 245, 246)', 'matrix(1, 0, 0, 1, 16, 0)'],
    ['rgb(120, 120, 128)', 'none'],
    ['rgb(40, 40, 44)', 'matrix(1, 0, 0, 1, 16, 0)'],
  ])
})

test('switch: with forced colours the thumb shows, on, off and locked', async (t) => {
  const page = await openPage(t, '/controls', { ...calm, forcedColors: 'active' })
  for (const name of ['notify', 'pause', 'log']) {
    const input = page.locator(`[name="${name}"]`)
    const [track, thumb] = await Promise.all([readStyles(input), readStyles(input, '::before')])
    assert.notEqual(thumb['background-color'], track['background-color'], name)
  }
})

test('tooltip: opens on focus and on the mouse, Escape closes it, and it describes the button all the time', async (t) => {
  const page = await openPage(t, '/controls', calm)
  const button = page.getByRole('button', { name: 'Pause' })
  const tooltip = page.getByRole('tooltip')
  const description = () => button.evaluate((element) => element.getAttribute('aria-describedby').split(' ').map((id) => document.getElementById(id)?.textContent).join('|'))
  assert.equal(await description(), HINT)
  await page.getByRole('switch', { name: 'Pause new runs' }).focus()
  await page.keyboard.press('Tab')
  await tooltip.waitFor()
  assert.equal(await focused(button), true)
  assert.equal(await tooltip.textContent(), HINT)
  assert.equal(await description(), HINT)
  assert.deepEqual(await axeViolations(page), [])
  await page.keyboard.press('Escape')
  await tooltip.waitFor({ state: 'detached' })
  await button.hover()
  await tooltip.waitFor()
})

test('popover: the focus goes in and comes back, and Escape, its button and a press outside close it', async (t) => {
  const page = await openPage(t, '/controls', calm)
  const button = page.getByRole('button', { name: 'Filter' })
  const popover = page.getByRole('dialog', { name: 'Show runs' })
  const closes = {
    escape: () => page.keyboard.press('Escape'),
    button: () => popover.getByRole('button', { name: 'Done' }).click(),
    outside: () => page.locator('[data-case="outside"]').click({ force: true }),
  }
  for (const [name, close] of Object.entries(closes)) {
    await button.focus()
    await page.keyboard.press('Enter')
    await popover.waitFor()
    await page.waitForFunction(() => document.querySelector('[role="dialog"]').contains(document.activeElement))
    if (name === 'escape') assert.deepEqual(await axeViolations(page), [])
    await close()
    await popover.waitFor({ state: 'detached' })
    if (name !== 'outside') assert.equal(await focused(button), true, name)
  }
})

test('menu: arrow keys and letters move, Enter runs once, a locked row and Escape run nothing', async (t) => {
  const page = await openPage(t, '/controls', calm)
  const button = page.getByRole('button', { name: 'Actions' })
  const menu = page.getByRole('menu', { name: 'Actions' })
  const done = () => page.locator('[data-case="done"]').textContent()
  const open = async () => { await button.focus(); await page.keyboard.press('ArrowDown'); await menu.waitFor() }
  const row = (name) => page.waitForFunction((name) => document.activeElement.textContent === name, name)
  await open()
  await row('Run again')
  assert.deepEqual(await axeViolations(page), [])
  await page.keyboard.press('Escape')
  await menu.waitFor({ state: 'detached' })
  assert.deepEqual([await done(), await focused(button)], ['', true])
  await open()
  await row('Run again') // the focus comes a frame after the menu; a key before that is lost
  await page.keyboard.press('ArrowDown')
  await row('Pause')
  await page.keyboard.press('Enter')
  assert.deepEqual([await done(), await menu.isVisible()], ['', true])
  await page.keyboard.press('d')
  await row('Delete run')
  await page.keyboard.press('Enter')
  await menu.waitFor({ state: 'detached' })
  assert.deepEqual([await done(), await focused(button)], ['delete', true])
})

test('menu: a held Enter opens it and runs nothing, and a link goes to its page', async (t) => {
  const page = await openPage(t, '/controls', calm)
  await page.getByRole('button', { name: 'Actions' }).focus()
  for (let press = 0; press < 6; press++) {
    await page.keyboard.down('Enter')
    await page.waitForTimeout(100)
  }
  await page.keyboard.up('Enter')
  assert.equal(await page.getByRole('menu').isVisible(), true)
  assert.equal(await page.locator('[data-case="done"]').textContent(), '')
  await page.keyboard.press('o')
  await page.keyboard.press('Enter')
  await page.waitForURL(/\/forms$/)
})

test('controls: on a narrow touch screen what opens stays on the screen, and its rows are 44px', async (t) => {
  const page = await openPage(t, '/controls', { ...calm, hasTouch: true, isMobile: true, viewport: { width: 320, height: 700 } })
  await page.getByRole('button', { name: 'Filter' }).tap()
  const popover = page.getByRole('dialog')
  await popover.waitFor()
  assert.equal(await onScreen(page, popover), true)
  await popover.getByRole('button', { name: 'Done' }).tap()
  await popover.waitFor({ state: 'detached' })
  await page.getByRole('button', { name: 'Actions' }).tap()
  await page.getByRole('menu').waitFor()
  assert.equal(await onScreen(page, page.getByRole('menu')), true)
  const heights = await page.getByRole('menuitem').evaluateAll((rows) => rows.map((row) => row.getBoundingClientRect().height))
  assert.ok(heights.length === 4 && heights.every((height) => height >= 44), String(heights))
})

test('controls: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/controls', 'main :not(output, form, p, [hidden])'), [])
})

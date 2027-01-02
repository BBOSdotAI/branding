// The cards and states. consumer.check.mjs imports it, so that one app serves all.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CARD_SHADOW, PROBE } from './consumer-app.mjs'
import { bareDifferences, openPage, readStyles } from './consumer-browser.mjs'

test('cards: the link of the router passed to ButtonLink by a Server Component changes the page without a reload', async (t) => {
  const page = await openPage(t, '/cards')
  await page.evaluate(() => { window.stayed = true })
  await page.getByRole('link', { name: 'View details' }).click()
  await page.waitForURL('**/forms')
  assert.equal(await page.evaluate(() => window.stayed), true)
})

test('cards: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/cards', 'main :not(path, [data-case="tags"])'), []) // the wrapper is not a component
})

test('cards: a theme on a part of the page reaches every card and state in it', async (t) => {
  const page = await openPage(t, '/probe')
  const probe = (name) => PROBE[`--os-${name}`]
  const font = (value) => value.replace(/^"(.+)", serif$/, '"$1", serif')
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick('article', {
    'background-color': probe('surface'), color: probe('text'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'box-shadow': CARD_SHADOW, 'border-top-width': probe('stroke'),
    'border-top-left-radius': probe('radius'), 'padding-left': probe('space-4'), 'row-gap': probe('space-2'), 'font-family': font(probe('font-sans')), 'font-size': probe('size-body'),
  })
  await pick('article h3 + div', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('a', { 'min-height': probe('control'), 'background-color': 'color(srgb 0.0196078 0.392157 0.784314)', 'font-size': probe('size-ui') }) // surface-raised, through color-mix()
  await pick('[data-case="state"]', { 'background-color': probe('tile'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'padding-top': probe('space-12'), color: probe('text') })
  await pick('[data-case="state"] h3 + div', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('[data-case="state"] > div:first-child', { color: probe('muted') })
  await pick('[data-case="state"] > div:last-child', { 'margin-top': probe('space-2') })
  await pick('[role="status"] > div', { 'background-color': probe('surface-raised'), 'border-top-left-radius': probe('radius-sm') })
  await pick('[data-case="kpi"] > div:nth-child(1)', { color: probe('muted'), 'font-family': font(probe('font-mono')), 'font-size': probe('size-small') })
  await pick('[data-case="kpi"] > div:nth-child(2)', { 'font-size': probe('size-h2') })
  await pick('[data-case="task"]', { 'background-color': probe('surface'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'box-shadow': CARD_SHADOW })
  await pick('[data-case="task"] h3', { 'font-size': probe('size-ui') })
  await pick('[data-case="task"] > div:first-child > span:last-child', { color: probe('priority-p0'), 'background-color': probe('surface-raised'), 'font-size': probe('size-small') })
  await pick('[data-case="task"] > span', { color: probe('bg'), 'background-color': probe('text') })
})

test('cards: the focus ring of a task card goes around the card', async (t) => {
  const page = await openPage(t, '/cards')
  const card = page.locator('[data-case="task"]').first()
  await page.keyboard.press('Shift')
  await card.locator('a').focus()
  const ring = await readStyles(card)
  assert.deepEqual([ring['outline-style'], ring['outline-offset'], (await readStyles(card.locator('a')))['outline-style']], ['solid', '1px', 'none'])
})

test('cards: the ring of a task card shows also when the child is a button', async (t) => {
  const page = await openPage(t, '/passed')
  await page.keyboard.press('Shift')
  const button = page.getByRole('button', { name: 'Open panel' })
  await button.focus()
  assert.equal((await readStyles(page.locator('article').filter({ has: button })))['outline-style'], 'solid')
})

test('cards: a task card is one tab stop, and a press anywhere on it follows the link', async (t) => {
  const page = await openPage(t, '/cards')
  const [first, second] = [0, 1].map((index) => page.locator('[data-case="task"]').nth(index))
  await first.locator('a').focus()
  await page.keyboard.press('Tab')
  assert.equal(await second.locator('a').evaluate((element) => element === document.activeElement), true)
  await page.evaluate(() => { window.stayed = true })
  const { width, height } = await first.boundingBox()
  await first.click({ position: { x: width - 10, y: height - 10 } })
  await page.waitForURL('**/forms')
  assert.equal(await page.evaluate(() => window.stayed), true)
})

test('cards: ButtonLink and TaskCard take links made on the server and passed through a client component', async (t) => {
  const page = await openPage(t, '/passed')
  for (const name of ['Open task', 'Passed task', 'Passed agent']) assert.equal(await page.getByRole('link', { name }).getAttribute('href'), '/forms')
})

test('cards: a long address in an empty state does not make a narrow page scroll sideways', async (t) => {
  const page = await openPage(t, '/cards', { viewport: { width: 320, height: 700 } })
  const address = 'https://api.example.com/v1/workspaces/88os-core/tasks?status=blocked'
  for (const selector of ['h3', 'h3 + div']) await page.locator(`[data-case="error"] > ${selector}`).evaluate((element, text) => { element.textContent = text }, address)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
})

test('cards: the bars of a skeleton still show with forced colours', async (t) => {
  const page = await openPage(t, '/cards', { forcedColors: 'active', reducedMotion: 'reduce' })
  const [card, bar] = await Promise.all(['[data-case="loading"]', '[data-case="loading"] [role="status"] > div'].map((selector) => readStyles(page.locator(selector).first())))
  assert.notEqual(bar['background-color'], card['background-color'])
})

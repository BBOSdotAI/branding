// The agent components. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { bareDifferences, coloursAt, openPage, readStyles } from './consumer-browser.mjs'

test('agents: a screen reader gets the name and the value of each bar', async (t) => {
  const page = await openPage(t, '/agents')
  const session = await page.context().newCDPSession(page)
  const { nodes } = await session.send('Accessibility.getFullAXTree')
  const bars = nodes.filter((node) => ['progressbar', 'meter'].includes(node.role?.value)).map((node) => [node.role.value, node.name.value, Number(node.value?.value)])
  assert.deepEqual(bars, [['progressbar', 'Competitor report', 3], ['meter', 'CPU', 32], ['meter', 'Memory', 68], ['meter', 'Storage', 24], ['meter', 'CPU', 6], ['meter', 'Memory', 100]])
})

test('agents: a bar still shows how full it is with forced colours', async (t) => {
  const page = await openPage(t, '/agents', { forcedColors: 'active' })
  for (const selector of ['progress', 'meter']) {
    const [used, free] = await coloursAt(page, await page.locator(selector).first().screenshot(), [0.1, 0.9])
    assert.notEqual(used, free, selector)
  }
})

test('agents: the row of a router link opens without a reload', async (t) => {
  const page = await openPage(t, '/agents')
  await page.evaluate(() => { window.stayed = true })
  await page.getByRole('link', { name: /Market Intelligence\.pdf Research Agent · Version 1\.2 Open/ }).click()
  await page.waitForURL('**/forms')
  assert.equal(await page.evaluate(() => window.stayed), true)
})

test('agents: only the dot of a running agent pulses', async (t) => {
  const page = await openPage(t, '/agents')
  const names = await page.locator('[data-case="states"] > span').evaluateAll((spans) => spans.map((span) => getComputedStyle(span, '::before').animationName !== 'none'))
  assert.deepEqual(names, [false, false, true, false, false, false, false, false, false])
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
  await pick('[data-case="progress"] progress', { 'background-color': probe('surface-raised'), 'border-top-left-radius': probe('radius-full') })
  await page.keyboard.press('Escape') // the backdrop of the open dialog would dim the screenshot
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  for (const bar of ['progress', 'meter']) {
    const [used] = await coloursAt(page, await page.locator(`.probe ${bar}`).screenshot(), [0.1])
    assert.equal(used, probe('accent'), bar)
  }
  await pick('[data-case="computer"] dl', { 'column-gap': probe('space-4'), 'row-gap': probe('space-1'), 'font-size': probe('size-ui') })
  await pick('[data-case="computer"] dt', { color: probe('muted') })
  await pick('[data-case="files"] li', { 'border-bottom-color': probe('border'), 'border-bottom-width': probe('stroke') })
  await pick('[data-case="files"] a', { 'min-height': probe('touch'), 'font-size': probe('size-ui'), 'padding-left': probe('space-2') })
  await pick('[data-case="files"] small', { color: probe('muted'), 'font-size': probe('size-small') })
})

// The agent components next to the old kit. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { OLD_AGENTS } from './consumer-agents-page.mjs'
import { bareDifferences, coloursAt, compareElements, differences, mostOff, openOldKit, openPage, readStyles } from './consumer-browser.mjs'

// [here, in the old kit], inside the element of the case.
const PARTS = {
  agent: [[':scope', ':scope'], [':scope > div', ':scope > div'], ['h3', 'h3'], ['h3 a', 'h3 a'], [':scope > div > h3 + div', 'p'], [':scope > div > span', 'span']],
  failed: [[':scope', ':scope'], [':scope > div:first-child', ':scope > div:first-child'], [':scope > div:first-child > span', 'span'], ['h3', 'h3'],
    [':scope > h3 + div', 'h3 + p'], [':scope > h3 + div + div', 'h3 + p + p'], ['button', 'button'], [':scope > div:last-child', ':scope > div:last-child']],
  states: [[':scope > span', ':scope > span']],
  marks: [[':scope > span', ':scope > span']],
  progress: [[':scope', ':scope'], [':scope > div', '.os-row'], ['h3', 'h3'], ['h3 svg', 'h3 svg'], [':scope > div > span', '.os-row > span'], ['progress', 'progress']],
  computer: [[':scope', ':scope'], ['h3', 'h3'], ['h3 svg', 'h3 svg'], ['dl', 'dl'], ['dt', 'dt'], ['dd', 'dd'], ['meter', 'meter'], ['dd > span', 'dd > span']],
  files: [[':scope', ':scope'], ['li', 'li'], ['a', 'a'], ['a > span', 'a > span'], ['small', 'small'], ['a > svg', 'a > svg']],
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

test('agents: the bars look the same in the pixels, and a row of a file on hover and with the focus', async (t) => {
  const options = { reducedMotion: 'reduce' }
  const [page, old] = await Promise.all([openPage(t, '/agents', options), openOldKit(t, OLD_AGENTS, options)])
  for (const [name, index] of [['progress', 0], ['computer', 0], ['computer', 1]]) {
    const shots = await Promise.all([page, old].map((target) => target.locator(`[data-case="${name}"]`).nth(index).screenshot()))
    const off = await mostOff(old, shots)
    assert.ok(off >= 0 && off <= 8, `${name} ${index} differs by ${off}`)
  }
  const rows = [page, old].map((target) => target.locator('[data-case="files"] a').first())
  await Promise.all(rows.map((row) => row.hover()))
  assert.deepEqual(await compareElements('on hover', ...rows), [])
  await Promise.all([page, old].map((target) => target.mouse.move(999, 699)))
  await Promise.all([page, old].map((target) => target.keyboard.press('Shift')))
  await Promise.all(rows.map((row) => row.focus()))
  assert.deepEqual(await compareElements('with the focus', ...rows), [])
})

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
  await pick('[data-case="progress"] progress', { 'background-color': probe('border'), 'border-top-left-radius': probe('radius-sm') })
  await page.keyboard.press('Escape') // the backdrop of the open dialog would dim the screenshot
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  for (const bar of ['progress', 'meter']) {
    const [used] = await coloursAt(page, await page.locator(`.probe ${bar}`).screenshot(), [0.1])
    assert.equal(used, probe('text'), bar)
  }
  await pick('[data-case="computer"] dl', { 'column-gap': probe('space-4'), 'row-gap': probe('space-1'), 'font-size': probe('size-ui') })
  await pick('[data-case="computer"] dt', { color: probe('muted') })
  await pick('[data-case="files"] li', { 'border-bottom-color': probe('border'), 'border-bottom-width': probe('stroke') })
  await pick('[data-case="files"] a', { 'min-height': probe('touch'), 'font-size': probe('size-ui'), 'padding-left': probe('space-2') })
  await pick('[data-case="files"] small', { color: probe('muted'), 'font-size': probe('size-small') })
})

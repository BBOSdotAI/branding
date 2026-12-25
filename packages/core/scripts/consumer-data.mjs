// The table, the dense list and the board. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { bareDifferences, openPage, readStyles } from './consumer-browser.mjs'

const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
const noSideways = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)

test('data: a row under the pointer stands out', async (t) => {
  const page = await openPage(t, '/data', { reducedMotion: 'reduce' })
  for (const [name, row] of [['table', 'tbody tr'], ['list', 'a']]) {
    const target = inCase(page, name).locator(row).first()
    const before = (await readStyles(target))['background-color']
    await target.hover()
    assert.notEqual((await readStyles(target))['background-color'], before, name)
  }
})

test('data: on a narrow screen the keyboard reaches the table and the board and scrolls them', async (t) => {
  const page = await openPage(t, '/data', { viewport: { width: 320, height: 700 } })
  for (const name of ['table', 'board']) {
    const frame = inCase(page, name)
    await frame.evaluate((element) => element.previousElementSibling ? element.previousElementSibling.querySelector('li:last-child a').focus() : document.body.focus())
    await page.keyboard.press('Tab')
    assert.deepEqual(await frame.evaluate((element) => [element === document.activeElement, getComputedStyle(element).outlineStyle]), [true, 'solid'], name)
    await page.keyboard.press('ArrowRight')
    await page.waitForFunction((selector) => document.querySelector(selector).scrollLeft > 0, `[data-case="${name}"]`)
  }
  assert.ok(await noSideways(page))
})

test('data: the links of the router, given by a Server Component, change the page without a reload', async (t) => {
  for (const [name, link, path] of [['router', 'Forms', '/forms'], ['board', 'MCP Sync Server', '/cards']]) {
    const page = await openPage(t, '/data')
    await page.evaluate(() => { window.stayed = true })
    await inCase(page, name).getByRole('link', { name: link }).click()
    await page.waitForURL(`**${path}`)
    assert.equal(await page.evaluate(() => window.stayed), true, name)
  }
})

test('data: an empty table says so under its headers', async (t) => {
  const page = await openPage(t, '/data')
  const empty = inCase(page, 'empty')
  assert.deepEqual([await empty.getByRole('cell').allTextContents(), await empty.getByRole('columnheader').count()], [['No data'], 5])
  const [cell, table] = await Promise.all([empty.locator('td').boundingBox(), empty.locator('table').boundingBox()])
  assert.equal(Math.round(cell.width), Math.round(table.width))
})

test('data: with forced colours the selected row is underlined, and no other', async (t) => {
  const page = await openPage(t, '/data', { forcedColors: 'active', reducedMotion: 'reduce' })
  assert.deepEqual(await inCase(page, 'approvals').locator('a').evaluateAll((links) => links.map((link) => getComputedStyle(link).textDecorationLine)), ['none', 'underline', 'none'])
})

test('data: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/data', 'main > div :not(path, title)'), [])
})

test('data: a theme on a part of the page reaches the table, the dense list and the board', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe [data-case="${selector[0]}"] ${selector[1]}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector.join(' '))
  }
  await pick(['table', 'th'], { color: probe('muted'), 'border-bottom-color': probe('border'), 'padding-left': probe('space-4') })
  await pick(['list', 'li'], { 'border-bottom-color': probe('border'), 'border-bottom-width': probe('stroke') })
  await pick(['list', 'a'], { 'font-size': probe('size-ui'), 'column-gap': probe('space-4') })
  await pick(['board', 'section'], { 'background-color': probe('surface'), 'row-gap': probe('space-2') })
  await pick(['board', 'h2'], { color: probe('text'), 'border-top-color': 'rgba(0, 0, 0, 0)' })
})

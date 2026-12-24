// The table, the dense list and the board next to the old kit. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { bareDifferences, compareElements, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import { OLD_DATA } from './consumer-data-page.mjs'

const touch = { hasTouch: true, isMobile: true, reducedMotion: 'reduce' }
const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
// [case, selector here and in the old kit, what differs on purpose]
const PARTS = [
  ['table', ':scope'], ['table', 'table'], ['table', 'thead'], ['table', 'tbody'], ['table', 'tr'], ['table', 'th'], ['table', 'td'],
  ['list', ':scope'], ['list', 'li'], ['list', 'a'], ['list', 'a > span'],
  // Kept: a long word in a row with a second line breaks, where the old one stuck out.
  ['approvals', 'li'], ['approvals', 'a'], ['approvals', 'a > span', /^(overflow-wrap|word-wrap):/], ['approvals', 'a > span > span', /^(overflow-wrap|word-wrap):/],
  ['board', ':scope'], ['board', 'section'], ['board', 'header'], ['board', 'h2'], ['board', 'header > span'], ['board', 'article'],
]
const noSideways = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': touch,
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: the table, the dense list and the board have the computed styles and the boxes of the old kit`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/data', options), openOldKit(t, `<main>${OLD_DATA}</main>`, options)])
    const all = []
    for (const [name, part, kept] of PARTS) all.push(...await compareElements(`${name} ${part}`, inCase(page, name).locator(part), inCase(old, name).locator(part), kept))
    assert.deepEqual(all, [])
    assert.ok(await noSideways(page))
    for (const link of await inCase(page, 'list').locator('a').all()) assert.ok((await link.boundingBox()).height >= 44)
  })
}

test('data: a row under the pointer has the background of the old kit', async (t) => {
  const [page, old] = await Promise.all([openPage(t, '/data'), openOldKit(t, `<main>${OLD_DATA}</main>`)])
  for (const [name, row] of [['table', 'tbody tr'], ['list', 'a'], ['approvals', '[aria-current]']]) {
    const found = []
    for (const target of [page, old]) {
      await inCase(target, name).locator(row).first().hover()
      found.push((await readStyles(inCase(target, name).locator(row).first()))['background-color'])
    }
    assert.equal(found[0], found[1], name)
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

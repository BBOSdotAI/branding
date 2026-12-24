// The command palette next to the old kit, and on a touch screen. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { axeViolations, box, differences, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import { OLD_PALETTE, PARTS, SURFACE } from './consumer-palette-page.mjs'

const palette = (page) => page.getByRole('dialog', { name: 'Commands' })
const runs = (page) => page.locator('output').textContent()
const open = async (page) => {
  await page.keyboard.press('Control+k')
  await page.locator('[role="option"][data-highlighted]').waitFor()
}
const start = async (t, options) => {
  const page = await openPage(t, '/palette', options)
  await page.getByRole('textbox', { name: 'Title' }).focus()
  return page
}

/** Boxes from the corner of the palette: the old kit draws it in the page, here it is over the page. */
const read = async (root, parts) => {
  const [left, top] = await box(root)
  const all = []
  for (const part of parts) {
    for (const element of await root.locator(part).all()) {
      const [x, y, width, height] = await box(element)
      const styles = await readStyles(element)
      // A flex item says "auto" where a block says "0px": both are no minimum.
      all.push(`${parts.indexOf(part)}: ${[x - left, y - top, width, height]} ${SURFACE.map((name) => styles[name]).join(' | ')}`.replaceAll('| auto |', '| 0px |'))
    }
  }
  return all
}

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: the palette has the computed styles and the boxes of the old kit`, async (t) => {
    const [page, old] = await Promise.all([start(t, options), openOldKit(t, OLD_PALETTE, options)])
    await open(page)
    const found = await Promise.all([read(palette(page), PARTS.map(([here]) => here)), read(old.locator('.os-command'), PARTS.map(([, there]) => there))])
    // Kept: to a finger the Esc key is 44px wide, so the field beside it is narrower.
    const [now, before] = options.hasTouch ? found.map((all) => all.map((line) => line.replace(/^(2: \d+,\d+),\d+/, '$1'))) : found
    assert.deepEqual(now, before)
  })
}

test('palette: on a small touch screen the list scrolls, rows are 44px, and Esc on screen closes it', async (t) => {
  const page = await openPage(t, '/palette', { viewport: { width: 320, height: 320 }, hasTouch: true, isMobile: true })
  await page.getByRole('button', { name: 'Search' }).tap()
  await page.getByRole('listbox').waitFor()
  assert.ok(await page.getByRole('listbox').evaluate((element) => element.scrollHeight > element.clientHeight))
  const [bounds, close] = [await palette(page).boundingBox(), page.getByRole('button', { name: 'Close (Esc)' })]
  assert.ok(bounds.y + bounds.height <= 320 && bounds.width <= 320, JSON.stringify(bounds))
  for (const target of [close, ...await page.getByRole('option').all()]) assert.ok((await target.boundingBox()).height >= 44)
  for (let press = 0; press < 4; press++) await page.keyboard.press('ArrowDown')
  assert.ok(await page.locator('[role="option"][data-highlighted]').evaluate((row) => row.getBoundingClientRect().bottom <= row.closest('[role="listbox"]').getBoundingClientRect().bottom + 1))
  await close.tap()
  await palette(page).waitFor({ state: 'detached' })
  assert.equal(await runs(page), '')
})

test('axe: no WCAG A or AA violation with the palette open, with and without results', async (t) => {
  const page = await start(t)
  await open(page)
  const found = await axeViolations(page)
  await page.keyboard.type('zzz')
  await page.getByText('No results').waitFor()
  assert.deepEqual([...found, ...await axeViolations(page)], [])
})

test('palette: with forced colours the highlighted row has an outline, and no other', async (t) => {
  const page = await start(t, { forcedColors: 'active' })
  await open(page)
  const outlines = await page.getByRole('option').evaluateAll((rows) => rows.map((row) => getComputedStyle(row).outlineStyle))
  assert.deepEqual(outlines, ['solid', 'none', 'none', 'none', 'none'])
})

test('palette: with styles.css alone, without base.css, it looks the same', async (t) => {
  const [page, bare] = await Promise.all([start(t), openPage(t, null)])
  await open(page)
  const styles = await readFile(new URL('../dist/styles.css', import.meta.url), 'utf8')
  await bare.setContent(`<!doctype html><html lang="en"><style>body { margin: 0 } ${styles}</style><body>${await palette(page).evaluate((element) => element.outerHTML)}`)
  const parts = '[role="dialog"], [role="dialog"] *:not(path, circle)'
  const [count, all] = [await page.locator(parts).count(), []]
  assert.equal(await bare.locator(parts).count(), count)
  for (let index = 0; index < count; index++) {
    const [now, before] = await Promise.all([bare, page].map((target) => readStyles(target.locator(parts).nth(index))))
    const found = differences(now, before).filter((line) => !line.includes('text-size-adjust'))
    if (found.length) all.push(`${index} -> ${found.join('; ')}`)
  }
  assert.deepEqual(all, [])
})

test('palette: a theme on a part of the page reaches the palette added to it', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  await page.keyboard.press('Escape') // the dialog of the page
  await page.getByRole('button', { name: 'Palette' }).click()
  await page.locator('.probe [role="option"][data-highlighted]').waitFor()
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe [role="dialog"]${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick('', { 'background-color': probe('surface'), 'border-top-color': probe('border'), color: probe('text') })
  await pick(' [role="option"]', { 'background-color': probe('surface-raised'), 'font-size': probe('size-ui'), 'padding-left': probe('space-2') })
  await pick(' kbd', { color: probe('muted'), 'font-size': probe('size-small'), 'border-top-left-radius': probe('radius-sm') })
})

// The sizes, and the controls that slide, open or filter, in a real browser. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, bareDifferences, openPage, readStyles } from './consumer-browser.mjs'

const calm = { reducedMotion: 'reduce' }
const touch = { ...calm, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } }
/** Not boundingBox(): a button is turned by a hair, see pressStyles, and its box is that much larger. */
const heights = (page, names, role = 'button') => Promise.all(names.map(async (name) => parseFloat((await readStyles(page.getByRole(role, { name, exact: true }))).height)))
/** The value of a side of an element in every frame, until stop(). */
const follow = async (locator, side) => {
  await locator.evaluate((element, side) => {
    window.seen = []
    const look = () => { window.seen.push(element.getBoundingClientRect()[side]); requestAnimationFrame(look) }
    look()
  }, side)
  return () => locator.page().evaluate(() => window.seen)
}
const between = (seen, from, to) => seen.filter((value) => value > Math.min(from, to) + 2 && value < Math.max(from, to) - 2).length
const box = async (locator) => Object.values(await locator.boundingBox()).map(Math.round)

test('sizes: 28, 36 and 44px, and at least 44px on a touch screen', async (t) => {
  const [page, phone] = await Promise.all([openPage(t, '/primitives', calm), openPage(t, '/primitives', touch)])
  const names = ['Small', 'Medium', 'Large']
  assert.deepEqual(await heights(page, names), [28, 36, 44])
  assert.deepEqual(await heights(page, names, 'textbox'), [28, 36, 44])
  for (const role of ['button', 'textbox']) assert.ok((await heights(phone, names, role)).every((height) => height >= 44), role)
  const small = await phone.locator('label:has([type="radio"]), [aria-label^="Page "], [aria-label$=" page"], h3 button, nav a').evaluateAll((all) => all.filter((one) => one.getBoundingClientRect().height < 44).map((one) => one.textContent))
  assert.deepEqual(small, [])
  assert.equal(await phone.evaluate(() => document.documentElement.scrollWidth), 390)
})

test('input with a unit: a press on the unit goes to the text, and the ring is around both', async (t) => {
  const page = await openPage(t, '/primitives', calm)
  await page.getByText('USD').click()
  await page.keyboard.type('0')
  const input = page.getByRole('textbox', { name: 'Budget' })
  assert.equal(await input.inputValue(), '350')
  const [ring, inner] = [await readStyles(page.locator('div:has(> input[name="budget"])')), await readStyles(input)]
  assert.deepEqual([ring['outline-style'], ring['outline-width'], inner['outline-style']], ['solid', '2px', 'none'])
})

test('segmented control: the thumb slides to the choice, and the arrow keys and the form know it', async (t) => {
  const page = await openPage(t, '/primitives')
  const thumb = page.getByRole('radiogroup', { name: 'Plan' }).locator('> span').first()
  const option = (name) => page.locator('label').filter({ has: page.getByRole('radio', { name }) })
  assert.deepEqual(await box(thumb), await box(option('Day')))
  const [from] = await box(thumb)
  const seen = await follow(thumb, 'left')
  await option('A whole month').click()
  await readStyles(thumb)
  const [to] = await box(thumb)
  assert.deepEqual(await box(thumb), await box(option('A whole month')))
  assert.ok(between(await seen(), from, to) > 3)
  await page.keyboard.press('ArrowLeft')
  assert.equal(await page.locator('form').evaluate((form) => new FormData(form).get('plan')), 'week')
})

test('slider: a drag and the keys change it, the ends stay inside, and the form sends it', async (t) => {
  const page = await openPage(t, '/primitives', calm)
  const slider = page.getByRole('slider', { name: 'Retries' })
  const thumb = slider.locator('..')
  await thumb.scrollIntoViewIfNeeded()
  const row = await page.locator('form > div').filter({ hasText: 'Retries' }).boundingBox()
  const { x, y } = await thumb.boundingBox()
  await page.mouse.move(x + 9, y + 9)
  await page.mouse.down()
  await page.mouse.move(row.x + row.width + 200, y + 9, { steps: 4 })
  const end = await thumb.boundingBox()
  assert.equal(Math.round(end.x + end.width), Math.round(row.x + row.width))
  await page.mouse.up()
  await page.keyboard.press('ArrowLeft')
  assert.equal(await page.locator('form').evaluate((form) => new FormData(form).get('retries')), '4')
  assert.equal(await page.getByRole('slider', { name: 'Maximum' }).getAttribute('aria-valuetext'), '65')
})

test('slider: the thumb stretches while it is fast and is round again after', async (t) => {
  const page = await openPage(t, '/primitives')
  const thumb = page.getByRole('slider', { name: 'Retries' }).locator('..')
  await thumb.scrollIntoViewIfNeeded()
  const { x, y } = await thumb.boundingBox()
  await page.mouse.move(x + 9, y + 9)
  await page.mouse.down()
  const seen = await follow(thumb, 'width')
  await page.mouse.move(x + 200, y + 9)
  await page.waitForTimeout(500)
  const widths = await seen()
  assert.ok(Math.max(...widths) > 20, `${Math.max(...widths)}`)
  assert.equal(Math.round(widths.at(-1)), 18)
  await page.mouse.up()
})

test('combobox: the typed text filters, a press chooses, Escape closes and the form sends the value', async (t) => {
  const page = await openPage(t, '/primitives', calm)
  const input = page.getByRole('combobox', { name: 'Owner', description: 'A person or an agent.' })
  await input.click()
  await page.keyboard.type('agent')
  assert.deepEqual(await page.getByRole('option').allTextContents(), ['Publish Agent', 'Old Agent'])
  const [list, field] = await Promise.all([page.getByRole('listbox').locator('..').boundingBox(), page.locator('[role="group"]').filter({ has: input }).boundingBox()])
  assert.deepEqual([list.x, list.width].map(Math.round), [field.x, field.width].map(Math.round))
  await page.getByRole('option', { name: 'Publish Agent' }).click()
  assert.equal(await input.inputValue(), 'Publish Agent')
  await input.press('ArrowDown')
  await page.getByRole('listbox').waitFor()
  await page.keyboard.press('Escape')
  await page.getByRole('listbox').waitFor({ state: 'detached' })
  assert.equal(await page.locator('form').evaluate((form) => new FormData(form).get('owner')), 'publish')
})

test('combobox: several are chips that the button and Backspace take away', async (t) => {
  const page = await openPage(t, '/primitives', calm)
  const team = () => page.locator('form').evaluate((form) => new FormData(form).getAll('team'))
  await page.getByRole('combobox', { name: 'Team' }).click()
  await page.getByRole('option', { name: 'Publish Agent' }).click()
  assert.deepEqual(await team(), ['lan', 'minh', 'publish'])
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Remove Lan Tran' }).click()
  await page.getByRole('combobox', { name: 'Team' }).focus()
  await page.keyboard.press('Backspace')
  assert.deepEqual(await team(), ['minh'])
})

test('accordion: a row opens over its own height, or at once with reduced motion', async (t) => {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const page = await openPage(t, '/primitives', { reducedMotion })
    const button = page.getByRole('button', { name: 'Who approves?' })
    const root = page.locator('div:has(> div > h3)')
    const from = (await root.boundingBox()).height
    const seen = await follow(root, 'height')
    await button.click()
    await page.waitForTimeout(700)
    const heights = await seen()
    assert.ok(heights.at(-1) > from + 30)
    assert.equal(between(heights, from, heights.at(-1)) > 3, reducedMotion !== 'reduce')
    assert.equal(await page.getByText('Only the admin.').isVisible(), true)
  }
})

test('pagination: the thumb is on the page that is shown, also after the numbers change', async (t) => {
  const page = await openPage(t, '/primitives', calm)
  const nav = page.getByRole('navigation', { name: 'Pagination' })
  const check = async (name) => assert.deepEqual(await box(nav.locator('> div > span').first()), await box(page.getByRole('button', { name, exact: true })))
  await check('Page 8')
  await page.getByRole('button', { name: 'Page 24' }).click()
  await check('Page 24')
  assert.equal(await page.getByRole('button', { name: 'Next page' }).isDisabled(), true)
})

test('breadcrumb: its links are those of the router', async (t) => {
  const page = await openPage(t, '/primitives')
  await page.evaluate(() => { window.stays = true })
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Forms' }).click()
  await page.waitForURL('**/forms')
  assert.equal(await page.evaluate(() => window.stays), true)
})

test('primitives: with forced colours what is chosen or done still shows', async (t) => {
  const page = await openPage(t, '/primitives', { ...calm, forcedColors: 'active' })
  const edge = async (locator) => (await readStyles(locator))['border-top-color']
  const option = (name) => page.locator('label').filter({ has: page.getByRole('radio', { name }) })
  assert.notEqual(await edge(option('Day')), await edge(option('Week')))
  assert.notEqual(await edge(page.getByRole('button', { name: 'Page 8' })), await edge(page.getByRole('button', { name: 'Page 7' })))
  const track = page.getByRole('progressbar', { name: 'Uploading' }).locator('> div').last()
  assert.notEqual((await readStyles(track.locator('span')))['background-color'], (await readStyles(track))['background-color'])
})

test('primitives: no WCAG A or AA violation with a list and a row open, in dark and light', async (t) => {
  for (const theme of ['dark', 'light']) {
    const page = await openPage(t, '/primitives', calm)
    await page.evaluate((theme) => { document.documentElement.dataset.theme = theme }, theme)
    await page.getByRole('button', { name: 'Who approves?' }).click()
    assert.deepEqual(await axeViolations(page), [], theme)
    await page.getByRole('combobox', { name: 'Owner' }).click()
    await page.getByRole('listbox').waitFor()
    // While the list is open Base UI hides the rest from screen readers. Tab closes it, so the focus never goes to a hidden part.
    assert.deepEqual((await axeViolations(page)).filter((line) => !line.startsWith('aria-hidden-focus')), [], theme)
    await page.keyboard.press('Tab')
    await page.getByRole('listbox').waitFor({ state: 'detached' })
    assert.equal(await page.evaluate(() => document.activeElement.closest('[aria-hidden="true"]')), null)
  }
})

test('primitives: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/primitives', 'main [class*="os-"]'), [])
})

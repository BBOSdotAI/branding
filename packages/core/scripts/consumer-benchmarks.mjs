// The four benchmarks and ButtonGroup, in a real browser. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, openPage, readStyles } from './consumer-browser.mjs'

const PATH = '/benchmarks'
const calm = { reducedMotion: 'reduce' }
const touch = { ...calm, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } }
const STYLES = ['signal', 'orbit', 'precision']
const dress = (page, style, theme = 'dark') => page.evaluate(([style, theme]) => Object.assign(document.documentElement.dataset, { style, theme }), [style, theme])
const left = (locator) => locator.evaluate((element) => element.getBoundingClientRect().left)
const highlighted = (page) => page.evaluate(() => document.querySelector('[role="option"][data-highlighted] [data-label]')?.textContent)
const inForm = (page, name) => page.locator('form').evaluate((form, name) => new FormData(form).get(name), name)

for (const style of STYLES) {
  test(`benchmarks in ${style}: no WCAG A or AA violation, dark and light, with the list and the dialog open`, async (t) => {
    await Promise.all(['dark', 'light'].map(async (theme) => {
      const page = await openPage(t, PATH, calm)
      await dress(page, style, theme)
      assert.deepEqual(await axeViolations(page), [], theme)
      await page.getByRole('combobox', { name: 'Model' }).click()
      await page.getByRole('listbox').waitFor()
      assert.deepEqual(await axeViolations(page), [], `${theme}, list`)
      await page.keyboard.press('Escape')
      await page.getByRole('button', { name: 'Ask', exact: true }).click()
      await page.getByRole('dialog').waitFor()
      assert.deepEqual(await axeViolations(page), [], `${theme}, dialog`)
    }))
  })

  test(`benchmarks in ${style}: at least 44px on a touch screen, and nothing wider than the screen`, async (t) => {
    const page = await openPage(t, PATH, touch)
    await dress(page, style)
    const small = () => page.evaluate(() => [...document.querySelectorAll('button:not([aria-label="Clear"]), a, [role="option"], div:has(> input)')]
      .filter((element) => element.offsetWidth && (element.offsetHeight < 44 || element.offsetWidth < 44)).map((element) => element.textContent || element.ariaLabel))
    assert.deepEqual(await small(), [])
    await page.getByRole('combobox', { name: 'Model' }).tap()
    await page.getByRole('listbox').waitFor()
    assert.deepEqual(await small(), [])
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
  })
}

test('button: the mark pushes the words aside in steps, and they stay there when it turns into the tick', async (t) => {
  const page = await openPage(t, PATH)
  const button = page.locator('[data-case="save"]')
  const words = () => button.evaluate((element) => { const range = document.createRange(); range.selectNode(element.lastChild); return range.getBoundingClientRect().left })
  const next = page.getByRole('button', { name: 'Next state' })
  const rest = await words()
  await button.evaluate((element) => {
    window.seen = []
    const range = document.createRange()
    const look = () => { range.selectNode(element.lastChild); window.seen.push(range.getBoundingClientRect().left); requestAnimationFrame(look) }
    look()
  })
  await next.click()
  await readStyles(button, '::before')
  const loading = await words()
  assert.ok(loading - rest > 15, `${loading - rest}`)
  const seen = await page.evaluate(() => window.seen)
  assert.ok(seen.every((value, index) => !index || (value >= seen[index - 1] - 0.5 && value - seen[index - 1] < 16)), 'it jumps')
  assert.equal(await button.getAttribute('aria-busy'), 'true')
  await next.click()
  await readStyles(button, '::before')
  assert.equal(await words(), loading)
  assert.equal(await button.getAttribute('aria-disabled'), null)
})

test('button group: a patch slides under the pointer and goes away, and only the pressed part gives way', async (t) => {
  const page = await openPage(t, PATH)
  const group = page.getByRole('group', { name: 'Files' })
  const thumb = group.locator('> span')
  const part = (name) => group.getByRole('button', { name })
  const under = async (name) => Math.abs(await left(thumb) - await left(part(name))) < 1
  const shown = async () => (await readStyles(thumb)).opacity
  assert.equal(await shown(), '0')
  const [all, last] = await Promise.all([group.boundingBox(), part('Archive').boundingBox()])
  assert.ok(Math.abs(all.x + all.width - last.x - last.width) < 1, 'a grid stretches it')
  await part('Copy').hover()
  assert.deepEqual([await shown(), await under('Copy')], ['1', true])
  await part('Archive').hover()
  await readStyles(thumb)
  assert.equal(await under('Archive'), true)
  await page.mouse.down()
  const scales = () => group.getByRole('button').locator('> span').evaluateAll((all) => all.map((one) => getComputedStyle(one).scale))
  await readStyles(part('Archive').locator('> span'))
  assert.deepEqual(await scales(), ['1', '1', '0.8'])
  await page.mouse.up()
  await page.mouse.move(0, 0)
  assert.equal(await shown(), '0')
  const split = page.getByRole('group', { name: 'Merge' })
  await split.getByRole('button', { name: 'Other ways' }).click()
  const [menu, whole] = await Promise.all([page.getByRole('menu').boundingBox(), split.boundingBox()])
  assert.ok(Math.abs(menu.x + menu.width - whole.x - whole.width) < 2, 'the menu ends with its button')
})

test('input: clear empties it, gives it the focus and is gone; a check is read out; an error wins', async (t) => {
  const page = await openPage(t, PATH)
  const clear = (name) => page.locator(`div:has(> [name="${name}"]) > button`)
  assert.deepEqual(await Promise.all(['find', 'empty', 'locked'].map((name) => clear(name).isVisible())), [true, false, false])
  await clear('find').click()
  assert.deepEqual([await inForm(page, 'find'), await page.evaluate(() => document.activeElement.name)], ['', 'find'])
  await clear('find').waitFor({ state: 'hidden' })
  await page.waitForFunction(() => !document.querySelector('[name="find"] ~ span'))
  const said = (name) => page.locator(`div:has(> [name="${name}"]) [role="status"]`).textContent()
  assert.equal(await said('address'), '')
  const next = page.getByRole('button', { name: 'Next state' })
  await next.click()
  assert.equal(await said('address'), 'Checking')
  await next.click()
  assert.deepEqual([await said('address'), await said('taken')], ['Valid', ''])
})

test('select with options: the keys move, typing finds a row, Enter chooses, and the form sends it', async (t) => {
  const page = await openPage(t, PATH)
  const field = page.getByRole('combobox', { name: 'Model' })
  await field.focus()
  await page.keyboard.press('Enter')
  await page.getByRole('listbox').waitFor()
  const seen = [await highlighted(page)]
  for (const key of ['ArrowDown', 'End', 'Home', 'o']) { await page.keyboard.press(key); seen.push(await highlighted(page)) }
  assert.deepEqual(seen, ['Balanced', 'Deep', 'Overnight', 'Fast', 'Overnight'])
  await page.keyboard.press('Escape')
  await page.getByRole('listbox').waitFor({ state: 'hidden' })
  assert.deepEqual([await inForm(page, 'model'), await field.evaluate((element) => element === document.activeElement)], ['balanced', true])
  await page.keyboard.press('Enter')
  await page.getByRole('listbox').waitFor()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await page.getByRole('listbox').waitFor({ state: 'hidden' })
  assert.deepEqual([await inForm(page, 'model'), await field.textContent()], ['deep', 'Deep128k'])
})

test('select with options: one tick, on the chosen row, which runs to the next choice', async (t) => {
  const page = await openPage(t, PATH)
  const tick = page.locator('[role="listbox"] > span[aria-hidden]')
  const middle = (locator) => locator.evaluate((element) => { const { top, height } = element.getBoundingClientRect(); return top + height / 2 })
  const label = (name) => page.locator('[data-label]', { hasText: new RegExp(`^${name}$`) })
  await page.getByRole('combobox', { name: 'Model' }).click()
  await page.getByRole('listbox').waitFor()
  await page.waitForTimeout(350) // the list has grown
  const from = await middle(tick)
  assert.ok(Math.abs(from - await middle(label('Balanced'))) < 2)
  const to = await middle(label('Deep'))
  await tick.evaluate((element) => {
    window.seen = []
    const look = () => { const { top, height } = element.getBoundingClientRect(); if (height) window.seen.push(top + height / 2); requestAnimationFrame(look) }
    look()
  })
  await label('Deep').click()
  await page.getByRole('listbox').waitFor({ state: 'hidden' })
  const seen = await page.evaluate(() => window.seen)
  assert.ok(seen.some((value) => value > from + 2 && value < to - 2), 'it runs')
  assert.ok(seen.some((value) => Math.abs(value - to) < 2), 'it is there before the list closes')
})

test('dialog: its buttons stay in view while it scrolls, and on a phone it is a sheet at the bottom', async (t) => {
  const [page, phone] = await Promise.all([openPage(t, PATH, calm), openPage(t, PATH, touch)])
  for (const target of [page, phone]) {
    await target.getByRole('button', { name: 'Ask', exact: true }).click()
    const dialog = target.getByRole('dialog', { name: 'Delete Publish Agent?' })
    await dialog.waitFor()
    const [main, whole] = await Promise.all([target.getByRole('button', { name: 'Delete agent' }).boundingBox(), dialog.boundingBox()])
    assert.ok(main.y + main.height < whole.y + whole.height, 'in view')
    assert.equal(await dialog.locator('kbd').isVisible(), target === page)
    if (target === phone) {
      assert.deepEqual([whole.x, whole.width, Math.round(whole.y + whole.height)], [0, 390, 844])
      const keep = await target.getByRole('button', { name: 'Keep it' }).boundingBox()
      assert.ok(Math.abs(keep.width - main.width) < 1, 'two equal buttons')
    }
  }
})

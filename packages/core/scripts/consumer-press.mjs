// How buttons and form controls answer: the press, the tick, the shake of an error. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, bareDifferences, openPage, readStyles } from './consumer-browser.mjs'

/** Every transition that starts from now on, as "element property". */
const watch = (page) => page.evaluate(() => {
  window.moves = []
  document.addEventListener('transitionrun', ({ target, pseudoElement, propertyName }) => window.moves.push(`${target.name || target.textContent}${pseudoElement} ${propertyName}`), true)
})
const moves = (page) => page.evaluate(async () => {
  await new Promise((resolve) => setTimeout(resolve, 120))
  return window.moves.splice(0)
})

test('press: a button gets a little smaller and comes back, a disabled one does not', async (t) => {
  const page = await openPage(t, '/press')
  const press = async (name) => {
    const button = page.getByRole('button', { name })
    await button.hover({ force: true })
    await page.mouse.down()
    const { scale } = await readStyles(button)
    await page.mouse.up()
    return [scale, (await readStyles(button)).scale]
  }
  assert.deepEqual(await press('Save'), ['0.96', 'none'])
  assert.deepEqual(await press('Wait'), ['none', 'none'])
})

test('error: the field shakes once when the error comes, not when the page loads with one', async (t) => {
  const page = await openPage(t, '/press')
  const farthest = page.evaluate(() => new Promise((resolve) => {
    const input = document.querySelector('[name="address"]')
    const seen = []
    const owner = document.querySelector('[name="owner"]')
    input.addEventListener('transitionend', ({ propertyName }) => { if (propertyName === 'translate') resolve([Math.max(...seen), seen.at(-1), getComputedStyle(owner).translate]) })
    const look = () => { seen.push(Math.abs(parseFloat(getComputedStyle(input).translate) || 0)); requestAnimationFrame(look) }
    look()
  }))
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  await watch(page)
  await page.getByRole('button', { name: 'Save' }).click()
  const [most, last, owner] = await farthest
  assert.ok(most > 2 && most <= 4, `moved ${most}px`)
  assert.ok(last < 0.5, `ended at ${last}px`)
  assert.equal(owner, '0.01px')
  assert.deepEqual((await moves(page)).filter((move) => move.endsWith('translate')), ['address translate'])
})

test('checkbox and radio: ticked, half ticked and locked look different, and the mark is drawn', async (t) => {
  const page = await openPage(t, '/press')
  const look = async (selector) => {
    const [box, mark] = await Promise.all([readStyles(page.locator(selector)), readStyles(page.locator(selector), '::before')])
    return [box['background-color'], mark['background-size'], mark['clip-path'].length]
  }
  const [all, one, two, three] = await Promise.all(['all', 'one', 'two', 'three'].map((name) => look(`[name="${name}"]`)))
  assert.deepEqual([all[0], one[0], two[0], three[0]], ['rgb(245, 245, 246)', 'rgb(0, 0, 0)', 'rgb(245, 245, 246)', 'rgb(40, 40, 44)'])
  assert.deepEqual([all[1], one[1], two[1], three[1]], ['100% 100%', '0% 100%', '100% 100%', '100% 100%'])
  assert.notEqual(all[2], two[2])
  await watch(page)
  await page.getByText('One', { exact: true }).click()
  assert.ok((await moves(page)).includes('one::before background-size'))
  await page.getByText('One', { exact: true }).click()
  assert.ok(!(await moves(page)).includes('one::before background-size'), 'the mark goes at once')
  const dot = (value) => readStyles(page.locator(`[value="${value}"]`), '::before').then(({ transform }) => transform)
  assert.deepEqual([await dot('low'), await dot('high')], ['matrix(0, 0, 0, 0, 0, 0)', 'matrix(0, 0, 0, 0, 0, 0)'])
  await page.getByText('High').click()
  assert.deepEqual([await dot('low'), await dot('high')], ['matrix(0, 0, 0, 0, 0, 0)', 'none'])
  await page.mouse.move(900, 650)
  assert.deepEqual(await axeViolations(page), [])
})

test('press: with reduced motion nothing moves, and all of it still works', async (t) => {
  const page = await openPage(t, '/press', { reducedMotion: 'reduce' })
  await watch(page)
  const button = page.getByRole('button', { name: 'Save' })
  await button.hover()
  await page.mouse.down()
  assert.equal((await readStyles(button)).scale, 'none')
  await page.mouse.up()
  await page.getByText('Only lowercase letters.').waitFor()
  await page.getByText('One', { exact: true }).click()
  await page.getByText('High').click()
  assert.deepEqual([await page.locator('[name="one"]').isChecked(), await page.locator('[value="high"]').isChecked()], [true, true])
  assert.deepEqual(await moves(page), [])
})

test('press: with forced colours the boxes of the system come back, and every control has an edge', async (t) => {
  const page = await openPage(t, '/press', { forcedColors: 'active' })
  const [box, radio, mark, button, input] = await Promise.all([
    readStyles(page.locator('[name="two"]')), readStyles(page.locator('[value="low"]')), readStyles(page.locator('[name="two"]'), '::before'),
    readStyles(page.getByRole('button', { name: 'Save' })), readStyles(page.locator('[name="address"]')),
  ])
  assert.deepEqual([box.appearance, radio.appearance, mark.content], ['auto', 'auto', 'none'])
  for (const edge of [button, input]) assert.deepEqual([edge['border-top-style'], edge['border-top-width'], edge['border-top-color'] === edge['background-color']], ['solid', '1px', false])
})

test('press: with styles.css alone, without base.css, the controls look the same', async (t) => {
  // The browser forgets a half tick when the HTML is copied.
  assert.deepEqual(await bareDifferences(t, '/press', 'main :not([name="all"])'), [])
})

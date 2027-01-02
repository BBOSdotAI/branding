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
    await page.waitForFunction(() => !document.querySelector('[data-pressed]'))
    return [scale, (await readStyles(button)).scale]
  }
  assert.deepEqual(await press('Save'), ['0.95', 'none'])
  assert.deepEqual(await press('Wait'), ['none', 'none'])
})

test('press: a tap that is over at once is seen too, in the step of each style', async (t) => {
  const page = await openPage(t, '/press')
  const button = page.getByRole('button', { name: 'Save' })
  for (const [style, step] of [['signal', '0.95'], ['orbit', '0.95'], ['precision', '0.96']]) {
    await page.evaluate((style) => { document.documentElement.dataset.style = style }, style)
    await button.hover()
    const seen = page.evaluate(() => new Promise((resolve) => {
      const button = [...document.querySelectorAll('button')].find((one) => one.textContent === 'Save')
      let low = 1
      const look = () => { low = Math.min(low, parseFloat(getComputedStyle(button).scale) || 1); requestAnimationFrame(look) }
      look()
      setTimeout(() => resolve(String(low)), 400)
    }))
    await page.mouse.down()
    await page.mouse.up()
    assert.equal(await seen, step, style)
  }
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
    return [box['box-shadow'], mark.scale, mark.rotate, box['background-color']]
  }
  const [all, one, two, three] = await Promise.all(['all', 'one', 'two', 'three'].map((name) => look(`[name="${name}"]`)))
  const fill = (depth) => `rgb(245, 245, 246) 0px 0px 0px ${depth} inset`
  assert.deepEqual([all[0], one[0], two[0], three[0]], [fill('10px'), fill('0px'), fill('10px'), fill('0px')])
  assert.deepEqual([all[1], one[1], two[1], three[1]], ['1', '0 1', '1', '1'])
  assert.deepEqual([all[2], two[2]], ['0deg', '45deg'])
  assert.notEqual(one[3], three[3])
  await watch(page)
  await page.getByText('One', { exact: true }).click()
  assert.ok((await moves(page)).includes('one::before scale'))
  await page.getByText('One', { exact: true }).click()
  assert.deepEqual((await look('[name="one"]')).slice(0, 2), [fill('0px'), '0 1'], 'the mark goes')
  const dot = (value) => readStyles(page.locator(`[value="${value}"]`)).then((styles) => styles['box-shadow'])
  assert.deepEqual([await dot('low'), await dot('high')], [fill('0px'), fill('0px')])
  await page.getByText('High').click()
  assert.deepEqual([await dot('low'), await dot('high')], [fill('0px'), fill('5.5px')])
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

test('fields: no line at rest, one when the person asks for more contrast, and a ring that closes in on focus', async (t) => {
  const [page, more] = await Promise.all([openPage(t, '/press'), openPage(t, '/press', { contrast: 'more' })])
  const edge = async (target) => (await readStyles(target.locator('[name="address"]')))['border-top-color']
  assert.deepEqual([await edge(page), await edge(more)], ['color(srgb 0 0 0 / 0)', 'rgb(120, 120, 128)'])
  assert.equal((await readStyles(more.locator('[name="one"]')))['background-color'], 'rgb(120, 120, 128)')
  const ring = async () => { const styles = await readStyles(page.locator('[name="address"]')); return [styles['outline-style'], styles['outline-width'], styles['outline-offset']] }
  assert.equal((await ring())[0], 'none')
  await watch(page)
  await page.locator('[name="address"]').focus()
  assert.deepEqual(await ring(), ['solid', '2px', '0px'])
  assert.ok((await moves(page)).includes('address outline-offset'))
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

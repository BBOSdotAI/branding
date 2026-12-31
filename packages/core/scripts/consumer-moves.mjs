// What moves when something changes: the open tab, a card under the pointer, a number, a bar. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { coloursAt, openPage, readStyles } from './consumer-browser.mjs'

/** The thumb and the open tab, as [left, top, width, height], after the thumb has stopped. */
const places = async (page) => {
  await readStyles(page.locator('[role="tablist"] > :first-child'))
  return page.evaluate(() => ['[role="tablist"] > :first-child', '[aria-selected="true"]'].map((selector) => {
    const { left, top, width, height } = document.querySelector(selector).getBoundingClientRect()
    return [left, top, width, height].map(Math.round)
  }))
}
const refresh = (page) => page.getByRole('button', { name: 'Refresh' }).click()

test('tabs: the thumb is under the open tab, slides to the next one and follows a longer label', async (t) => {
  const page = await openPage(t, '/moves')
  const check = async () => { const [thumb, tab] = await places(page); assert.deepEqual(thumb, tab); return thumb }
  const first = await check()
  await page.evaluate(() => {
    window.seen = []
    const thumb = document.querySelector('[role="tablist"] > :first-child')
    const look = () => { window.seen.push(thumb.getBoundingClientRect().left); requestAnimationFrame(look) }
    look()
  })
  await page.getByRole('tab', { name: 'Timeline' }).click()
  const second = await check()
  assert.ok((await page.evaluate(() => window.seen)).some((left) => left > first[0] + 2 && left < second[0] - 2), 'it slides')
  await page.keyboard.press('Home')
  assert.notDeepEqual(await check(), second)
  await page.getByRole('tab', { name: 'Timeline' }).click()
  await refresh(page)
  await page.waitForFunction((left) => document.querySelector('[aria-selected="true"]').getBoundingClientRect().left > left + 20, second[0])
  await page.waitForTimeout(100)
  await check()
})

test('tabs: the open tab shows before any script runs', async (t) => {
  const page = await openPage(t, '/moves', { javaScriptEnabled: false })
  // Not readStyles: a page without scripts has no animation frames to wait for.
  const [open, closed] = await Promise.all(['true', 'false'].map((selected) => page.locator(`[aria-selected="${selected}"]`).first().evaluate((tab) => getComputedStyle(tab).backgroundColor)))
  assert.deepEqual([open, closed], ['rgb(85, 85, 93)', 'rgba(0, 0, 0, 0)'])
})

test('card: it comes up under the pointer and stays there at its lower edge, and the board does not scroll', async (t) => {
  const page = await openPage(t, '/moves')
  const card = page.locator('article').filter({ hasText: 'TASK-1' })
  const board = page.getByRole('region', { name: 'Tasks' })
  await card.scrollIntoViewIfNeeded()
  const { x, y, width, height } = await card.boundingBox()
  const shadow = (await readStyles(card))['box-shadow']
  await page.mouse.move(x + width / 2, y + height - 1)
  for (let look = 0; look < 3; look++) {
    const styles = await readStyles(card)
    assert.equal(styles.translate, '0px -3px')
    assert.notEqual(styles['box-shadow'], shadow)
  }
  assert.deepEqual(await board.evaluate((element) => [element.scrollHeight - element.clientHeight, element.scrollWidth - element.clientWidth]), [0, 0])
})

test('kpi: only the digits that changed roll in, and the text is the new one at once', async (t) => {
  const page = await openPage(t, '/moves')
  const value = page.locator('[data-case="kpi"] > div:nth-child(2)')
  assert.deepEqual([await value.innerHTML(), await page.locator('[data-case="node"] b').textContent()], ['1,248', 'Lan'])
  const { width } = await value.boundingBox()
  await refresh(page)
  assert.equal(await value.textContent(), '1,264')
  const rolled = await value.locator('span').evaluateAll((all) => all.map((one) => [one.textContent, getComputedStyle(one).animationDelay, one.getAnimations().length]))
  assert.deepEqual(rolled, [['6', '0.105s', 1], ['4', '0.14s', 1]])
  assert.equal((await value.boundingBox()).width, width)
})

test('progress: the bar grows to its new length, and has it at once with reduced motion', async (t) => {
  // By its pixels: the page is not told of a transition on this part of a <progress>.
  const grown = async (reducedMotion) => {
    const page = await openPage(t, '/moves', { reducedMotion })
    await page.addStyleTag({ content: ':root { --os-duration-slow: 3s; --os-ease-out: linear }' })
    await refresh(page)
    const [start, end] = await coloursAt(page, await page.locator('progress').screenshot(), [0.1, 0.95])
    return start === end
  }
  assert.deepEqual([await grown('no-preference'), await grown('reduce')], [false, true])
})

/** The widths or heights an element goes through while something happens. */
const sizes = async (page, selector, side, happen) => {
  await page.evaluate(([selector, side]) => {
    window.sizes = []
    const element = document.querySelector(selector)
    const look = () => { window.sizes.push(element.getBoundingClientRect()[side]); requestAnimationFrame(look) }
    look()
  }, [selector, side])
  await happen()
  await page.waitForTimeout(600)
  const seen = await page.evaluate(() => window.sizes)
  return { from: seen[0], to: seen.at(-1), between: seen.filter((size) => size > Math.min(seen[0], seen.at(-1)) + 2 && size < Math.max(seen[0], seen.at(-1)) - 2).length }
}

test('usage: a part grows to its new share, and has it at once with reduced motion', async (t) => {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const page = await openPage(t, '/moves', { reducedMotion })
    const { from, to, between } = await sizes(page, '[role="meter"] > :first-child', 'width', () => refresh(page))
    assert.equal(Math.round(to / from), 6)
    assert.equal(between > 3, reducedMotion !== 'reduce', `${between} widths between`)
  }
})

test('tool call: what is inside opens and closes over its own height, or at once with reduced motion', async (t) => {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const page = await openPage(t, '/moves', { reducedMotion })
    const press = () => page.locator('details summary', { hasText: 'search' }).click()
    const call = '[role="group"]:has(> details)'
    const opened = await sizes(page, call, 'height', press)
    assert.ok(opened.to > opened.from + 80)
    assert.equal(await page.getByText('Found', { exact: true }).isVisible(), true)
    assert.equal((await readStyles(page.locator(`${call} summary svg`))).rotate, '180deg')
    const closed = await sizes(page, call, 'height', press)
    assert.equal(closed.to, opened.from)
    for (const { between } of [opened, closed]) assert.equal(between > 3, reducedMotion !== 'reduce', `${between} heights between`)
  }
})

test('moves: with reduced motion nothing moves, and the thumb is in place at once', async (t) => {
  const page = await openPage(t, '/moves', { reducedMotion: 'reduce' })
  await page.evaluate(() => {
    window.moves = []
    for (const type of ['transitionrun', 'animationstart']) document.addEventListener(type, (event) => window.moves.push(`${type} ${event.propertyName ?? event.animationName}`), true)
  })
  await page.getByRole('tab', { name: 'Timeline' }).click()
  const [thumb, tab] = await places(page)
  assert.deepEqual(thumb, tab)
  await refresh(page)
  assert.equal(await page.locator('[data-case="kpi"] > div:nth-child(2)').textContent(), '1,264')
  const card = page.locator('article').filter({ hasText: 'TASK-1' })
  await card.hover()
  assert.equal((await readStyles(card)).translate, 'none')
  assert.deepEqual(await page.evaluate(() => window.moves), [])
})

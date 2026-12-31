// How what opens over the page moves: it grows from its trigger, and one highlight slides from row to row. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, openPage, readStyles } from './consumer-browser.mjs'

/** The highlight and the row it is for, as [top, height, shown], after it has stopped. */
const places = async (page, list) => {
  const { transform, height, opacity } = await readStyles(page.locator(list), '::before')
  const row = await page.locator(`${list} [data-highlighted]`).evaluate((element) => [element.offsetTop, element.offsetHeight])
  return [[Number(transform.match(/, (-?[\d.]+)\)$/)?.[1] ?? 0), parseFloat(height), opacity], [...row, '1']]
}
const check = async (page, list) => { const [light, row] = await places(page, list); assert.deepEqual(light, row); return light }
/** Collects the place of the highlight and how far the list can scroll, frame by frame. */
const watch = (page, list) => page.evaluate((list) => {
  window.seen = []
  const look = () => {
    const element = document.querySelector(list)
    if (element) window.seen.push([new DOMMatrix(getComputedStyle(element, '::before').transform).f, element.scrollHeight - element.clientHeight])
    requestAnimationFrame(look)
  }
  look()
}, list)
const seen = (page) => page.evaluate(() => window.seen.splice(0))
const MENU = '[role="menu"]'
const LIST = '[role="listbox"]'

test('menu: the highlight appears on the first row, then slides, also over the line between two groups', async (t) => {
  const page = await openPage(t, '/controls')
  await watch(page, MENU)
  await page.getByRole('button', { name: 'Actions' }).click()
  const row = (name) => page.getByRole('menuitem', { name })
  await row('Open the form').hover()
  const third = await check(page, MENU)
  const start = await seen(page)
  assert.deepEqual([...new Set(start.map(([top]) => top))].filter((top) => top !== 0 && top !== third[0]), [], 'the first time it does not slide')
  assert.ok(start.every(([, scroll]) => scroll === 0), 'the rows that come in do not make it scroll')
  const plain = (await readStyles(page.locator(MENU), '::before'))['background-color']
  const from = await row('Open the form').boundingBox()
  await page.mouse.move(from.x + 20, from.y + from.height - 2)
  await seen(page)
  const to = await row('Delete run').boundingBox()
  await page.mouse.move(to.x + 20, to.y + 10, { steps: 4 })
  const last = await check(page, MENU)
  assert.ok((await seen(page)).some(([top]) => top > third[0] + 1 && top < last[0] - 1), 'it slides')
  assert.notEqual((await readStyles(page.locator(MENU), '::before'))['background-color'], plain)
  assert.deepEqual(await axeViolations(page), [])
  await page.mouse.move(5, 5)
  await page.waitForFunction((menu) => getComputedStyle(document.querySelector(menu), '::before').opacity === '0', MENU)
  await page.keyboard.press('ArrowDown')
  await check(page, MENU)
})

test('palette: the highlight follows the arrow keys, and a search does not make the list scroll', async (t) => {
  const page = await openPage(t, '/palette')
  await page.keyboard.press('Control+k')
  await page.locator('[role="combobox"]:focus').waitFor()
  const first = await check(page, LIST)
  await page.keyboard.press('ArrowUp')
  await page.waitForFunction(() => document.querySelector('[role="option"]:last-of-type[data-highlighted]'))
  assert.notDeepEqual(await check(page, LIST), first)
  await watch(page, LIST)
  await page.keyboard.type('erd')
  await page.waitForFunction(() => document.querySelectorAll('[role="option"]').length === 1)
  assert.deepEqual(await check(page, LIST), first)
  assert.ok((await seen(page)).every(([, scroll]) => scroll === 0))
})

test('palette: while it closes, Enter runs nothing', async (t) => {
  const page = await openPage(t, '/palette')
  await page.addStyleTag({ content: ':root { --os-duration-fast: 1s }' })
  await page.keyboard.press('Control+k')
  await page.locator('[role="combobox"]:focus').waitFor()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Enter')
  assert.equal(await page.getByRole('dialog').count(), 1, 'it is still closing')
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  assert.equal(await page.locator('output').textContent(), '')
})

for (const [reducedMotion, times] of [['no-preference', { menu: [250, 150], dialog: [250, 150], palette: [380, 150] }], ['reduce', { menu: [], dialog: [], palette: [] }]]) {
  test(`popups: they grow from their trigger and close faster than they open (motion: ${reducedMotion})`, async (t) => {
    for (const [path, button, role, name] of [['/controls', 'Actions', 'menu', 'menu'], ['/controls', 'Filter', 'dialog', 'dialog'], ['/palette', 'Search', 'dialog', 'palette']]) {
      const page = await openPage(t, path, { reducedMotion })
      await page.evaluate((role) => {
        window.moves = []
        document.addEventListener('transitionrun', ({ target, propertyName, pseudoElement }) => {
          if (target.matches(`[role="${role}"]`) && !pseudoElement && propertyName === 'transform') window.moves.push(parseFloat(getComputedStyle(target).transitionDuration) * 1000)
        }, true)
        document.addEventListener('animationstart', ({ target }) => { if (target.closest(`[role="${role}"]`)) window.rows = (window.rows ?? 0) + 1 }, true)
      }, role)
      await page.getByRole('button', { name: button }).click()
      const popup = page.getByRole(role)
      await popup.waitFor()
      await page.waitForFunction((role) => document.querySelector(`[role="${role}"]`).contains(document.activeElement), role)
      if (name !== 'palette') {
        // The corner of the popup at the trigger, which is above it.
        const [, y] = (await readStyles(popup))['transform-origin'].split(' ').map(parseFloat)
        assert.ok(y <= 0, `${name}: ${y}`)
      }
      await page.waitForTimeout(500)
      await page.keyboard.press('Escape')
      await popup.waitFor({ state: 'detached' })
      assert.deepEqual(await page.evaluate(() => window.moves), times[name], name)
      if (name === 'menu') assert.equal(await page.evaluate(() => window.rows ?? 0), reducedMotion === 'reduce' ? 0 : 4)
    }
  })
}

test('popups: with forced colours each has an edge', async (t) => {
  const options = { forcedColors: 'active', reducedMotion: 'reduce' }
  const edge = async (popup) => { const styles = await readStyles(popup); return [styles['border-top-style'], styles['border-top-color'] !== styles['background-color']] }
  const page = await openPage(t, '/controls', options)
  for (const [button, role] of [['Actions', 'menu'], ['Filter', 'dialog']]) {
    await page.getByRole('button', { name: button }).click()
    assert.deepEqual(await edge(page.getByRole(role)), ['solid', true], role)
    await page.keyboard.press('Escape')
    await page.getByRole(role).waitFor({ state: 'detached' })
  }
  await page.getByRole('button', { name: 'Pause' }).hover()
  assert.deepEqual(await edge(page.getByRole('tooltip')), ['solid', true])
  const other = await openPage(t, '/overlays', options)
  await other.getByRole('button', { name: 'Save' }).first().click()
  assert.deepEqual(await edge(other.getByRole('dialog', { name: 'Task created' })), ['solid', true])
  await other.getByRole('button', { name: 'Reject' }).click()
  assert.deepEqual(await edge(other.getByRole('dialog', { name: 'Reject task' })), ['solid', true])
})

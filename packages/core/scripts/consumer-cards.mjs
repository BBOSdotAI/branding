// The cards and states next to the old kit. consumer.check.mjs imports it, so that one app serves all.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { compareElements, differences, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import { OLD_CARDS } from './consumer-cards-page.mjs'

// [here, in the old kit], inside the element of the case.
const STATE = [[':scope', ':scope'], ['svg', 'svg'], ['h3', 'h3'], [':scope > h3 + div', 'p'], ['button', 'button']]
const PARTS = {
  content: [[':scope', ':scope'], ['h3', 'h3'], [':scope > h3 + div', 'p'], [':scope > div:last-child', '.os-row'], ['a', 'a']],
  empty: STATE,
  error: STATE,
  loading: [[':scope', ':scope'], ['span', 'span'], ['[role="status"] > div', ':scope > div']],
  kpi: [[':scope', ':scope'], ...[1, 2, 3].map((n) => [`:scope > div:nth-child(${n})`, `:scope > p:nth-child(${n})`])],
  tags: [[':scope > span', ':scope > span']],
  task: [[':scope', ':scope'], [':scope > div:first-child', '.os-row'], [':scope > div:first-child > span', '.os-row > span'], ['h3', 'h3'], ['h3 a', 'h3 a'], [':scope > h3 + div', 'p'], [':scope > span', ':scope > span']],
}
// Kept on purpose. The space above the action is on the element around it. The bars are in one Skeleton, not in the card itself,
// so the card has one row and the hidden label is placed from there. A pulse has no fixed opacity.
const SPACE = /^(margin-top|margin-block-start): 0px/
const WRAPPED = /^((margin-top|margin-block-start): 0px|overflow-wrap:|grid-template-columns:)/
const KEPT = { empty: WRAPPED, error: WRAPPED, loading: /^(opacity|grid-template-rows|top|right|bottom|left|inset-[a-z-]+):/ }

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: the cards and states have the computed styles and the boxes of the old kit, at rest, on hover and with the focus`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/cards', options), openOldKit(t, OLD_CARDS, options)])
    const all = []
    for (const [name, parts] of Object.entries(PARTS)) {
      const compare = async (state, [here, there]) => {
        all.push(...await compareElements(`${name} ${here} ${state}`, page.locator(`[data-case="${name}"]`).locator(here), old.locator(`[data-case="${name}"]`).locator(there), KEPT[name]))
      }
      for (const pair of parts) await compare('at rest', pair)
      for (const pair of parts.filter(([here]) => here === 'a' || here === 'button')) {
        const controls = [page, old].map((target, index) => target.locator(`[data-case="${name}"]`).locator(pair[index]))
        await Promise.all(controls.map((locator) => locator.hover()))
        await compare('on hover', pair)
        await Promise.all([page, old].map((target) => target.mouse.move(999, 699)))
        await Promise.all([page, old].map((target) => target.keyboard.press('Shift')))
        await Promise.all(controls.map((locator) => locator.focus()))
        await compare('with the focus', pair)
        await Promise.all(controls.map((locator) => locator.blur()))
      }
    }
    assert.deepEqual(all, [])
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
}

test('cards: the link of the router passed to ButtonLink by a Server Component changes the page without a reload', async (t) => {
  const page = await openPage(t, '/cards')
  await page.evaluate(() => { window.stayed = true })
  await page.getByRole('link', { name: 'View details' }).click()
  await page.waitForURL('**/forms')
  assert.equal(await page.evaluate(() => window.stayed), true)
})

test('cards: with styles.css alone, without base.css, they look the same', async (t) => {
  const [page, bare] = await Promise.all([openPage(t, '/cards', { reducedMotion: 'reduce' }), openPage(t, null, { reducedMotion: 'reduce' })])
  const styles = await readFile(new URL('../dist/styles.css', import.meta.url), 'utf8')
  await bare.setContent(`<!doctype html><html lang="en"><style>body { margin: 0 } ${styles}</style><body><main>${await page.locator('main').innerHTML()}</main>`)
  const [now, before] = [bare, page].map((target) => target.locator('main :not(path, [data-case="tags"])')) // the wrapper is not a component
  assert.equal(await now.count(), await before.count())
  const all = []
  for (let index = 0; index < await before.count(); index++) {
    // base.css sets the text size adjust of the page.
    const found = differences(await readStyles(now.nth(index)), await readStyles(before.nth(index))).filter((line) => !line.includes('text-size-adjust'))
    if (found.length) all.push(`${index} -> ${found.join('; ')}`)
  }
  assert.deepEqual(all, [])
})

test('cards: a theme on a part of the page reaches every card and state in it', async (t) => {
  const page = await openPage(t, '/probe')
  const probe = (name) => PROBE[`--os-${name}`]
  const font = (value) => value.replace(/^"(.+)", serif$/, '"$1", serif')
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick('article', {
    'background-color': probe('surface'), color: probe('text'), 'border-top-color': probe('border'), 'border-top-width': probe('stroke'),
    'border-top-left-radius': probe('radius'), 'padding-left': probe('space-4'), 'row-gap': probe('space-2'), 'font-family': font(probe('font-sans')), 'font-size': probe('size-body'),
  })
  await pick('article h3 + div', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('a', { 'min-height': probe('control'), 'border-top-color': probe('border-strong'), 'font-size': probe('size-ui') })
  await pick('[data-case="state"]', { 'border-top-color': probe('border-strong'), 'padding-top': probe('space-12'), color: probe('text') })
  await pick('[data-case="state"] h3 + div', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('[data-case="state"] > div:first-child', { color: probe('muted') })
  await pick('[data-case="state"] > div:last-child', { 'margin-top': probe('space-2') })
  await pick('[role="status"] > div', { 'background-color': probe('surface-raised'), 'border-top-left-radius': probe('radius-sm') })
  await pick('[data-case="kpi"] > div:nth-child(1)', { color: probe('muted'), 'font-family': font(probe('font-mono')), 'font-size': probe('size-small') })
  await pick('[data-case="kpi"] > div:nth-child(2)', { 'font-size': probe('size-h2') })
  await pick('[data-case="task"]', { 'background-color': probe('bg'), 'border-top-color': probe('border') })
  await pick('[data-case="task"] h3', { 'font-size': probe('size-ui') })
  await pick('[data-case="task"] > div:first-child > span:last-child', { color: probe('priority-p0'), 'background-color': probe('surface-raised'), 'font-size': probe('size-small') })
  await pick('[data-case="task"] > span', { color: probe('bg'), 'background-color': probe('text') })
})

test('cards: a task card hovers like the old kit, and its focus ring goes around the card', async (t) => {
  const [page, old] = await Promise.all([openPage(t, '/cards'), openOldKit(t, OLD_CARDS)])
  const [card, was] = [page, old].map((target) => target.locator('[data-case="task"]').first())
  await Promise.all([card, was].map((target) => target.hover({ position: { x: 5, y: 5 } })))
  assert.deepEqual(await compareElements('on hover', card, was), [])
  await Promise.all([page, old].map((target) => target.keyboard.press('Shift')))
  await Promise.all([card, was].map((target) => target.locator('a').focus()))
  const [ring, oldRing] = await Promise.all([readStyles(card), readStyles(was.locator('a'), '::after')])
  for (const name of ['outline-style', 'outline-width', 'outline-color']) assert.equal(ring[name], oldRing[name], name)
  // The old ring is 2px off the inside of the 1px border.
  assert.deepEqual([ring['outline-offset'], oldRing['outline-offset'], (await readStyles(card.locator('a')))['outline-style']], ['1px', '2px', 'none'])
})

test('cards: the dots of the statuses have the look of the old kit', async (t) => {
  const [page, old] = await Promise.all([openPage(t, '/cards'), openOldKit(t, OLD_CARDS)])
  const dots = await Promise.all([page, old].map(async (target) => Promise.all([0, 1, 2, 3, 4, 5].map((index) => readStyles(target.locator('[data-case="tags"] > span').nth(index), '::before')))))
  assert.deepEqual(dots[0].flatMap((dot, index) => differences(dot, dots[1][index])), [])
})

test('cards: the ring of a task card shows also when the child is a button', async (t) => {
  const page = await openPage(t, '/passed')
  await page.keyboard.press('Shift')
  const button = page.getByRole('button', { name: 'Open panel' })
  await button.focus()
  assert.equal((await readStyles(page.locator('article').filter({ has: button })))['outline-style'], 'solid')
})

test('cards: a task card is one tab stop, and a press anywhere on it follows the link', async (t) => {
  const page = await openPage(t, '/cards')
  const [first, second] = [0, 1].map((index) => page.locator('[data-case="task"]').nth(index))
  await first.locator('a').focus()
  await page.keyboard.press('Tab')
  assert.equal(await second.locator('a').evaluate((element) => element === document.activeElement), true)
  await page.evaluate(() => { window.stayed = true })
  const { width, height } = await first.boundingBox()
  await first.click({ position: { x: width - 10, y: height - 10 } })
  await page.waitForURL('**/forms')
  assert.equal(await page.evaluate(() => window.stayed), true)
})

test('cards: ButtonLink and TaskCard take links made on the server and passed through a client component', async (t) => {
  const page = await openPage(t, '/passed')
  for (const name of ['Open task', 'Passed task']) assert.equal(await page.getByRole('link', { name }).getAttribute('href'), '/forms')
})

test('cards: a long address in an empty state does not make a narrow page scroll sideways', async (t) => {
  const page = await openPage(t, '/cards', { viewport: { width: 320, height: 700 } })
  const address = 'https://api.example.com/v1/workspaces/88os-core/tasks?status=blocked'
  for (const selector of ['h3', 'h3 + div']) await page.locator(`[data-case="error"] > ${selector}`).evaluate((element, text) => { element.textContent = text }, address)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
})

test('cards: the bars of a skeleton still show with forced colours', async (t) => {
  const page = await openPage(t, '/cards', { forcedColors: 'active', reducedMotion: 'reduce' })
  const [card, bar] = await Promise.all(['[data-case="loading"]', '[data-case="loading"] [role="status"] > div'].map((selector) => readStyles(page.locator(selector).first())))
  assert.notEqual(bar['background-color'], card['background-color'])
})

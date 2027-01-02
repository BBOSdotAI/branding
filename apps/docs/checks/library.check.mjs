// The lists of the library, the parts of an item's page that react, and the addresses from before the library.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { byKind, ITEMS, itemPath } from '../lib/resources.ts'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

const LOCALES = ['en', 'vi', 'zh']
const CARD = 'main li[data-item]'
const ROW = 'main tr[data-item]'
const idOf = (item) => itemPath(item).replace('/library/', '')
const card = (page, id) => page.locator(`${CARD}[data-item="${id}"]`)

const chips = (page) => page.locator('main [role=group]:not([inert] *) button[aria-pressed]')

for (const [locale, data] of [['en', 'Data'], ['vi', 'Dữ liệu'], ['zh', '数据']]) {
  test(`${locale}/library: every item is listed, and a topic narrows the list`, async (t) => {
    const page = await openPage(t, `/${locale}/library?view=list`)
    const rows = page.locator(ROW)
    const chip = page.getByRole('button', { name: data, exact: true })
    assert.equal(await rows.count(), ITEMS.length)
    assert.equal(await chip.getAttribute('aria-pressed'), 'false')
    assert.deepEqual(await axeViolations(page), [])
    await chip.focus()
    await page.keyboard.press('Enter')
    const count = ITEMS.filter(({ doc }) => doc.group === 'data').length
    await page.waitForFunction(([selector, count]) => document.querySelectorAll(selector).length === count, [ROW, count])
    assert.deepEqual(await chips(page).evaluateAll((all) => all.filter((chip) => chip.ariaPressed === 'true').map((chip) => chip.textContent)), [data])
    // The number of items is read out, not shown.
    assert.match(await page.locator('main [role=status]').first().textContent(), new RegExp(`\\b${count}\\b`))
    assert.deepEqual(await axeViolations(page), [])
    await chip.click()
    await rows.nth(ITEMS.length - 1).waitFor()
    assert.equal(await rows.count(), ITEMS.length)
    for (const width of [320, 360, 768, 1024]) {
      await page.setViewportSize({ width, height: 640 })
      assert.equal(await scrollsSideways(page), false, `${width}px`)
    }
  })

  test(`${locale}/library: the cards fit every width`, async (t) => {
    const page = await openPage(t, `/${locale}/library`)
    await page.locator(`${CARD} .preview *`).first().waitFor()
    assert.deepEqual(await axeViolations(page), [])
    for (const width of [320, 360, 768, 1024]) {
      await page.setViewportSize({ width, height: 640 })
      assert.equal(await scrollsSideways(page), false, `${width}px`)
    }
  })
}

test('every kind has a list with its items, and the preview of a card takes no focus', async (t) => {
  const page = await openPage(t, '/en/library')
  for (const { kind, items } of byKind()) {
    await page.goto(`${url}/en/library/${kind}`, { waitUntil: 'networkidle' })
    const links = await page.locator(`${CARD} > div:not([inert]) a[href^="/en/library/"]`).evaluateAll((elements) => elements.map((element) => element.getAttribute('href')))
    assert.deepEqual(links.sort(), items.map((item) => `/en${itemPath(item)}`).sort())
    assert.deepEqual(await axeViolations(page), [], kind)
    // Name, copy and quick look of each card, and nothing between them.
    await page.locator(`${CARD} > div:not([inert]) a`).first().focus()
    const stops = []
    for (let stop = 0; stop < Math.min(items.length, 4) * 3; stop++) {
      stops.push(await page.evaluate((selector) => (document.activeElement.closest('[inert]') ? 'inside' : document.activeElement.closest(selector)?.dataset.item), CARD))
      await page.keyboard.press('Tab')
    }
    const order = await page.locator(CARD).evaluateAll((cards) => cards.slice(0, 4).map(({ dataset }) => dataset.item))
    assert.deepEqual(stops, order.flatMap((id) => [id, id, id]), kind)
  }
})

test('every card shows its item once it is near, inside a tile of one of four sizes', async (t) => {
  const page = await openPage(t, '/en/library')
  for (const path of ['', ...byKind().map(({ kind }) => `/${kind}`)]) {
    await page.goto(`${url}/en/library${path}`, { waitUntil: 'networkidle' })
    for (const tile of await page.locator(CARD).all()) {
      const name = await tile.getAttribute('data-item')
      await tile.scrollIntoViewIfNeeded()
      const shown = tile.locator('[inert] :is(.preview > *, [lang] > *, iframe)').first()
      await shown.waitFor()
      const [box, content] = [await tile.boundingBox(), await shown.boundingBox()]
      // One row, or two with the gap between them; one column or two.
      assert.ok([312, 634].includes(Math.round(box.height)), `${name}: ${box.height}`)
      assert.ok([301, 612].some((width) => Math.abs(box.width - width) < 12), `${name}: ${box.width}`)
      assert.ok(content.height > 10 && content.y >= box.y && content.x >= box.x, `${name}: ${JSON.stringify(content)}`)
    }
  }
})

test('a card plays its motion under the mouse, until a press, and stands still with reduced motion', async (t) => {
  const page = await openPage(t, '/en/library/primitive')
  const tile = card(page, 'primitive/switch')
  const states = () => tile.locator('input').evaluateAll((inputs) => inputs.map((input) => input.checked))
  await tile.scrollIntoViewIfNeeded()
  await tile.locator('input').first().waitFor()
  const first = await states()
  await tile.hover({ position: { x: 20, y: 290 } })
  await page.waitForFunction(([selector, first]) => [...document.querySelectorAll(selector)].every((input, index) => input.checked !== first[index]), [`${CARD}[data-item="primitive/switch"] input`, first])
  // A key that does nothing by itself: the person is there.
  await page.keyboard.press('Shift')
  const stopped = await states()
  await page.waitForTimeout(3000)
  assert.deepEqual(await states(), stopped)

  const still = await openPage(t, '/en/library/primitive', { reducedMotion: 'reduce' })
  const same = card(still, 'primitive/switch')
  await same.scrollIntoViewIfNeeded()
  await same.locator('input').first().waitFor()
  await same.hover({ position: { x: 20, y: 290 } })
  await still.waitForTimeout(1000)
  assert.deepEqual(await same.locator('input').evaluateAll((inputs) => inputs.map((input) => input.checked)), first)
})

test('the mouse uses the component in its card, and what it typed stays', async (t) => {
  const page = await openPage(t, '/en/library/primitive')
  await card(page, 'primitive/input').hover()
  const field = card(page, 'primitive/input').locator('input')
  await field.click()
  await page.keyboard.type('Landing')
  await page.mouse.move(5, 300)
  await page.keyboard.type(' page')
  assert.equal(await field.inputValue(), 'Landing page')
  assert.equal(await page.getByRole('dialog').count(), 0)
  const slider = card(page, 'primitive/slider')
  await slider.hover()
  const value = slider.locator('input')
  const line = await value.locator('xpath=../..').boundingBox()
  await page.mouse.click(line.x + line.width * 0.2, line.y + line.height / 2)
  assert.equal(await value.inputValue(), '20')
  assert.equal(await page.getByRole('dialog').count(), 0)
})

test('a card copies its import or its command, and a press on it opens the quick look', async (t) => {
  const page = await openPage(t, '/en/library', { permissions: ['clipboard-read', 'clipboard-write'] })
  const copied = () => page.evaluate(() => navigator.clipboard.readText())
  for (const [id, name, text] of [['primitive/switch', 'Copy the import: Switch', "import { Switch } from '@88os/core'"], ['screen/login', 'Copy the command: Sign in', 'npx @88os/cli add login']]) {
    await card(page, id).getByRole('button', { name }).click()
    await card(page, id).getByRole('status').getByText('Copied').waitFor()
    assert.equal(await copied(), text)
  }
  await card(page, 'primitive/switch').click({ position: { x: 20, y: 290 } })
  await page.getByRole('dialog', { name: 'Switch' }).waitFor()
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  await card(page, 'primitive/dialog').getByRole('button', { name: 'Quick look: Dialog' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('dialog', { name: 'Dialog' }).waitFor()
})

test('in the list view a picture follows the mouse, and a press on a row opens the quick look', async (t) => {
  const page = await openPage(t, '/en/library/primitive?view=list')
  const row = page.locator(`${ROW}[data-item="primitive/slider"]`)
  const peek = page.locator('main [aria-hidden=true][data-on]')
  assert.equal(await peek.count(), 0)
  await row.hover({ position: { x: 300, y: 20 } })
  await peek.locator('.preview > *').first().waitFor()
  assert.equal(await peek.locator('[inert]').count(), 1)
  await page.mouse.move(5, 300)
  await peek.waitFor({ state: 'detached' })
  await row.click({ position: { x: 300, y: 20 } })
  await page.getByRole('dialog', { name: 'Slider' }).waitFor()
})

test('the theme and the width of a preview change by keyboard', async (t) => {
  const page = await openPage(t, '/en/library/primitive/button')
  const stage = page.locator('[data-preview], [data-playground]').first()
  const press = async (name) => { await page.getByRole('button', { name, exact: true }).focus(); await page.keyboard.press('Enter') }
  const background = () => stage.evaluate((element) => getComputedStyle(element).backgroundColor)
  const dark = await background()
  await press('Light')
  assert.equal(await page.getByRole('button', { name: 'Light', exact: true }).getAttribute('aria-pressed'), 'true')
  assert.notEqual(await background(), dark)
  assert.deepEqual(await axeViolations(page), [])
  await press('360px')
  assert.equal((await stage.boundingBox()).width, 360)
})

test('a screen is shown in the theme and at the width that is chosen, and keeps what was typed', async (t) => {
  const page = await openPage(t, '/en/library/screen/login')
  const frame = page.frameLocator('#preview iframe')
  await frame.getByLabel('Email').fill('a@b.co')
  const background = () => frame.locator('html').evaluate((html) => getComputedStyle(html).getPropertyValue('--os-bg'))
  const dark = await background()
  await page.getByRole('button', { name: 'Light' }).click()
  await page.getByRole('button', { name: '360px' }).click()
  assert.notEqual(await background(), dark)
  assert.equal(await frame.locator('html').evaluate(() => window.innerWidth <= 360), true)
  assert.equal(await frame.getByLabel('Email').inputValue(), 'a@b.co')
})

test('a changed prop changes the preview and the code', async (t) => {
  const page = await openPage(t, '/vi/library/component/badge')
  const stage = page.locator('[data-playground]')
  assert.equal(await stage.textContent(), 'In Progress')
  await page.getByRole('combobox', { name: 'status' }).selectOption('blocked')
  assert.equal(await stage.textContent(), 'Blocked')
  await page.getByRole('tab', { name: 'Mã' }).click()
  assert.equal(await page.locator('#preview code').textContent(), '<StatusBadge status="blocked" />')
  await page.getByRole('tab', { name: 'Xem trước' }).click()
  assert.equal(await stage.textContent(), 'Blocked')
})

test('every address from before the library goes to the page of the same item', async () => {
  const old = [['/v2', ''], ['/components', '/library'], ['/templates', '/library/screen'],
    ...ITEMS.flatMap((item) => item.doc.delivery === 'package'
      ? [[`/components/${item.slug}`, itemPath(item)]]
      : [[`/templates/${item.slug}`, itemPath(item)], [`/preview/${item.slug}`, itemPath(item).replace('/library', '/preview')]])]
  // They were primitives for a while.
  for (const slug of ['app-dock', 'command-palette', 'dense-list', 'empty-state', 'kpi-tile', 'line-chart', 'page-header', 'section-title', 'top-bar']) old.push([`/library/primitive/${slug}`, `/library/component/${slug}`])
  for (const locale of LOCALES) {
    await Promise.all(old.map(async ([from, to]) => {
      const response = await fetch(`${url}/${locale}${from}`, { redirect: 'manual' })
      assert.deepEqual([response.status, response.headers.get('location')], [308, `/${locale}${to}`], from)
      assert.equal((await fetch(`${url}/${locale}${to}`)).status, 200, to)
    }))
  }
  // Without a language: first to the language of the reader.
  const { status, url: end } = await fetch(`${url}/components/button`, { headers: { 'accept-language': 'vi' } })
  assert.deepEqual([status, new URL(end).pathname], [200, '/vi/library/primitive/button'])
  for (const path of ['/en/components/nope', '/vi/components/badge/more', '/en/templates/nope']) assert.equal((await fetch(`${url}${path}`)).status, 404, path)
})

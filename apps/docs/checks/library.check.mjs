// The lists of the library, the parts of an item's page that react, and the addresses from before the library.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { byKind, ITEMS, itemPath } from '../lib/resources.ts'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

const LOCALES = ['en', 'vi', 'zh']
// Not every li: a preview can have a list of its own.
const CARD = 'main li:has(> div > a[href*="/library/"])'

const chips = (page) => page.locator('main [role=group]:not([inert] *) button[aria-pressed]')

for (const [locale, all, data] of [['en', 'All items', 'Data'], ['vi', 'Tất cả', 'Dữ liệu'], ['zh', '全部', '数据']]) {
  test(`${locale}/library: every item is listed, and a topic narrows the list`, async (t) => {
    const page = await openPage(t, `/${locale}/library`)
    const cards = page.locator(CARD)
    const chip = (name) => page.getByRole('button', { name, exact: true })
    assert.equal(await cards.count(), ITEMS.length)
    assert.equal(await chip(all).getAttribute('aria-pressed'), 'true')
    assert.deepEqual(await axeViolations(page), [])
    await chip(data).focus()
    await page.keyboard.press('Enter')
    const count = ITEMS.filter(({ doc }) => doc.group === 'data').length
    await page.waitForFunction(([selector, count]) => document.querySelectorAll(selector).length === count, [CARD, count])
    assert.deepEqual(await chips(page).evaluateAll((all) => all.filter((chip) => chip.ariaPressed === 'true').map((chip) => chip.textContent)), [data])
    // The number of items is read out, not shown.
    assert.match(await page.locator('main [role=status]').first().textContent(), new RegExp(`\\b${count}\\b`))
    await cards.locator('.preview *').first().waitFor()
    assert.deepEqual(await axeViolations(page), [])
    await chip(all).click()
    await cards.nth(ITEMS.length - 1).waitFor()
    assert.equal(await cards.count(), ITEMS.length)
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
    const links = await page.locator(`${CARD} > div > a[href^="/en/library/"]`).evaluateAll((elements) => elements.map((element) => element.getAttribute('href')))
    assert.deepEqual(links.sort(), items.map((item) => `/en${itemPath(item)}`).sort())
    assert.deepEqual(await axeViolations(page), [], kind)
    await page.locator('main :is([role=group][aria-label=Topic] button, nav[aria-label=Breadcrumbs] a)').last().focus()
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate((selector) => document.activeElement.closest('[inert]') === null && document.activeElement.matches(`${selector} > div > a`), CARD), true, kind)
  }
})

test('every card shows its item once it is near, inside a tile of one height', async (t) => {
  const page = await openPage(t, '/en/library')
  const cards = page.locator(CARD)
  for (const card of await cards.all()) {
    const name = await card.locator('> div > a').textContent()
    await card.scrollIntoViewIfNeeded()
    const shown = card.locator('[inert] :is(.preview > *, [lang] > *, iframe)').first()
    await shown.waitFor()
    const [tile, content] = [await card.locator('> [inert]').boundingBox(), await shown.boundingBox()]
    assert.equal(tile.height, 248, name)
    assert.ok(content.height > 10 && content.y >= tile.y && content.x >= tile.x, `${name}: ${JSON.stringify(content)}`)
  }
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
  await press('360')
  assert.equal((await stage.boundingBox()).width, 360)
})

test('a screen is shown in the theme and at the width that is chosen, and keeps what was typed', async (t) => {
  const page = await openPage(t, '/en/library/screen/login')
  const frame = page.frameLocator('[role=tabpanel] iframe')
  await frame.getByLabel('Email').fill('a@b.co')
  const background = () => frame.locator('html').evaluate((html) => getComputedStyle(html).getPropertyValue('--os-bg'))
  const dark = await background()
  await page.getByRole('button', { name: 'Light' }).click()
  await page.getByRole('button', { name: '360' }).click()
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
  assert.equal(await page.getByRole('tabpanel').locator('code').textContent(), '<StatusBadge status="blocked" />')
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

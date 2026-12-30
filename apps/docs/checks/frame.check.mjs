// The frame of every page: header, menus, side column, 404, in three languages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

const NARROW = { viewport: { width: 320, height: 640 }, hasTouch: true }
const PATHS = ['', '/docs', '/docs/foundations/colors', '/library', '/library/screen']
const LANGUAGES = { en: 'Docs', vi: 'Tài liệu', zh: '文档' }
const current = (page) => page.evaluate(() => document.activeElement.textContent || document.activeElement.getAttribute('aria-label'))

for (const [locale, docs] of Object.entries(LANGUAGES)) {
  for (const path of PATHS) {
    test(`${locale}${path || '/'}: language, heading, no axe violation, no sideways scroll at 320px`, async (t) => {
      const page = await openPage(t, `/${locale}${path}`)
      assert.equal(await page.locator('html').getAttribute('lang'), locale)
      assert.equal(await page.locator('h1').count(), 1)
      assert.equal(await page.getByRole('navigation', { name: /./ }).first().getByRole('link', { name: docs }).count(), 1)
      assert.deepEqual(await axeViolations(page), [])
      const narrow = await openPage(t, `/${locale}${path}`, NARROW)
      assert.equal(await scrollsSideways(narrow), false)
      assert.deepEqual(await axeViolations(narrow), [])
    })
  }

  test(`${locale}: an unknown address answers 404 in its language`, async (t) => {
    const page = await openPage(t, `/${locale}/nope`, { status: 404 })
    assert.equal(await page.locator('html').getAttribute('lang'), locale)
    assert.equal(await page.locator('h1').count(), 1)
    assert.deepEqual(await axeViolations(page), [])
  })
}

test('unknown files and slugs answer 404, and / goes to a language', async () => {
  for (const path of ['/nope.css', '/en/docs/nope', '/wp-login.php']) assert.equal((await fetch(`${url}${path}`)).status, 404, path)
  const response = await fetch(`${url}/`, { redirect: 'manual', headers: { 'accept-language': 'vi' } })
  assert.deepEqual([response.status, new URL(response.headers.get('location'), url).pathname], [307, '/vi'])
})

test('the site overrides the style of a component and leaves the others as they are', async (t) => {
  const page = await openPage(t, '/en')
  const style = (selector, name) => page.locator(selector).first().evaluate((element, name) => getComputedStyle(element)[name], name)
  // TopBar sets 16px and the site 32px on a wide screen; the buttons keep the 16px of the package.
  assert.equal(await style('header', 'paddingLeft'), '32px')
  assert.equal(await style('header', 'position'), 'sticky')
  assert.equal(await style('main a', 'paddingLeft'), '16px')
  assert.equal(await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].some((font) => font.family === 'Inter' && font.status === 'loaded') }), true)
})

// The narrowest screen with the section links in the header.
test('the header fits at 640px in every language', async (t) => {
  for (const locale of Object.keys(LANGUAGES)) {
    const page = await openPage(t, `/${locale}`, { viewport: { width: 640, height: 640 } })
    assert.equal(await scrollsSideways(page), false, locale)
    const heights = await page.locator('header a, header button').evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height))
    assert.ok(heights.every((height) => height <= 48), `${locale}: ${heights}`)
  }
})

test('the first Tab shows the skip link, and Enter goes to the content', async (t) => {
  const page = await openPage(t, '/en/docs')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  assert.ok((await skip.boundingBox()).y < 0)
  await page.keyboard.press('Tab')
  assert.ok((await skip.boundingBox()).y >= 0)
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'main')
})

test('language menu: by keyboard, to the same page, and the choice is kept', async (t) => {
  const page = await openPage(t, '/en/docs/foundations/colors')
  await page.getByRole('button', { name: 'Language' }).focus()
  await page.keyboard.press('Enter')
  const menu = page.getByRole('navigation', { name: 'Language' })
  assert.equal(await menu.getByRole('link', { name: 'English' }).getAttribute('aria-current'), 'true')
  await menu.getByRole('link', { name: 'Tiếng Việt' }).click()
  await page.waitForURL(`${url}/vi/docs/foundations/colors`)
  await page.getByRole('heading', { level: 1, name: 'Màu sắc' }).waitFor()
  assert.equal(await page.locator('#language-menu').isVisible(), false)
  const saved = (await page.context().cookies()).find(({ name }) => name === 'NEXT_LOCALE')
  // Not only until the browser closes, as next-intl alone would do.
  assert.ok(saved.value === 'vi' && saved.expires > Date.now() / 1000 + 300 * 86400, JSON.stringify(saved))
})

test('mobile menu: opens by keyboard, closes on Escape and after a choice', async (t) => {
  const page = await openPage(t, '/en', NARROW)
  const button = page.getByRole('button', { name: 'Menu' })
  const menu = page.locator('#site-menu')
  assert.equal(await menu.isVisible(), false)
  await button.focus()
  await page.keyboard.press('Enter')
  assert.equal(await menu.isVisible(), true)
  assert.deepEqual(await axeViolations(page), [])
  await page.keyboard.press('Escape')
  assert.equal(await menu.isVisible(), false)
  assert.equal(await current(page), 'Menu')
  await button.click()
  await menu.getByRole('link', { name: 'Library' }).click()
  await page.waitForURL(`${url}/en/library`)
  await page.getByRole('heading', { level: 1, name: 'Library' }).waitFor()
  assert.equal(await menu.isVisible(), false)
})

test('side column: always there on a wide screen, behind a button on a narrow one', async (t) => {
  const wide = await openPage(t, '/en/docs/foundations/colors')
  const nav = wide.getByRole('navigation', { name: 'Docs pages' })
  assert.equal(await nav.getByRole('link', { name: 'Colors' }).getAttribute('aria-current'), 'page')
  assert.equal(await wide.getByRole('button', { name: 'Docs pages' }).isVisible(), false)

  const page = await openPage(t, '/en/docs/foundations/colors', NARROW)
  const toggle = page.getByRole('button', { name: 'Docs pages' })
  const links = page.locator('#side-nav')
  assert.equal(await links.isVisible(), false)
  await toggle.click()
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
  await links.getByRole('link', { name: 'Typography' }).click()
  await page.waitForURL(`${url}/en/docs/foundations/typography`)
  await page.getByRole('heading', { level: 1, name: 'Typography' }).waitFor()
  assert.equal(await links.isVisible(), false)
})

test('a section is marked as current in the header', async (t) => {
  const page = await openPage(t, '/en/docs/foundations/colors')
  const header = page.getByRole('navigation', { name: 'Main' })
  assert.equal(await header.getByRole('link', { name: 'Docs' }).getAttribute('aria-current'), 'true')
  assert.equal(await header.getByRole('link', { name: 'Library' }).getAttribute('aria-current'), null)
})

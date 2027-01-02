// The frame of every page: header, menus, side column, the kinds of the library, 404, in three languages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, openPage, scrollsSideways, settled, url } from './site.mjs'

const NARROW = { viewport: { width: 320, height: 640 }, hasTouch: true }
const PATHS = ['', '/docs', '/docs/foundations/colors', '/docs/patterns/forms', '/library', '/library/screen', '/library/primitive/button']
const LANGUAGES = { en: 'Docs', vi: 'Tài liệu', zh: '文档' }
const current = (page) => page.evaluate(() => document.activeElement.textContent || document.activeElement.getAttribute('aria-label'))

for (const [locale, docs] of Object.entries(LANGUAGES)) {
  for (const path of PATHS) {
    test(`${locale}${path || '/'}: language, heading, no axe violation, no sideways scroll at 320px`, async (t) => {
      const page = await openPage(t, `/${locale}${path}`)
      assert.equal(await page.locator('html').getAttribute('lang'), locale)
      assert.equal(await page.locator('h1').count(), 1)
      assert.equal(await page.getByRole('navigation', { name: /./ }).first().getByRole('button', { name: docs }).count(), 1)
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
  const page = await openPage(t, '/en', { viewport: { width: 640, height: 800 } })
  const style = (selector, name) => page.locator(selector).first().evaluate((element, name) => getComputedStyle(element)[name], name)
  // Button sets 16px and the site 12px on a narrow screen; the other buttons keep the 16px of the package.
  assert.equal(await style('[popovertarget=theme-menu]', 'paddingLeft'), '12px')
  assert.equal(await style('header', 'position'), 'sticky')
  assert.equal(await style('main [data-head] a', 'paddingLeft'), '16px')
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

// They pass the focus on as soon as they get it, which axe cannot see. The keyboard test checks that it never stays there.
const GUARDS = ['[data-base-ui-focus-guard]']
const header = (page) => page.getByRole('navigation', { name: 'Main' })
const panel = (page, name) => page.getByRole('link', { name: { Library: /^Primitives/, Docs: /^Foundations/ }[name] }).and(page.locator('nav nav a, [data-side] a'))
const openPanel = (page) => page.locator('nav[aria-label=Main] button[aria-expanded=true]').allTextContents()

test('header menu: opens under the mouse, and a click just after that does not close it', async (t) => {
  const page = await openPage(t, '/en/docs')
  const library = header(page).getByRole('button', { name: 'Library' })
  await library.hover()
  await panel(page, 'Library').waitFor()
  await library.click()
  await page.waitForTimeout(300)
  assert.deepEqual(await openPanel(page), ['Library'])
  assert.deepEqual(await axeViolations(page, GUARDS), [])
  // To the other menu, and into its panel.
  await header(page).getByRole('button', { name: 'Docs' }).hover()
  await panel(page, 'Docs').waitFor()
  await settled(page)
  await panel(page, 'Docs').hover()
  await page.waitForTimeout(400)
  assert.deepEqual(await openPanel(page), ['Docs'])
  await page.mouse.move(900, 700)
  await panel(page, 'Docs').waitFor({ state: 'detached' })
})

test('header menu: the keyboard goes from the button into the rows and on to the next button, and Escape goes back', async (t) => {
  const page = await openPage(t, '/en')
  const library = header(page).getByRole('button', { name: 'Library' })
  await library.focus()
  await page.keyboard.press('Enter')
  await panel(page, 'Library').waitFor()
  await settled(page)
  for (const row of ['Primitives', 'Components', 'Screens', 'Illustrations', 'Motion']) {
    await page.keyboard.press('Tab')
    assert.ok((await current(page)).startsWith(row), `${row}: ${await current(page)}`)
  }
  await page.keyboard.press('Tab')
  assert.equal(await current(page), 'Docs')
  await page.keyboard.press('Shift+Tab')
  const backTo = await current(page)
  assert.ok(['Library', 'Motion'].some((name) => backTo.startsWith(name)), backTo)
  await library.focus()
  if (!(await openPanel(page)).length) await page.keyboard.press('Enter')
  await panel(page, 'Library').waitFor()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Escape')
  await panel(page, 'Library').waitFor({ state: 'detached' })
  assert.equal(await current(page), 'Library')
})

test('header menu: by touch, closed by a tap outside, by a choice and by the Back button', async (t) => {
  const page = await openPage(t, '/en', NARROW)
  const library = header(page).getByRole('button', { name: 'Library' })
  await library.tap()
  await panel(page, 'Library').waitFor()
  await settled(page)
  assert.deepEqual(await axeViolations(page, GUARDS), [])
  assert.equal(await scrollsSideways(page), false)
  await page.touchscreen.tap(160, 600)
  await panel(page, 'Library').waitFor({ state: 'detached' })
  await library.tap()
  await panel(page, 'Library').tap()
  await page.waitForURL(`${url}/en/library/primitive`)
  await page.getByRole('heading', { level: 1, name: 'Primitives' }).waitFor()
  await panel(page, 'Library').waitFor({ state: 'detached' })
  await library.tap()
  await panel(page, 'Library').waitFor()
  await page.goBack()
  await page.waitForURL(`${url}/en`)
  await panel(page, 'Library').waitFor({ state: 'detached' })
})

test('without a script the pages, the languages and the look of the header are still there', async (t) => {
  const page = await openPage(t, '/en', { javaScriptEnabled: false, viewport: { width: 320, height: 640 } })
  for (const name of ['Library', 'Docs', 'Changelog', 'GitHub', 'Tiếng Việt']) assert.equal(await page.locator('footer').getByRole('link', { name }).isVisible(), true, name)
  // No frames to wait for here: requestAnimationFrame never answers without scripts.
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
})

test('docs column: the group of the page is open, the others open by hand and stay so after a reload', async (t) => {
  const page = await openPage(t, '/en/docs/foundations/colors')
  const nav = page.getByRole('navigation', { name: 'Docs pages' })
  const group = (name) => nav.getByRole('button', { name })
  assert.equal(await nav.getByRole('link', { name: 'Colors' }).getAttribute('aria-current'), 'page')
  assert.equal(await page.getByRole('button', { name: 'Docs pages' }).isVisible(), false)
  assert.deepEqual([await group('Foundation').getAttribute('aria-expanded'), await group('Guidelines').getAttribute('aria-expanded')], ['true', 'false'])
  assert.equal(await nav.getByRole('link', { name: 'Best practices' }).isVisible(), false)
  await group('Guidelines').focus()
  await page.keyboard.press('Enter')
  await nav.getByRole('link', { name: 'Best practices' }).waitFor()
  await group('Foundation').click()
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal(await group('Guidelines').getAttribute('aria-expanded'), 'true')
  assert.equal(await group('Foundation').getAttribute('aria-expanded'), 'true') // the reader is in it
  await nav.getByRole('link', { name: 'Best practices' }).click()
  await page.waitForURL(`${url}/en/docs/guidelines/best-practices`)
  // The page of an item is in the same column. The page itself stays at its top.
  await page.goto(`${url}/en/library/primitive/tooltip`, { waitUntil: 'networkidle' })
  assert.deepEqual(await nav.locator('[aria-current]').evaluateAll((links) => links.map((link) => [link.getAttribute('href'), link.getAttribute('aria-current')])), [['/en/library/primitive/tooltip', 'page']])
  assert.equal(await nav.getByRole('link', { name: 'Tooltip' }).evaluate((link) => link.getBoundingClientRect().bottom <= innerHeight), true)
  assert.equal(await page.evaluate(() => scrollY), 0)
})

test('docs on a narrow screen: the pages open from a bar, and a link, Escape and Back close them', async (t) => {
  const page = await openPage(t, '/en/docs/foundations/colors', NARROW)
  const toggle = page.getByRole('button', { name: 'Docs pages' })
  const links = page.locator('#side-nav')
  assert.match(await page.locator('#docs-bar').innerText(), /Foundation \/ Colors/)
  assert.equal(await links.isVisible(), false)
  await toggle.click()
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
  await settled(page)
  assert.deepEqual(await axeViolations(page), [])
  assert.equal(await scrollsSideways(page), false)
  await page.keyboard.press('Escape')
  await links.waitFor({ state: 'hidden' })
  assert.match(await current(page), /^Docs pages/)
  await toggle.click()
  await links.getByRole('link', { name: 'Typography' }).click()
  await page.waitForURL(`${url}/en/docs/foundations/typography`)
  await page.getByRole('heading', { level: 1, name: 'Typography' }).waitFor()
  await links.waitFor({ state: 'hidden' })
  await toggle.click()
  await links.getByRole('link', { name: 'Typography' }).waitFor()
  await page.goBack()
  await page.getByRole('heading', { level: 1, name: 'Colors' }).waitFor()
  await links.waitFor({ state: 'hidden' })
})

test('library kinds: links with the open one marked, by keyboard, with the bar in view and the list at its top', async (t) => {
  const page = await openPage(t, '/en/library')
  const kinds = page.getByRole('navigation', { name: 'Kind' })
  const marked = () => kinds.locator('[aria-current=page]').allTextContents()
  assert.match((await marked()).join(), /^All items/)
  await page.mouse.wheel(0, 1500)
  await page.waitForFunction(() => scrollY > 1000)
  assert.equal(await kinds.evaluate((nav) => nav.getBoundingClientRect().top < 120), true)
  await kinds.getByRole('link', { name: /^Primitives/ }).focus()
  await page.keyboard.press('Enter')
  await page.waitForURL(`${url}/en/library/primitive`)
  await page.getByRole('heading', { level: 1, name: 'Primitives' }).waitFor()
  // Not settled(): a preview can have an animation that never ends.
  await page.waitForFunction(() => !document.querySelector('[data-item][style*=view-transition]'))
  assert.match((await marked()).join(), /^Primitives/)
  assert.match(await current(page), /^Primitives/)
  const [bar, card] = await page.evaluate(() => ['#library-deck', 'main [data-item]'].map((selector) => document.querySelector(selector).getBoundingClientRect()).map(({ top, bottom }) => ({ top, bottom })))
  assert.ok(card.top >= bar.bottom, JSON.stringify([bar, card]))
  // A link of the header starts at the top of the page.
  await header(page).getByRole('button', { name: 'Library' }).click()
  await panel(page, 'Library').waitFor()
  const screens = page.getByRole('link', { name: /^Screens/ }).and(page.locator('nav nav a, [data-side] a'))
  // While the panel opens, click() scrolls the page to reach the link.
  await page.waitForFunction((link) => !document.getAnimations().some(({ effect }) => effect.target.contains(link)), await screens.elementHandle())
  await screens.click()
  await page.waitForURL(`${url}/en/library/screen`)
  await page.waitForFunction(() => scrollY === 0)
})

test('a section is marked as current in the header', async (t) => {
  const page = await openPage(t, '/en/docs/foundations/colors')
  assert.equal(await header(page).getByRole('button', { name: 'Docs' }).getAttribute('aria-current'), 'true')
  assert.equal(await header(page).getByRole('button', { name: 'Library' }).getAttribute('aria-current'), null)
})

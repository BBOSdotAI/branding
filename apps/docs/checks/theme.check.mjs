// The theme of the site: chosen, followed from the system, kept, and set before the first paint.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ACCENT_COLORS, accentCode } from '../lib/accents.ts'
import { axeViolations, openPage, scrollsSideways, settled, url } from './site.mjs'

const themeOf = (page) => page.evaluate(() => document.documentElement.dataset.theme)
/** The page changes in the next frame, as a circle. */
const turns = (page, theme) => page.waitForFunction((theme) => document.documentElement.dataset.theme === theme, theme)
const background = (page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor)
const choose = async (page, name) => {
  if (!await page.locator('#theme-menu').isVisible()) await page.getByRole('button', { name: 'Theme' }).click()
  await page.locator('#theme-menu').getByRole('button', { name, exact: true }).click()
}

test('without a choice the site follows the system, also while it is open', async (t) => {
  const page = await openPage(t, '/en', { colorScheme: 'light' })
  assert.equal(await themeOf(page), 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await turns(page, 'dark')
})

test('a chosen theme is there before the first paint of the next page, and after a change of language', async (t) => {
  const page = await openPage(t, '/en/docs', { colorScheme: 'dark' })
  await choose(page, 'Light')
  await turns(page, 'light')
  const white = await background(page)
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      if (!document.body) return
      window.themeAtBody = document.documentElement.dataset.theme
      observer.disconnect()
    }).observe(document, { childList: true, subtree: true })
  })
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal(await page.evaluate(() => window.themeAtBody), 'light')
  assert.equal(await background(page), white)
  await page.getByRole('button', { name: 'Language' }).click()
  await page.locator('#language-menu').getByRole('link', { name: 'Tiếng Việt' }).click()
  await page.getByRole('heading', { level: 1, name: 'Tài liệu' }).waitFor()
  assert.equal(await themeOf(page), 'light')
  await page.goto(`${url}/en/docs`, { waitUntil: 'networkidle' })
  await choose(page, 'System')
  await turns(page, 'dark')
})

test('a preview follows the site until it gets a theme of its own', async (t) => {
  const page = await openPage(t, '/en/library/screen/login', { colorScheme: 'dark' })
  const frame = page.frameLocator('[role=tabpanel] iframe').locator('html')
  const inFrame = (theme) => page.waitForFunction((theme) => document.querySelector('[role=tabpanel] iframe').contentDocument.documentElement.dataset.theme === theme, theme)
  await inFrame('dark')
  await choose(page, 'Light')
  await page.keyboard.press('Escape')
  await inFrame('light')
  await page.getByRole('tabpanel').getByRole('button', { name: 'Dark' }).click()
  await inFrame('dark')
  assert.equal(await themeOf(page), 'light')
  assert.equal(await frame.count(), 1)
})

const accentOf = (target) => target.evaluate((element) => getComputedStyle(element).getPropertyValue('--os-accent'))
const rgb = (hex) => `rgb(${hex.match(/[\da-f]{2}/g).map((pair) => parseInt(pair, 16)).join(', ')})`

test('a chosen accent is there before the first paint, in other tabs and in the previews, and mono takes it away', async (t) => {
  const page = await openPage(t, '/en/library/screen/login')
  const other = await page.context().newPage()
  await other.goto(`${url}/en`, { waitUntil: 'networkidle' })
  const frame = page.frameLocator('[role=tabpanel] iframe').locator('html')
  const root = page.locator('html')
  await page.getByRole('tabpanel').getByRole('button', { name: 'Light' }).click()
  await choose(page, 'Violet')
  await settled(page)
  assert.equal(await accentOf(root), rgb(ACCENT_COLORS.violet.dark))
  await other.waitForFunction(() => document.documentElement.dataset.accent === 'violet')
  // The preview keeps the theme that it was given, in the accent of that theme.
  await page.waitForFunction(() => document.querySelector('[role=tabpanel] iframe').contentDocument.documentElement.dataset.accent === 'violet')
  assert.equal(await frame.getAttribute('data-theme'), 'light')
  assert.equal(await accentOf(frame), ACCENT_COLORS.violet.light)

  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      if (!document.body) return
      window.accentAtBody = document.documentElement.dataset.accent
      observer.disconnect()
    }).observe(document, { childList: true, subtree: true })
  })
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal(await page.evaluate(() => window.accentAtBody), 'violet')
  assert.equal(await page.locator('#theme-menu').getByRole('button', { name: 'Violet', includeHidden: true }).getAttribute('aria-pressed'), 'true')
  await choose(page, 'Mono')
  assert.equal(await root.getAttribute('data-accent'), null)
  assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), ['docs-nav']) // the column of the docs, and no accent
})

test('an unknown accent in the storage is mono, and the accent stays after a change of language', async (t) => {
  const page = await openPage(t, '/en/docs')
  await page.evaluate(() => localStorage.setItem('accent', 'constructor'))
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal(await page.locator('html').getAttribute('data-accent'), null)
  await choose(page, 'Teal')
  await page.keyboard.press('Escape')
  await page.locator('footer').getByRole('link', { name: '中文' }).click()
  await page.getByRole('heading', { level: 1, name: '文档' }).waitFor()
  assert.equal(await page.locator('html').getAttribute('data-accent'), 'teal')
})

test('Copy theme gives the CSS of the accent that is chosen', async (t) => {
  const page = await openPage(t, '/en/docs', { permissions: ['clipboard-read', 'clipboard-write'] })
  for (const accent of ['mono', 'orange']) {
    if (accent !== 'mono') await choose(page, 'Orange')
    else await page.getByRole('button', { name: 'Theme' }).click()
    await page.locator('#theme-menu').getByRole('button', { name: 'Copy theme' }).click()
    await page.locator('#theme-menu').getByRole('button', { name: 'Copied' }).waitFor()
    assert.equal((await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', ''), accentCode(accent))
    await page.locator('#theme-menu').getByRole('button', { name: 'Copy theme' }).waitFor()
  }
})

test('a new theme opens as a circle, and at once with reduced motion or when nothing changes', async (t) => {
  for (const [reducedMotion, name, wipes] of [['no-preference', 'Light', 1], ['no-preference', 'Dark', 0], ['reduce', 'Light', 0]]) {
    const page = await openPage(t, '/en/docs', { reducedMotion })
    await page.evaluate(() => {
      window.wipes = 0
      const start = document.startViewTransition.bind(document)
      document.startViewTransition = (change) => { window.wipes++; return start(change) }
    })
    await choose(page, name)
    await turns(page, name.toLowerCase())
    assert.equal(await page.evaluate(() => window.wipes), wipes, `${name}, ${reducedMotion}`)
    if (reducedMotion === 'reduce') assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  }
})

test('every kind of page passes in light and in each accent', async (t) => {
  const paths = ['/en', '/vi/library', '/zh/docs/foundations/colors', '/en/docs/theming/css-variables', '/en/library/component/approval-card', '/en/library/screen/task-dashboard', '/en/changelog']
  await Promise.all(paths.map(async (path) => {
    const page = await openPage(t, path, { colorScheme: 'light' })
    assert.deepEqual(await axeViolations(page), [], path)
    for (const theme of ['Light', 'Dark']) {
      for (const accent of Object.keys(ACCENT_COLORS)) {
        await page.evaluate(([theme, accent]) => Object.assign(document.documentElement.dataset, { theme, accent }), [theme.toLowerCase(), accent])
        await settled(page)
        assert.deepEqual(await axeViolations(page), [], `${path} ${theme} ${accent}`)
      }
    }
  }))
})

test('on a phone the choice is in the header, and its panel fits the screen', async (t) => {
  for (const locale of ['en', 'vi', 'zh']) {
    const phone = await openPage(t, `/${locale}/docs`, { viewport: { width: 320, height: 640 }, hasTouch: true, colorScheme: 'dark' })
    await phone.locator('[popovertarget=theme-menu]').tap()
    const menu = phone.locator('#theme-menu')
    await settled(phone)
    const box = await menu.boundingBox()
    assert.ok(box.x >= 0 && box.x + box.width <= 320 && box.y >= 44, JSON.stringify(box))
    assert.deepEqual(await axeViolations(phone), [])
    await menu.getByRole('button').first().tap()
    await turns(phone, 'light')
    assert.equal(await scrollsSideways(phone), false)
  }
})

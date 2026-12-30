// The theme of the site: chosen, followed from the system, kept, and set before the first paint.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

const themeOf = (page) => page.evaluate(() => document.documentElement.dataset.theme)
const background = (page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor)
const choose = async (page, name) => {
  if (!await page.locator('#theme-menu').isVisible()) await page.getByRole('button', { name: 'Theme' }).click()
  await page.locator('#theme-menu').getByRole('button', { name, exact: true }).click()
}

test('without a choice the site follows the system, also while it is open', async (t) => {
  const page = await openPage(t, '/en', { colorScheme: 'light' })
  assert.equal(await themeOf(page), 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark')
})

test('a chosen theme is there before the first paint of the next page, and after a change of language', async (t) => {
  const page = await openPage(t, '/en/docs', { colorScheme: 'dark' })
  await choose(page, 'Light')
  assert.equal(await themeOf(page), 'light')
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
  await page.getByRole('link', { name: 'Tiếng Việt' }).click()
  await page.getByRole('heading', { level: 1, name: 'Tài liệu' }).waitFor()
  assert.equal(await themeOf(page), 'light')
  await page.goto(`${url}/en/docs`, { waitUntil: 'networkidle' })
  await choose(page, 'System')
  assert.equal(await themeOf(page), 'dark')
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

test('every kind of page passes in light, and on a phone the choice is in the menu', async (t) => {
  for (const path of ['/en', '/vi/library', '/zh/docs/foundations/colors', '/en/docs/tokens/css-variables', '/en/library/component/approval-card', '/en/library/screen/task-dashboard', '/en/changelog']) {
    const page = await openPage(t, path, { colorScheme: 'light' })
    assert.deepEqual(await axeViolations(page), [], path)
  }
  const phone = await openPage(t, '/en', { viewport: { width: 320, height: 640 }, hasTouch: true, colorScheme: 'dark' })
  await phone.getByRole('button', { name: 'Menu' }).click()
  await phone.locator('#site-menu').getByRole('button', { name: 'Light', exact: true }).click()
  assert.equal(await themeOf(phone), 'light')
  assert.equal(await scrollsSideways(phone), false)
  assert.deepEqual(await axeViolations(phone), [])
})

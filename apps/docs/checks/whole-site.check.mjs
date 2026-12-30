// Every address of the sitemap, and what a live site answers beside its pages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DOC_PAGES } from '../lib/docs-pages.ts'
import { byKind, ITEMS } from '../lib/resources.ts'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

const LOCALES = ['en', 'vi', 'zh']
const PAGES = 2 + DOC_PAGES.length + 1 + byKind().length + ITEMS.length + 1 // home, the docs and their pages, the library, its kinds and its items, the changelog
const sitemap = async () => [...(await (await fetch(`${url}/sitemap.xml`)).text()).matchAll(/<loc>https:\/\/branding\.88os\.ai([^<]*)<\/loc>/g)].map(([, path]) => path)

for (const locale of LOCALES) {
  test(`${locale}: every page of the sitemap answers 200, names its languages, has no axe violation and fits 320px`, async (t) => {
    const paths = (await sitemap()).filter((path) => path === `/${locale}` || path.startsWith(`/${locale}/`))
    assert.equal(paths.length, PAGES)
    const page = await openPage(t, `/${locale}`)
    for (const path of paths) {
      await page.setViewportSize({ width: 1280, height: 800 })
      const response = await page.goto(`${url}${path}`, { waitUntil: 'networkidle' })
      assert.equal(response.status(), 200, path)
      assert.equal(await page.locator('html').getAttribute('lang'), locale, path)
      assert.equal(await page.locator('h1').count(), 1, path)
      assert.ok((await page.locator('main').innerText()).length > 100, `${path}: empty`)
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), `https://branding.88os.ai${path}`)
      assert.equal(await page.locator('link[rel=alternate][hreflang]').count(), LOCALES.length + 1, path)
      assert.deepEqual(await axeViolations(page), [], path)
      await page.setViewportSize({ width: 320, height: 640 })
      assert.equal(await scrollsSideways(page), false, `${path} at 320px`)
    }
  })
}

test('headers, robots, sitemap and the social image', async (t) => {
  const { headers } = await fetch(`${url}/en`)
  assert.deepEqual(['x-content-type-options', 'x-frame-options', 'referrer-policy', 'x-powered-by'].map((name) => headers.get(name)), ['nosniff', 'SAMEORIGIN', 'strict-origin-when-cross-origin', null])
  assert.doesNotMatch(headers.get('link') ?? '', /hreflang/) // the pages name their languages, not a header built from the request
  assert.match(await (await fetch(`${url}/robots.txt`)).text(), /Sitemap: https:\/\/branding\.88os\.ai\/sitemap\.xml/)
  assert.equal((await sitemap()).length, PAGES * LOCALES.length)
  const page = await openPage(t, '/vi/library/primitive/button')
  const image = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'))
  assert.equal(image.origin, 'https://branding.88os.ai')
  const served = await fetch(`${url}${image.pathname}${image.search}`)
  assert.deepEqual([served.status, served.headers.get('content-type')], [200, 'image/png'])
  assert.equal(await page.locator('meta[name="twitter:card"]').getAttribute('content'), 'summary_large_image')
})

test('home: an approval can be answered, also by keyboard, in the language of the page', async (t) => {
  const page = await openPage(t, '/vi')
  await page.getByRole('button', { name: 'Từ chối' }).focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('textbox').fill('Chưa đúng số liệu.')
  await dialog.getByRole('button', { name: 'Từ chối' }).press('Enter')
  await page.getByText('Đã từ chối').waitFor()
  assert.equal(await page.getByText('Chưa đúng số liệu.').isVisible(), true)
  await page.reload({ waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Duyệt' }).click()
  await page.getByText('Đã duyệt').waitFor()
  assert.equal(await page.getByRole('button', { name: 'Duyệt' }).count(), 0)
  // The run goes on: Publish Agent finishes, in the diagram and in the list of steps.
  await page.getByRole('log').getByRole('listitem').last().getByText('Xong', { exact: true }).waitFor()
  assert.deepEqual(await axeViolations(page), [])
})

test('home: the dots move, and with reduced motion nothing does', async (t) => {
  const still = async (reducedMotion) => {
    const page = await openPage(t, '/en', { reducedMotion })
    const canvas = page.locator('main canvas')
    const first = await canvas.screenshot()
    await page.waitForTimeout(400)
    const running = await page.evaluate(() => document.getAnimations().filter(({ playState }) => playState === 'running').length)
    const faded = await page.locator('main *').evaluateAll((elements) => elements.filter((element) => getComputedStyle(element).opacity === '0').length)
    return { same: first.equals(await canvas.screenshot()), running, faded }
  }
  assert.equal((await still('no-preference')).same, false)
  assert.deepEqual(await still('reduce'), { same: true, running: 0, faded: 0 })
})

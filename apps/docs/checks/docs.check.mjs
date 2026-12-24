// The docs pages in three languages, and the two files an AI reads.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DOC_PAGES, docPath } from '../lib/docs-pages.ts'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

for (const locale of ['en', 'vi', 'zh']) {
  test(`${locale}: every docs page has content, no axe violation and no sideways scroll at 320px`, async (t) => {
    const page = await openPage(t, `/${locale}/docs`)
    for (const { slug } of DOC_PAGES) {
      await page.setViewportSize({ width: 1280, height: 800 })
      const response = await page.goto(`${url}/${locale}${docPath(slug)}`, { waitUntil: 'networkidle' })
      assert.equal(response.status(), 200, slug)
      assert.equal(await page.locator('h1').count(), 1, slug)
      assert.ok((await page.locator('main').innerText()).length > 200, `${slug}: empty`)
      assert.deepEqual(await axeViolations(page), [], slug)
      await page.setViewportSize({ width: 320, height: 640 })
      assert.equal(await scrollsSideways(page), false, `${slug} at 320px`)
    }
  })
}

test('the start page says the package is not published and shows no install command', async (t) => {
  const page = await openPage(t, '/en/docs')
  const text = await page.locator('main').innerText()
  assert.match(text, /not on npm yet/)
  assert.doesNotMatch(text, /npm (i|install|add)|pnpm add|yarn add|npx /)
  assert.match(text, /import '@88os\/core\/styles\.css'/)
})

test('DESIGN.md and llms.txt are served as text, and the button copies DESIGN.md', async (t) => {
  for (const [path, start] of [['/DESIGN.md', '# 88OS\n'], ['/llms.txt', '# 88OS\n']]) {
    const response = await fetch(`${url}${path}`)
    assert.equal(response.status, 200, path)
    assert.match(response.headers.get('content-type'), /^text\/(markdown|plain); charset=utf-8$/i, path)
    assert.ok((await response.text()).startsWith(start), path)
  }
  const page = await openPage(t, '/vi/docs/colors', { permissions: ['clipboard-read', 'clipboard-write'] })
  const box = page.getByRole('complementary', { name: 'Dành cho AI' })
  assert.equal(await box.getByRole('link', { name: 'Mở DESIGN.md' }).getAttribute('href'), '/DESIGN.md')
  await box.getByRole('button', { name: 'Chép DESIGN.md' }).click()
  await box.getByRole('button', { name: 'Đã chép' }).waitFor()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  assert.match(copied, /^# 88OS[\s\S]+### Workflow/)
})

test('particle modes change by keyboard', async (t) => {
  const page = await openPage(t, '/en/docs/motion-micro-interaction')
  const modes = page.getByRole('group', { name: 'Particle mode' })
  assert.equal(await modes.getByRole('button', { name: 'sphere' }).getAttribute('aria-pressed'), 'true')
  await modes.getByRole('button', { name: 'orbit' }).focus()
  await page.keyboard.press('Enter')
  assert.equal(await modes.getByRole('button', { name: 'orbit' }).getAttribute('aria-pressed'), 'true')
  assert.equal(await modes.getByRole('button', { name: 'sphere' }).getAttribute('aria-pressed'), 'false')
})

test('icons and tokens come from their sources', async (t) => {
  const icons = await openPage(t, '/zh/docs/icons')
  assert.equal(await icons.locator('tbody tr svg').count(), await icons.locator('tbody tr').count())
  assert.ok(await icons.locator('tbody tr').count() >= 20)
  const tokens = await openPage(t, '/en/docs/tokens', { permissions: ['clipboard-read', 'clipboard-write'] })
  await tokens.getByRole('button', { name: 'Copy: --os-bg', exact: true }).click()
  await tokens.getByRole('button', { name: 'Copied: --os-bg' }).waitFor()
  assert.equal(await tokens.evaluate(() => navigator.clipboard.readText()), 'var(--os-bg)')
})

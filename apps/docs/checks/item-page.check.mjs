// The page of one item, which the docs and the library share: its parts, its install tabs and its text for an AI.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DOC_PAGES, docHref } from '../lib/docs-pages.ts'
import { ITEMS, itemPath } from '../lib/resources.ts'
import { openPage, url } from './site.mjs'

const LOCALES = ['en', 'vi', 'zh']
const COMPONENT = ['preview', 'install', 'props', 'usage', 'accessibility', 'related']

test('every item has its parts, under the same ids in every language, and the contents lead to them', async () => {
  for (const item of ITEMS) {
    const [en, ...others] = await Promise.all(LOCALES.map(async (locale) => (await fetch(`${url}/${locale}${itemPath(item)}`)).text()))
    const ids = (html) => [...html.matchAll(/<h2[^>]* id="([^"]+)"|<div id="(preview)"/g)].map(([, heading, stage]) => heading ?? stage)
    const needed = item.entry ? COMPONENT : ['preview', 'install', 'related']
    for (const id of needed) assert.ok(ids(en).includes(id), `${item.slug}: no #${id}`)
    for (const id of ids(en)) assert.ok(en.includes(`href="#${id}"`), `${item.slug}: #${id} is not in the contents`)
    for (const html of others) assert.deepEqual(ids(html), ids(en), item.slug)
  }
})

test('the package manager is chosen once for every command, and kept', async (t) => {
  const page = await openPage(t, '/en/library/primitive/button')
  const command = page.locator('section:has(#install)').locator('pre code').first()
  assert.equal(await command.textContent(), 'npm install @88os/core')
  await page.getByRole('tab', { name: 'npm', exact: true }).focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await page.getByText('pnpm add @88os/core', { exact: true }).waitFor()
  await page.goto(`${url}/en/docs/getting-started/installation`, { waitUntil: 'networkidle' })
  await page.getByText('pnpm add @88os/core', { exact: true }).waitFor()
  await page.goto(`${url}/en/library/screen/login`, { waitUntil: 'networkidle' })
  await page.getByText('pnpm dlx @88os/cli add login', { exact: true }).waitFor()
})

test('every docs page and item is there as Markdown, and the button copies it in the language of the page', async (t) => {
  const paths = [...DOC_PAGES.map(({ path }) => docHref(path)), ...ITEMS.map(itemPath)]
  for (const locale of LOCALES) {
    await Promise.all(paths.map(async (path) => {
      const response = await fetch(`${url}/${locale}/markdown${path}`)
      assert.deepEqual([response.status, response.headers.get('content-type')], [200, 'text/markdown; charset=utf-8'], path)
      assert.match(await response.text(), /^# .+\n\n.+\n\n[\s\S]{100}/, path)
    }))
  }
  assert.equal((await fetch(`${url}/en/markdown/docs/nope`)).status, 404)
  const page = await openPage(t, '/vi/library/primitive/dialog', { permissions: ['clipboard-read', 'clipboard-write'] })
  await page.getByRole('button', { name: 'Chép trang cho AI' }).click()
  await page.getByRole('button', { name: 'Đã chép' }).waitFor()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  assert.match(copied, /^# Dialog[\s\S]+npm install @88os\/core[\s\S]+\| Tên \| Kiểu \|/)
})

test('reset puts the props, the theme and the width of a preview back', async (t) => {
  const page = await openPage(t, '/en/library/primitive/button')
  const stage = page.locator('[data-playground]')
  const before = await stage.innerHTML()
  await page.getByRole('group', { name: 'variant' }).getByRole('button', { name: 'danger' }).click()
  await page.getByRole('button', { name: '360px' }).click()
  await page.getByRole('button', { name: 'Light', exact: true }).click()
  assert.notEqual(await stage.innerHTML(), before)
  await page.getByRole('button', { name: 'Reset' }).click()
  assert.equal(await stage.innerHTML(), before)
  for (const [name, pressed] of [['Full', 'true'], ['360px', 'false'], ['Dark', 'true']]) assert.equal(await page.getByRole('button', { name, exact: true }).getAttribute('aria-pressed'), pressed, name)
})

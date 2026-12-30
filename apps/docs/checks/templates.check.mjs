// The library page and the preview of everything that is copied, in three languages.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { FRAMES, ITEMS, itemId } from '../lib/resources.ts'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'
import { strings, untranslated } from './translations.mjs'

const LOCALES = ['en', 'vi', 'zh']
// Names, ids, addresses and terms that stay English in every language.
const ENGLISH = [/^(Research|Lookup|Review|Content|Publish|Sales|Cleanup|Design) Agent$/, /^(88OS|Agent|AgentOS|Task OS|MCP Sync Server|CPU|ID|UTC|Telegram|Google|Email|Sprint \d+)$/, /* Chinese writes US dollars as English does */ /^(< )?US\$[\d.,]+$/, /^Cloud Computer 0\d$/, /^TASK-0\d+$/, /^@\w+/, /^Asia\/\w+$/, /* the brand line, on one or two lines */ /^(Intelligence( in Motion)?|in Motion)$/]

for (const item of ITEMS.filter(({ doc }) => doc.delivery === 'copy')) {
  const { slug: name, doc } = item
  const id = itemId(item)
  const size = FRAMES[id]?.size
  test(`${id}: the page has the command, the live preview and the code`, async (t) => {
    const page = await openPage(t, `/en/library/${id}`)
    assert.equal(await page.locator('main pre code').first().textContent(), `npx @88os/cli add ${name}`)
    await page.getByRole('tab', { name: 'Code' }).click()
    const codes = await page.getByRole('tabpanel').locator('pre code').allTextContents()
    for (const [index, file] of [`${name}.tsx`, `${name}.css`].entries()) {
      assert.equal(codes[index], readFileSync(new URL(`../../../packages/cli/resources/${doc.kind}s/${name}/${file}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n').trimEnd())
    }
    await page.getByRole('tab', { name: 'Preview' }).click()
    assert.equal(await page.locator('[role=tabpanel] iframe').getAttribute('src'), `/en/preview/${id}`)
    await page.frameLocator('[role=tabpanel] iframe').locator('main').first().waitFor()
    if (!size) return
    // The whole picture, scaled into its box.
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 800 })
      await page.waitForTimeout(200)
      const [box, frame] = [await page.locator('[role=tabpanel] iframe').locator('..').boundingBox(), await page.locator('[role=tabpanel] iframe').boundingBox()]
      // The border of the box is in its size.
      assert.ok(Math.abs(frame.width - box.width) <= 3 && Math.abs(frame.height - box.height) <= 3, `${width}: ${frame.width}x${frame.height} in ${box.width}x${box.height}`)
      assert.ok(Math.abs(frame.width / frame.height - size.width / size.height) < 0.01)
    }
  })

  test(`${id}: the preview stands alone, in three languages, with no English left`, async (t) => {
    const shown = {}
    for (const locale of LOCALES) {
      const page = await openPage(t, `/${locale}/preview/${id}`, size ? { viewport: size } : {})
      assert.equal(await page.locator('html').getAttribute('lang'), locale)
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'noindex')
      assert.equal(await page.locator('main').count(), 1)
      assert.equal(await page.locator('h1').count(), 1)
      assert.equal(await page.getByRole('link', { name: /Skip to content|Bỏ qua|跳到/ }).count(), 0)
      assert.deepEqual(await axeViolations(page), [], locale)
      shown[locale] = await strings(page.locator('body'))
      if (size) continue
      await page.setViewportSize({ width: 320, height: 640 })
      assert.equal(await scrollsSideways(page), false, `${locale} at 320px`)
    }
    for (const locale of ['vi', 'zh']) assert.deepEqual(untranslated(shown.en, shown[locale], ENGLISH), [], locale)
  })
}

test('the Mini App preview does not load anything from another site', async (t) => {
  const page = await openPage(t, '/en')
  const outside = []
  page.on('request', (request) => { if (!request.url().startsWith(url)) outside.push(request.url()) })
  await page.goto(`${url}/en/preview/screen/telegram-mini-app`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  assert.deepEqual(outside, [])
})

test('previews are not in the sitemap, and an item that does not exist answers 404', async () => {
  assert.doesNotMatch(await (await fetch(`${url}/sitemap.xml`)).text(), /\/preview\//)
  for (const path of ['/en/library/screen/nope', '/en/library/nope', '/en/library/primitive/kanban-board', '/vi/preview/screen/nope']) assert.equal((await fetch(`${url}${path}`)).status, 404, path)
})

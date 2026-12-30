// The list of templates, the page of each one and its preview, in three languages.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { RESOURCES } from '../../../packages/cli/resources/index.ts'
import { FIXED_SIZES, TEMPLATE_NAMES } from '../lib/templates.ts'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'
import { strings, untranslated } from './translations.mjs'

const LOCALES = ['en', 'vi', 'zh']
// Names, ids, addresses and terms that stay English in every language.
const ENGLISH = [/^(Research|Lookup|Review|Content|Publish|Sales|Cleanup|Design) Agent$/, /^(88OS|Agent|AgentOS|Task OS|MCP Sync Server|CPU|ID|UTC|Telegram|Google|Email|Sprint \d+)$/, /* Chinese writes US dollars as English does */ /^(< )?US\$[\d.,]+$/, /^Cloud Computer 0\d$/, /^TASK-0\d+$/, /^@\w+/, /^Asia\/\w+$/, /* the brand line, on one or two lines */ /^(Intelligence( in Motion)?|in Motion)$/]

for (const locale of LOCALES) {
  test(`${locale}/templates: every template is listed`, async (t) => {
    const page = await openPage(t, `/${locale}/templates`)
    assert.equal(await page.locator('main li a').count(), TEMPLATE_NAMES.length)
    await page.locator('main li a').first().click()
    await page.waitForURL(`${url}/${locale}/templates/${TEMPLATE_NAMES[0]}`)
  })
}

for (const name of TEMPLATE_NAMES) {
  test(`${name}: the page has the command, the live preview and the code`, async (t) => {
    const page = await openPage(t, `/en/templates/${name}`)
    const codes = await page.locator('main pre code').allTextContents()
    assert.equal(codes[0], `npx @88os/cli add ${name}`)
    for (const [index, file] of [`${name}.tsx`, `${name}.css`].entries()) {
      assert.equal(codes[index + 1], readFileSync(new URL(`../../../packages/cli/resources/${RESOURCES[name].kind}s/${name}/${file}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n').trimEnd())
    }
    assert.equal(await page.locator('main iframe').getAttribute('src'), `/en/preview/${name}`)
    await page.frameLocator('main iframe').locator('main').first().waitFor()
    const size = FIXED_SIZES[name]
    if (!size) return
    // The whole picture, scaled into its box.
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 800 })
      await page.waitForTimeout(200)
      const [box, frame] = [await page.locator('main iframe').locator('..').boundingBox(), await page.locator('main iframe').boundingBox()]
      // The border of the box is in its size.
      assert.ok(Math.abs(frame.width - box.width) <= 3 && Math.abs(frame.height - box.height) <= 3, `${width}: ${frame.width}x${frame.height} in ${box.width}x${box.height}`)
      assert.ok(Math.abs(frame.width / frame.height - size.width / size.height) < 0.01)
    }
  })

  test(`${name}: the preview stands alone, in three languages, with no English left`, async (t) => {
    const shown = {}
    for (const locale of LOCALES) {
      const size = FIXED_SIZES[name]
      const page = await openPage(t, `/${locale}/preview/${name}`, size ? { viewport: size } : {})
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
  await page.goto(`${url}/en/preview/telegram-mini-app`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  assert.deepEqual(outside, [])
})

test('previews are not in the sitemap, and a template that does not exist answers 404', async () => {
  assert.doesNotMatch(await (await fetch(`${url}/sitemap.xml`)).text(), /\/preview\//)
  for (const path of ['/en/templates/nope', '/vi/preview/nope']) assert.equal((await fetch(`${url}${path}`)).status, 404, path)
})

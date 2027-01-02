// What the docs pages do, and the two files an AI reads.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DOC_PAGES, docHref } from '../lib/docs-pages.ts'
import { openPage, url } from './site.mjs'

const LOCALES = ['en', 'vi', 'zh']

test('what a page includes is on it, under the name of its file', async (t) => {
  const page = await openPage(t, '/en/docs/getting-started/installation')
  assert.match(await page.locator('main').innerText(), /^npm install @88os\/core$/m)
  assert.match(await page.locator('figure', { hasText: 'app/layout.tsx' }).locator('pre').innerText(), /import '@88os\/core\/styles\.css'/)
  assert.match(await page.locator('main pre code').first().evaluate((code) => getComputedStyle(code).fontFamily), /^"?IBM Plex Mono/)
  const agent = await openPage(t, '/vi/docs/ai/agent-instructions')
  assert.match(await agent.locator('figure', { hasText: 'AGENTS.md' }).first().innerText(), /## UI and brand \(88OS\)/)
  assert.equal(await agent.locator('figure', { hasText: 'Bảng tổng quan' }).locator('code').getAttribute('lang'), 'vi')
})

test('every link inside the site answers 200, and every link to a part of a page finds it', async () => {
  const pages = new Map()
  const read = async (path) => {
    if (!pages.has(path)) pages.set(path, fetch(`${url}${path}`, { redirect: 'manual' }).then(async (response) => ({ status: response.status, html: await response.text() })))
    return pages.get(path)
  }
  const docs = LOCALES.flatMap((locale) => ['/docs', ...DOC_PAGES.map(({ path }) => docHref(path))].map((path) => `/${locale}${path}`))
  const wrong = []
  await Promise.all(docs.map(async (from) => {
    for (const [, href] of (await read(from)).html.matchAll(/<a [^>]*?href="([/#][^"]*)"/g)) {
      const [path, id] = href.split('#')
      const { status, html } = await read(path || from)
      if (status !== 200 || (id && !html.includes(` id="${id}"`))) wrong.push(`${from}: ${href} ${status}`)
    }
  }))
  assert.deepEqual([...new Set(wrong)], [])
  assert.ok(pages.size > docs.length)
})

test('every address the docs ever had leads to its page', async () => {
  const old = {
    overview: 'getting-started/introduction', colors: 'foundations/colors', typography: 'foundations/typography', layout: 'foundations/spacing',
    'elevation-depth': 'foundations/shadows', shapes: 'foundations/radius', icons: 'foundations/icons', tokens: 'theming/css-variables',
    'motion-micro-interaction': 'foundations/motion', 'voice-content-strategy': 'guidelines/voice', components: 'components/components', 'dos-and-donts': 'guidelines/best-practices',
    'introduction/overview': 'getting-started/introduction', 'introduction/philosophy': 'resources/philosophy', 'introduction/architecture': 'resources/architecture',
    'foundations/layout': 'foundations/spacing', 'foundations/shapes': 'foundations/radius', 'foundations/elevation': 'foundations/shadows', 'foundations/voice': 'guidelines/voice',
    'tokens/architecture': 'theming/tokens', 'tokens/css-variables': 'theming/css-variables', 'tokens/themes': 'theming/dark-and-light',
    'library/primitives': 'components/primitives', 'library/components': 'components/components', 'library/blocks-and-screens': 'components/screens',
    'customization/theming': 'theming/custom-themes', 'customization/styling': 'theming/styling', 'customization/extending': 'theming/extending',
    'resources/accessibility': 'guidelines/accessibility', 'resources/dos-and-donts': 'guidelines/best-practices',
  }
  for (const [from, path] of Object.entries(old)) {
    const response = await fetch(`${url}/zh/docs/${from}`, { redirect: 'manual' })
    assert.deepEqual([response.status, new URL(response.headers.get('location'), url).pathname], [308, `/zh/docs/${path}`], from)
    assert.equal((await fetch(`${url}/zh/docs/${path}`)).status, 200, path)
  }
  // These did not move.
  for (const path of ['getting-started/installation', 'getting-started/quick-start', 'getting-started/project-setup', 'foundations/colors', 'foundations/typography', 'foundations/motion', 'foundations/icons', 'ai/cli', 'ai/mcp', 'ai/agent-instructions', 'ai/design-md-and-llms-txt', 'resources/migration']) {
    assert.equal((await fetch(`${url}/zh/docs/${path}`, { redirect: 'manual' })).status, 200, path)
  }
})

test('the contents of a page lead to its parts, and the last link to the next page', async (t) => {
  const page = await openPage(t, '/vi/docs/theming/custom-themes')
  await page.getByRole('navigation', { name: 'Trong trang này' }).getByRole('link', { name: 'Đổi phông chữ' }).click()
  assert.equal(new URL(page.url()).hash, '#change-the-fonts')
  const { y } = await page.getByRole('heading', { name: 'Đổi phông chữ' }).boundingBox()
  assert.ok(y >= 57 && y < 200, `${y}: under the header, in view`)
  await page.getByRole('navigation', { name: 'Trang trước và trang sau' }).getByRole('link', { name: /Kiểu dáng/ }).click()
  await page.getByRole('heading', { level: 1, name: 'Kiểu dáng' }).waitFor()
  assert.equal(new URL(page.url()).pathname, '/vi/docs/theming/styling')
  const [first, last] = [DOC_PAGES[0], DOC_PAGES.at(-1)]
  for (const { path } of [first, last]) assert.equal(await (await openPage(t, `/en${docHref(path)}`)).getByRole('navigation', { name: 'Previous and next page' }).getByRole('link').count(), 1)
})

test('DESIGN.md and llms.txt are served as text, and the button copies DESIGN.md', async (t) => {
  for (const [path, start] of [['/DESIGN.md', '# 88OS\n'], ['/llms.txt', '# 88OS\n']]) {
    const response = await fetch(`${url}${path}`)
    assert.equal(response.status, 200, path)
    assert.match(response.headers.get('content-type'), /^text\/(markdown|plain); charset=utf-8$/i, path)
    assert.ok((await response.text()).startsWith(start), path)
  }
  const page = await openPage(t, '/vi/docs/foundations/colors', { permissions: ['clipboard-read', 'clipboard-write'] })
  const box = page.getByRole('complementary', { name: 'Dành cho AI' })
  assert.equal(await box.getByRole('link', { name: 'Mở DESIGN.md' }).getAttribute('href'), '/DESIGN.md')
  await box.getByRole('button', { name: 'Chép DESIGN.md' }).click()
  await box.getByRole('button', { name: 'Đã chép' }).waitFor()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  assert.match(copied, /^# 88OS[\s\S]+### Workflow/)
})

test('the particles: a shape is chosen by keyboard and ends "Thinking", which would hide it, and a button stops them', async (t) => {
  const page = await openPage(t, '/en/docs/foundations/motion', { reducedMotion: 'no-preference' })
  const button = (group, name) => page.getByRole('group', { name: group }).getByRole('button', { name, exact: true })
  const pressed = (group, name) => button(group, name).getAttribute('aria-pressed')
  assert.equal(await pressed('Shape', 'sphere'), 'true')
  await button('State', 'Thinking').click()
  await button('Shape', 'galaxy').focus()
  await page.keyboard.press('Enter')
  assert.deepEqual([await pressed('Shape', 'galaxy'), await pressed('Shape', 'sphere'), await pressed('State', 'Idle')], ['true', 'false', 'true'])
  await page.getByRole('button', { name: 'Pause' }).click()
  const picture = () => page.locator('main canvas').evaluate((canvas) => canvas.toDataURL())
  await page.waitForTimeout(300)
  const still = await picture()
  await page.waitForTimeout(300)
  assert.equal(await picture(), still)
})

test('icons and tokens come from their sources', async (t) => {
  const icons = await openPage(t, '/zh/docs/foundations/icons')
  assert.equal(await icons.locator('tbody tr svg').count(), await icons.locator('tbody tr').count())
  assert.ok(await icons.locator('tbody tr').count() >= 20)
  const tokens = await openPage(t, '/en/docs/theming/css-variables', { permissions: ['clipboard-read', 'clipboard-write'] })
  await tokens.getByRole('button', { name: 'Copy: --os-bg', exact: true }).click()
  await tokens.getByRole('button', { name: 'Copied: --os-bg' }).waitFor()
  assert.equal(await tokens.evaluate(() => navigator.clipboard.readText()), 'var(--os-bg)')
})

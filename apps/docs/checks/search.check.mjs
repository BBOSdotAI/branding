// The search of the header and the filters of the library lists.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DOC_PAGES } from '../lib/docs-pages.ts'
import { ITEMS } from '../lib/resources.ts'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

const LOCALES = ['en', 'vi', 'zh']
// Not every li: a preview can have a list of its own.
const CARD = 'main li:has(> div > a[href*="/library/"])'
const options = (page) => page.getByRole('dialog').getByRole('option')

test('the index has every item and docs page, and each address answers 200', async () => {
  for (const locale of LOCALES) {
    const response = await fetch(`${url}/${locale}/search-index`)
    assert.match(response.headers.get('content-type'), /^application\/json/)
    const commands = (await response.json()).flatMap(({ items }) => items)
    assert.equal(commands.length, ITEMS.length + DOC_PAGES.length)
    assert.equal(new Set(commands.map(({ id }) => id)).size, commands.length)
    const statuses = await Promise.all(commands.map(async ({ id }) => (await fetch(`${url}/${locale}${id}`)).status))
    assert.deepEqual([...new Set(statuses)], [200])
  }
  assert.equal((await fetch(`${url}/fr/search-index`)).status, 404)
})

test('Ctrl K finds an item without accents and opens its page; the index loads once, at the first opening', async (t) => {
  const page = await openPage(t, '/vi/docs')
  let loads = 0
  page.on('request', (request) => { if (request.url().endsWith('/search-index')) loads++ })
  await page.keyboard.press('Control+k')
  await options(page).first().waitFor()
  assert.equal(await options(page).count(), ITEMS.length + DOC_PAGES.length)
  // As in components.check: axe leaves the text in parentheses out of the name of the Esc key.
  assert.deepEqual((await axeViolations(page)).filter((found) => found !== 'label-content-name-mismatch: kbd'), [])
  await page.keyboard.type('trang thai')
  assert.ok((await options(page).allTextContents()).includes('StatusBadge'))
  await page.getByRole('combobox').fill('input') // also in the text of Checkbox, which is higher in the list
  assert.equal(await options(page).first().textContent(), 'Input')
  for (const [other, name] of [['dropdown', 'Menu'], ['Modal', 'Dialog'], ['toggle', 'Switch'], ['context window', 'UsageMeter']]) {
    await page.getByRole('combobox').fill(other)
    assert.ok((await options(page).allTextContents()).includes(name), other)
  }
  await page.getByRole('combobox').fill('dang nhap')
  assert.equal(await options(page).first().textContent(), 'Đăng nhập')
  await page.keyboard.press('Enter')
  await page.waitForURL('**/vi/library/screen/login')
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  await page.getByRole('button', { name: 'Tìm kiếm' }).click()
  await page.keyboard.type('zzzz')
  await page.getByText('Không tìm thấy', { exact: true }).waitFor()
  assert.equal(loads, 1)
})

test('the search follows the language, and says when it did not load', async (t) => {
  const page = await openPage(t, '/en/library')
  await page.route('**/search-index', (route) => route.fulfill({ body: 'not JSON' }), { times: 1 })
  await page.keyboard.press('Control+k')
  await page.getByText('The search did not load.').waitFor()
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  await page.keyboard.press('Control+k')
  await page.keyboard.type('sign in')
  await options(page).first().waitFor()
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Language' }).click()
  await page.locator('#language-menu').getByRole('link', { name: '中文' }).click()
  await page.getByRole('button', { name: '搜索' }).waitFor()
  await page.keyboard.press('Control+k')
  await page.keyboard.type('颜色')
  await options(page).first().waitFor()
})

test('the button of the search is there on a phone, and the header still fits', async (t) => {
  for (const [width, locale] of [[320, 'vi'], [400, 'vi'], [640, 'vi'], [768, 'vi'], [1024, 'vi'], [1024, 'en']]) {
    const page = await openPage(t, `/${locale}/docs`)
    await page.setViewportSize({ width, height: 640 })
    assert.equal(await scrollsSideways(page), false, `${width}px`)
    await page.getByRole('button', { name: locale === 'en' ? 'Search' : 'Tìm kiếm' }).click()
    await options(page).first().waitFor()
    assert.equal(await scrollsSideways(page), false, `${width}px, open`)
  }
})

test('the topic is in the address, the Back button goes to the one before, and a link to the library clears it', async (t) => {
  const page = await openPage(t, '/en/library/primitive?group=feedback&utm=x')
  const cards = page.locator(CARD)
  const names = async () => (await cards.locator('a[href^="/en/library/"]').allTextContents()).sort()
  const of = (group, kind) => ITEMS.filter(({ doc }) => doc.group === group && (!kind || doc.kind === kind)).map(({ doc }) => doc.name).sort()
  const pressed = async (name) => assert.equal(await page.getByRole('button', { name, exact: true }).getAttribute('aria-pressed'), 'true', name)
  const becomes = (count) => page.waitForFunction(([selector, count]) => document.querySelectorAll(selector).length === count, [CARD, count])
  assert.deepEqual(await names(), of('feedback', 'primitive'))
  await pressed('Feedback')
  await page.getByRole('button', { name: 'Forms', exact: true }).click()
  await becomes(of('forms', 'primitive').length)
  assert.equal(new URL(page.url()).search, '?group=forms&utm=x')
  assert.deepEqual(await names(), of('forms', 'primitive'))
  await page.goBack()
  await becomes(of('feedback', 'primitive').length)
  await pressed('Feedback')
  await cards.getByRole('link', { name: 'Skeleton' }).click()
  await page.waitForURL('**/en/library/primitive/skeleton')
  await page.goBack()
  await cards.first().waitFor()
  assert.deepEqual(await names(), of('feedback', 'primitive'))
  await page.getByRole('button', { name: 'All items', exact: true }).click()
  await becomes(ITEMS.filter(({ doc }) => doc.kind === 'primitive').length)
  assert.equal(new URL(page.url()).search, '?utm=x')
  await page.goto(`${url}/en/library?group=ai`, { waitUntil: 'networkidle' })
  assert.deepEqual(await names(), of('ai'))
  await page.getByRole('link', { name: 'All items' }).click()
  await page.waitForURL('**/en/library')
  await becomes(ITEMS.length)
  await pressed('All items')
})

test('unknown topics and the filters from before are left out', async (t) => {
  const page = await openPage(t, '/en/library?kind=screen&q=zzzz&group=agents')
  const cards = page.locator(CARD)
  assert.equal(await cards.count(), ITEMS.length)
  assert.equal(await page.getByRole('button', { name: 'All items', exact: true }).getAttribute('aria-pressed'), 'true')
  assert.deepEqual(await axeViolations(page), [])
  // A topic of the library that this kind does not have.
  await page.goto(`${url}/en/library/primitive?group=ai`, { waitUntil: 'networkidle' })
  assert.equal(await cards.count(), ITEMS.filter(({ doc }) => doc.kind === 'primitive').length)
  assert.equal(await page.getByRole('button', { name: 'All items', exact: true }).getAttribute('aria-pressed'), 'true')
})

test('without JavaScript the library is a whole list', async () => {
  const html = await (await fetch(`${url}/en/library`)).text()
  for (const { doc, slug } of ITEMS) assert.ok(html.includes(`href="/en/library/${doc.kind}/${slug}"`), slug)
})

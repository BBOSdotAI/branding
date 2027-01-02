// The search of the header and the filters of the library lists.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DOC_PAGES } from '../lib/docs-pages.ts'
import { ITEMS } from '../lib/resources.ts'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

const LOCALES = ['en', 'vi', 'zh']
// A card of the grid or a row of the list.
const ITEM = 'main [data-item]'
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

/** The items on the page, as "kind/slug", in their order. */
const shown = (page) => page.locator(ITEM).evaluateAll((items) => items.map((item) => item.dataset.item))
const becomes = (page, count) => page.waitForFunction(([selector, count]) => document.querySelectorAll(selector).length === count, [ITEM, count])
const ids = (ok) => ITEMS.filter(({ doc }) => ok(doc)).map(({ slug, doc }) => `${doc.kind}/${slug}`).sort()
const pressed = (page) => page.getByRole('group', { name: 'Topic' }).locator('[aria-pressed=true]').allTextContents()
// Not settled(): a preview can have an animation that never ends.
const moved = (page) => page.waitForFunction(() => !document.querySelector('[data-item][style*=view-transition]'))
const query = (page) => new URL(page.url()).search

test('the topics are in the address, the Back button goes to the choice before, and a link to the library clears them', async (t) => {
  const page = await openPage(t, '/en/library/primitive?group=feedback&utm=x')
  const topic = (name) => page.getByRole('button', { name, exact: true })
  const of = (...groups) => ids((doc) => doc.kind === 'primitive' && groups.includes(doc.group))
  assert.deepEqual((await shown(page)).sort(), of('feedback'))
  assert.deepEqual(await pressed(page), ['Feedback'])
  await topic('Forms').click()
  await becomes(page, of('feedback', 'forms').length)
  assert.equal(query(page), '?group=forms,feedback&utm=x')
  assert.deepEqual((await shown(page)).sort(), of('feedback', 'forms'))
  assert.deepEqual(await pressed(page), ['Forms', 'Feedback'])
  await moved(page)
  await topic('Feedback').click()
  await becomes(page, of('forms').length)
  assert.equal(query(page), '?group=forms&utm=x')
  await page.goBack()
  await becomes(page, of('feedback', 'forms').length)
  await page.goBack()
  await becomes(page, of('feedback').length)
  assert.deepEqual(await pressed(page), ['Feedback'])
  await page.locator(ITEM).getByRole('link', { name: 'Skeleton' }).click()
  await page.waitForURL('**/en/library/primitive/skeleton')
  await page.goBack()
  await page.locator(ITEM).first().waitFor()
  assert.deepEqual((await shown(page)).sort(), of('feedback'))
  await topic('Feedback').click()
  await becomes(page, ids((doc) => doc.kind === 'primitive').length)
  assert.equal(query(page), '?utm=x')
  await page.goto(`${url}/en/library?group=ai`, { waitUntil: 'networkidle' })
  assert.deepEqual((await shown(page)).sort(), ids((doc) => doc.group === 'ai'))
  await page.getByRole('navigation', { name: 'Kind' }).getByRole('link', { name: 'All items' }).click()
  await page.waitForURL('**/en/library')
  await page.getByRole('link', { name: /^See all/ }).first().waitFor()
  assert.deepEqual(await pressed(page), [])
})

test('unknown values are left out, and so is the kind from before', async (t) => {
  const page = await openPage(t, '/en/library?kind=screen&group=agents&status=old&sort=size&view=table')
  const plain = await openPage(t, '/en/library')
  assert.deepEqual(await shown(page), await shown(plain))
  assert.deepEqual(await pressed(page), [])
  assert.equal(await page.getByRole('combobox', { name: 'Status' }).inputValue(), '')
  assert.deepEqual(await axeViolations(page), [])
  // A topic of the library that this kind does not have.
  await page.goto(`${url}/en/library/primitive?group=ai`, { waitUntil: 'networkidle' })
  assert.equal((await shown(page)).length, ids((doc) => doc.kind === 'primitive').length)
  assert.deepEqual(await pressed(page), [])
})

test('a link with words, topics, a status, an order and the list shows the same to who gets it', async (t) => {
  const page = await openPage(t, '/en/library')
  await page.getByRole('searchbox', { name: 'Search the library' }).fill('agent')
  await page.getByRole('button', { name: 'AI', exact: true }).click()
  await page.waitForFunction(() => location.search.includes('group=ai'))
  await moved(page)
  await page.getByRole('button', { name: 'Data', exact: true }).click()
  await page.waitForFunction(() => location.search.includes('group=data,ai'))
  await moved(page)
  await page.getByRole('combobox', { name: 'Status' }).selectOption('experimental')
  await page.getByRole('combobox', { name: 'Sort' }).selectOption('name')
  await page.getByRole('radio', { name: 'List' }).click()
  await page.waitForFunction(() => location.search.includes('view=list'))
  await moved(page)
  assert.equal(query(page), '?q=agent&group=data,ai&status=experimental&sort=name&view=list')
  const items = await shown(page)
  assert.ok(items.length > 1 && items.length < 20, `${items}`)
  for (const id of items) assert.ok(ids((doc) => ['data', 'ai'].includes(doc.group) && doc.status === 'experimental').includes(id), id)
  const other = await openPage(t, `/en/library${query(page)}`)
  assert.deepEqual(await shown(other), items)
  assert.equal(await other.getByRole('searchbox', { name: 'Search the library' }).inputValue(), 'agent')
  assert.deepEqual(await pressed(other), ['Data', 'AI'])
  assert.deepEqual([await other.getByRole('combobox', { name: 'Status' }).inputValue(), await other.getByRole('combobox', { name: 'Sort' }).inputValue()], ['experimental', 'name'])
  assert.equal(await other.getByRole('radio', { name: 'List' }).isChecked(), true)
  assert.match(await other.locator('main [role=status]').first().textContent(), new RegExp(`\\b${items.length}\\b`))
  assert.deepEqual(await axeViolations(other), [])
  // To another kind with all of it but the topics, which are those of a kind.
  await other.getByRole('navigation', { name: 'Kind' }).getByRole('link', { name: /^Components/ }).click()
  await other.waitForURL('**/en/library/component?**')
  assert.equal(query(other), '?q=agent&status=experimental&sort=name&view=list')
})

test('the library is searched while typing, without accents and by the best match, and it leaves one step in the history', async (t) => {
  const page = await openPage(t, '/vi/library')
  const box = page.getByRole('searchbox', { name: 'Tìm trong thư viện' })
  const first = (id) => page.waitForFunction(([selector, id]) => document.querySelector(selector)?.dataset.item === id, [ITEM, id])
  const steps = await page.evaluate(() => history.length)
  await page.keyboard.press('/')
  await page.keyboard.type('dang nhap')
  await first('screen/login')
  await page.waitForFunction(() => location.search === '?q=dang+nhap')
  await box.fill('input') // also in the text of Checkbox
  await first('primitive/input')
  await box.fill('toggle')
  await first('primitive/switch')
  await page.waitForFunction(() => location.search === '?q=toggle')
  assert.equal(await page.evaluate(() => history.length), steps)
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => location.search === '')
  assert.equal(await box.inputValue(), '')
  await box.fill('zzzz')
  await page.getByRole('heading', { name: 'Không có mục nào khớp' }).waitFor()
  assert.deepEqual(await axeViolations(page), [])
  await page.getByRole('button', { name: 'Xóa bộ lọc' }).click()
  await page.locator(ITEM).first().waitFor()
  assert.deepEqual([await box.inputValue(), await box.evaluate((input) => input === document.activeElement)], ['', true])
  // Nothing in this kind, but in another one.
  await page.goto(`${url}/vi/library/motion?q=dang%20nhap`, { waitUntil: 'networkidle' })
  await page.getByRole('link', { name: /ở mọi loại/ }).click()
  await first('screen/login')
})

test('without JavaScript the library is a whole list', async () => {
  const html = await (await fetch(`${url}/en/library`)).text()
  for (const { doc, slug } of ITEMS) assert.ok(html.includes(`href="/en/library/${doc.kind}/${slug}"`), slug)
})

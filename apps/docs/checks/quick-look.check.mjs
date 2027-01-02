// The quick look of the library: an item opens out of its card, to try, to copy and to go on from.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ITEMS } from '../lib/resources.ts'
import { axeViolations, openPage, scrollsSideways } from './site.mjs'

const card = (page, id) => page.locator(`[data-item="${id}"]`)
const lookButton = (page, id) => card(page, id).locator('button[aria-haspopup=dialog]').last()
const quick = (page) => page.getByRole('dialog').first()
const stage = (page) => page.locator('[data-quick-stage]')
const focused = (page) => page.evaluate(() => [document.activeElement.closest('[data-item]')?.dataset.item, document.activeElement.ariaHasPopup])

/** What has opened stands still. Not settled(): a skeleton in a card never does. */
const arrived = (page) => page.waitForFunction(() => [...document.querySelectorAll('[role=dialog], [role=menu]')].every((popup) => popup.getAnimations().every(({ playState }) => playState !== 'running')))

async function open(page, id) {
  await lookButton(page, id).focus()
  await page.keyboard.press('Enter')
  await quick(page).waitFor()
  await arrived(page)
}

test('a press on a card opens it, a changed prop changes the item and its code, and a press outside closes it', async (t) => {
  const page = await openPage(t, '/en/library/primitive')
  let loads = 0
  page.on('request', (request) => { if (request.url().endsWith('/library-details')) loads++ })
  await card(page, 'primitive/button').locator('p').last().click()
  const dialog = page.getByRole('dialog', { name: 'Button' })
  await dialog.waitFor()
  await arrived(page)
  assert.deepEqual(await axeViolations(page), [])
  const shown = stage(page).getByRole('button', { name: 'Create task' })
  const before = await shown.evaluate((button) => getComputedStyle(button).backgroundColor)
  await dialog.getByRole('button', { name: 'outline', exact: true }).click()
  await dialog.getByText('<Button variant="outline">Create task</Button>').waitFor()
  await page.waitForFunction(([button, before]) => getComputedStyle(button).backgroundColor !== before, [await shown.elementHandle(), before])
  await page.mouse.click(4, 400)
  await dialog.waitFor({ state: 'detached' })
  await open(page, 'primitive/switch')
  await page.getByRole('dialog', { name: 'Switch' }).waitFor()
  assert.equal(loads, 1)
})

test('by keyboard: in, to the next one and the one before, round the ends, and back to the card of the last one', async (t) => {
  const page = await openPage(t, '/vi/library/motion')
  const all = ITEMS.filter(({ doc }) => doc.kind === 'motion')
  const order = await page.locator('main [data-item]').evaluateAll((cards) => cards.map((card) => card.dataset.item))
  assert.equal(order.length, all.length)
  const name = (id) => all.find(({ doc, slug }) => `${doc.kind}/${slug}` === id).doc.name
  await open(page, order[0])
  await page.getByRole('dialog', { name: name(order[0]) }).waitFor()
  await page.keyboard.press('ArrowLeft')
  await page.getByRole('dialog', { name: name(order.at(-1)) }).waitFor()
  await page.keyboard.press('ArrowRight')
  await page.getByRole('dialog', { name: name(order[0]) }).waitFor()
  await page.getByRole('button', { name: 'Mục sau' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('dialog', { name: name(order[1]) }).waitFor()
  // The button is still there for the one after, and the item is read out.
  assert.equal(await page.evaluate(() => document.activeElement.ariaLabel), 'Mục sau')
  assert.match(await quick(page).getByRole('status').first().textContent(), new RegExp(`^${name(order[1])}, 2 trên ${order.length}$`))
  await page.keyboard.press('Escape')
  await quick(page).waitFor({ state: 'detached' })
  assert.deepEqual(await focused(page), [order[1], 'dialog'])
})

test('the arrow keys stay with what the reader uses on the stage', async (t) => {
  const page = await openPage(t, '/en/library/primitive')
  await open(page, 'primitive/slider')
  const slider = stage(page).getByRole('slider').first()
  const before = await slider.inputValue()
  await slider.focus()
  await page.keyboard.press('ArrowRight')
  assert.notEqual(await slider.inputValue(), before)
  await page.getByRole('dialog', { name: 'Slider' }).waitFor()
})

test('what opens over the page opens over the quick look, and Escape closes only that', async (t) => {
  const page = await openPage(t, '/en/library/primitive')
  for (const [id, button, role] of [['dialog', 'Reject', 'dialog'], ['menu', 'Actions', 'menu'], ['popover', undefined, 'dialog']]) {
    await open(page, `primitive/${id}`)
    const trigger = button ? stage(page).getByRole('button', { name: button }) : stage(page).getByRole('button').first()
    await trigger.click()
    const inner = role === 'menu' ? page.getByRole('menu') : page.locator('[role=dialog]').nth(1) // the quick look under it is hidden from the roles
    await inner.waitFor()
    await arrived(page)
    // On top, and not only in the page.
    assert.equal(await inner.evaluate((element) => { const { x, y, width, height } = element.getBoundingClientRect(); return element.contains(document.elementFromPoint(x + width / 2, y + height / 2)) }), true, id)
    await page.keyboard.press('Escape')
    await inner.waitFor({ state: 'detached' })
    assert.equal(await quick(page).isVisible(), true, id)
    await page.keyboard.press('Escape')
    await quick(page).waitFor({ state: 'detached' })
    assert.deepEqual(await focused(page), [`primitive/${id}`, 'dialog'])
  }
})

test('a whole page runs inside it, in the theme of the site, and the link goes to the page of the item', async (t) => {
  const page = await openPage(t, '/en/library/screen', { colorScheme: 'light' })
  await open(page, 'screen/login')
  const frame = quick(page).frameLocator('iframe')
  await frame.getByLabel('Email').fill('a@b.co')
  assert.equal(await frame.locator('html').getAttribute('data-theme'), 'light')
  assert.deepEqual(await axeViolations(page), [])
  await quick(page).getByText('npx @88os/cli add login').waitFor()
  await quick(page).getByRole('link', { name: 'Open the full page' }).click()
  await page.waitForURL('**/en/library/screen/login')
  await page.getByRole('heading', { level: 1 }).waitFor()
  assert.equal(await page.evaluate(() => document.documentElement.style.overflow), '')
})

test('on a phone it fits, and everything can be reached', async (t) => {
  for (const width of [320, 390]) {
    const page = await openPage(t, '/vi/library/primitive', { viewport: { width, height: 640 }, hasTouch: true })
    await open(page, 'primitive/button')
    assert.equal(await scrollsSideways(page), false)
    assert.equal(await quick(page).evaluate((dialog) => [...dialog.children].some((part) => part.scrollWidth > part.clientWidth)), false)
    assert.deepEqual(await axeViolations(page), [])
    for (const name of ['Đóng', 'Mục sau']) assert.equal(await page.getByRole('button', { name }).evaluate((button) => { const { x, y, width, height } = button.getBoundingClientRect(); return button.contains(document.elementFromPoint(x + width / 2, y + height / 2)) }), true, `${width}px ${name}`)
    await page.getByRole('button', { name: 'Đóng' }).tap()
    await quick(page).waitFor({ state: 'detached' })
  }
})

test('when the code does not load it says so, and the next try loads it', async (t) => {
  const page = await openPage(t, '/en/library/primitive')
  await page.route('**/library-details', (route) => route.fulfill({ body: 'not JSON' }), { times: 1 })
  await open(page, 'primitive/button')
  await page.getByText('The code did not load. It is on the full page.').waitFor()
  await stage(page).getByRole('button').first().waitFor()
  await page.keyboard.press('Escape')
  await quick(page).waitFor({ state: 'detached' })
  await open(page, 'primitive/button')
  await page.getByText('<Button variant="primary">Create task</Button>').waitFor()
})

test('with reduced motion it is there and gone at once', async (t) => {
  const page = await openPage(t, '/en/library/primitive', { reducedMotion: 'reduce' })
  await lookButton(page, 'primitive/switch').focus()
  await page.keyboard.press('Enter')
  await quick(page).waitFor()
  assert.deepEqual(await quick(page).evaluate((dialog) => [dialog, ...dialog.querySelectorAll(':scope > *')].map((element) => parseFloat(getComputedStyle(element).transitionDuration))).then((times) => times.filter(Boolean)), [])
  assert.equal(await quick(page).evaluate((dialog) => getComputedStyle(dialog).opacity), '1')
})

// The checks of the chat, the approvals, the Mini App, the landing page and the two fixed sizes.
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { test } from 'node:test'
import { assertAccessible, focused, openPage, press } from './templates-app.mjs'

const sentBubbles = (page) => page.locator('.chat-from-user')

test('chat: Enter sends, a refused message goes back to the box and Shift+Enter or an IME does not send', async (t) => {
  const page = await openPage(t, '/ai-chat')
  const box = page.getByLabel('Message to Research Agent')
  const alert = page.locator('.chat-composer [role=alert]')

  await box.fill('one')
  await box.press('Shift+Enter')
  await box.press('t')
  assert.equal(await box.inputValue(), 'one\nt')
  for (const ime of [{ isComposing: true }, { keyCode: 229 }]) {
    const passed = await box.evaluate((element, init) => element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, ...init })), ime)
    assert.ok(passed, JSON.stringify(ime))
  }
  assert.equal(await alert.textContent(), '')

  await box.press('Enter')
  await alert.filter({ hasText: 'Could not send the message' }).waitFor()
  assert.equal(await box.inputValue(), 'one\nt')
  assert.equal(await sentBubbles(page).count(), 3)
  assert.ok(await focused(box))
  await assertAccessible(page, 'refused message')
})

test('chat: a sent message stays, as text and not as HTML', async (t) => {
  const page = await openPage(t, '/ai-chat-connected', 320)
  const box = page.getByLabel('Message to Research Agent')
  const typed = '<img src=x onerror=alert(1)>'
  await box.fill(typed)
  await box.press('Enter')
  await sentBubbles(page).nth(3).waitFor()
  assert.equal(await sentBubbles(page).nth(3).textContent(), `You: ${typed}`)
  assert.equal(await page.locator('.chat-log img').count(), 0)
  assert.equal(await box.inputValue(), '')
  await assertAccessible(page, 'sent message')
})

test('chat: on a touch screen Enter is a new line', async (t) => {
  const page = await openPage(t, '/ai-chat', 390, { hasTouch: true, isMobile: true })
  const box = page.getByLabel('Message to Research Agent')
  await box.fill('one')
  await box.press('Enter')
  assert.equal(await box.inputValue(), 'one\n')
  assert.equal(await sentBubbles(page).count(), 3)
})

test('approval: a refused decision is said on the card, and a rejection needs a reason', async (t) => {
  const page = await openPage(t, '/agent-approval')
  const [approve, reject] = ['Approve', 'Reject'].map((name) => page.getByRole('button', { name, exact: true }))
  const alert = page.locator('article [role=alert]')

  await press(approve)
  await alert.filter({ hasText: 'Could not send the decision' }).waitFor()
  await assertAccessible(page, 'refused decision')

  await press(reject)
  const dialog = page.getByRole('dialog')
  const reason = dialog.getByLabel('Reason')
  await reason.and(page.locator(':focus')).waitFor()
  await reason.fill('   ')
  await press(dialog.getByRole('button', { name: 'Reject request' }))
  assert.ok(await dialog.isVisible())
  await reason.fill('The dates are wrong.')
  await press(dialog.getByRole('button', { name: 'Reject request' }))
  await dialog.waitFor({ state: 'detached' })
  await alert.filter({ hasText: 'Could not send the decision' }).waitFor()
})

test('approval: an accepted decision loads the page again', async (t) => {
  const page = await openPage(t, '/agent-approval-connected')
  const loaded = page.waitForEvent('load')
  await press(page.getByRole('button', { name: 'Approve', exact: true }))
  await loaded
})

/** Telegram's script, as a client of one version: it notes what the page asks of it. */
const telegram = (newest) => `window.calls = []
const note = (name) => (value) => window.calls.push(value ? name + ' ' + value : name)
window.Telegram = { WebApp: {
  ready: note('ready'), expand: note('expand'), isVersionAtLeast: () => ${newest},
  setHeaderColor: note('header'), setBackgroundColor: note('background'), setBottomBarColor: note('bottom'),
} }`

for (const [client, newest, calls] of [
  ['a new client gets the colours of the page', true, ['ready', 'expand', 'header #000', 'background #000', 'bottom #000']],
  ['an old client, which would throw on a colour, gets none', false, ['ready', 'expand']],
]) {
  test(`Mini App: ${client}`, async (t) => {
    const page = await openPage(t, '/telegram-mini-app', 390, { telegram: telegram(newest) })
    await page.waitForFunction(() => window.calls?.length)
    assert.deepEqual(await page.evaluate(() => window.calls), calls)
  })
}

test('Mini App: outside Telegram it asks for the script once and works without it', async (t) => {
  const asked = []
  const page = await openPage(t, '/telegram-mini-app', 320)
  page.on('request', (request) => asked.push(request.url()))
  await page.reload({ waitUntil: 'networkidle' })
  assert.deepEqual(asked.filter((url) => url.includes('telegram.org')), ['https://telegram.org/js/telegram-web-app.js'])
  assert.equal(await page.locator('article').count(), 4)
})

/** True once the canvas has a dot. */
const drawn = (canvas) => canvas.evaluate((element) => element.getContext('2d').getImageData(0, 0, element.width, element.height).data.some(Boolean))

test('landing: the dots are drawn, and what is below the screen rises once scrolled to', async (t) => {
  const page = await openPage(t, '/landing-hero', 1280, { reducedMotion: 'no-preference', height: 600 })
  assert.ok(await drawn(page.locator('canvas')))
  const card = page.getByRole('heading', { name: 'Report' }).locator('xpath=ancestor::article/..')
  assert.equal(await card.evaluate((element) => getComputedStyle(element).opacity), '0')
  await press(page.getByRole('button', { name: 'Pause motion' }))
  assert.ok(await page.getByRole('button', { name: 'Play motion' }).isVisible())
  await press(page.getByRole('link', { name: 'How it works' }))
  await card.scrollIntoViewIfNeeded()
  await page.waitForFunction((element) => getComputedStyle(element).opacity === '1', await card.elementHandle())
})

for (const [name, width, height] of [['social-cover', 1080, 1350], ['pitch-slide', 1920, 1080]]) {
  test(`${name} is exactly ${width} × ${height} and nothing in it is cut off`, async (t) => {
    const page = await openPage(t, `/${name}`, width, { height })
    const screen = page.locator(`main.${name}`)
    const box = await screen.boundingBox()
    assert.deepEqual([box.x, box.y, box.width, box.height], [0, 0, width, height])
    assert.deepEqual(await screen.evaluate((element) => [element.scrollWidth - element.clientWidth, element.scrollHeight - element.clientHeight]), [0, 0])
    if (name === 'social-cover') assert.ok(await drawn(page.locator('canvas')))
    await assertAccessible(page, name)
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `${name}.png`) })
  })
}

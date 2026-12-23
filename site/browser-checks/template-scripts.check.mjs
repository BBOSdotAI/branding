import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { useChrome } from './chrome.mjs'

const openPage = useChrome()
const text = (page, selector) => page.locator(selector).textContent()
const focused = (page) => page.evaluate(() => document.activeElement.id)

/** The page as it is after someone connects it: its Connect function waits for window.answer or window.lose. */
async function openTemplate(name, options) {
  const page = await openPage(options)
  const url = `https://kit.test/templates/${name}.html`
  const source = await readFile(new URL(`../../kit/templates/${name}.html`, import.meta.url), 'utf8')
  const connected = source.replace(/(async function \w+\(.*\) \{\n)[^\n]*/, `$1window.sent = arguments[0]
    return new Promise((resolve, reject) => { window.answer = resolve; window.lose = reject })`)
  assert.notEqual(connected, source, `${name}: no Connect function`)
  await page.route(url, (route) => route.fulfill({ body: connected, contentType: 'text/html; charset=utf-8' }))
  await page.goto(url)
  return page
}

test('login: a refusal marks the fields, a lost connection does not', async () => {
  const page = await openTemplate('login')
  await page.fill('#login-email', 'a@b.co')
  await page.fill('#login-password', 'secret')
  await page.click('[type=submit]')
  assert.equal(await text(page, '[type=submit]'), 'Signing in')
  await page.evaluate(() => window.answer('Wrong password.'))
  assert.equal(await text(page, '#login-error'), 'Wrong password.')
  assert.equal(await page.locator('[aria-invalid=true]').count(), 2)
  assert.equal(await focused(page), 'login-password')
  await page.click('[type=submit]')
  await page.evaluate(() => window.lose())
  assert.match(await text(page, '#login-error'), /Could not reach the server/)
  assert.equal(await page.locator('[aria-invalid]').count(), 0)
})

test('login: the password never gets into the address when the script does not run', async () => {
  const page = await openPage({ javaScriptEnabled: false })
  await page.goto('https://kit.test/templates/login.html')
  await page.fill('#login-email', 'a@b.co')
  await page.fill('#login-password', 'secret')
  const [request] = await Promise.all([page.waitForRequest((sent) => sent.isNavigationRequest()), page.click('[type=submit]')])
  assert.equal(request.method(), 'POST')
  assert.ok(!request.url().includes('secret'))
})

test('settings: wrong fields are not sent, and the first one gets the focus', async () => {
  const page = await openTemplate('settings-form')
  await page.fill('#workspace-name', '   ')
  await page.fill('#report-email', 'nope')
  await page.click('#settings-form [type=submit]')
  assert.equal(await page.evaluate(() => window.sent), undefined)
  assert.equal(await page.locator('[aria-invalid=true]').count(), 2)
  assert.equal(await focused(page), 'workspace-name')
})

test('settings: Discard and the delete dialog follow what was saved last', async () => {
  const page = await openTemplate('settings-form')
  await page.fill('#workspace-address', 'new-name')
  await page.selectOption('#workspace-zone', 'UTC')
  await page.uncheck('[name=notify-due]')
  await page.click('#settings-form [type=submit]')
  const sent = await page.evaluate(() => window.sent)
  assert.deepEqual([sent.address, sent.zone, sent['notify-due'], sent['notify-review']], ['new-name', 'UTC', false, true])
  await page.evaluate(() => window.answer())
  assert.equal(await text(page, '#settings-state'), 'Changes saved')
  assert.equal(await focused(page), 'settings-state')

  await page.fill('#workspace-address', 'typo')
  await page.selectOption('#workspace-zone', 'Asia/Singapore')
  await page.check('[name=notify-due]')
  await page.click('#settings-form [type=reset]')
  await page.waitForFunction(() => document.getElementById('settings-state').textContent === 'No changes')
  assert.equal(await page.inputValue('#workspace-address'), 'new-name')
  assert.equal(await page.inputValue('#workspace-zone'), 'UTC')
  assert.equal(await page.isChecked('[name=notify-due]'), false)

  await page.click('main .os-btn-danger')
  await page.fill('#delete-address', '88os-core')
  await page.click('#delete-dialog [type=submit]')
  assert.equal(await page.locator('#delete-dialog').evaluate((dialog) => dialog.open), true, 'the old address must not delete')
  await page.click('#delete-dialog [type=button]')
  await page.waitForFunction(() => document.getElementById('delete-address').value === '')
})

test('chat: a message shows at once, above an early answer, and the next one can be typed', async () => {
  const page = await openTemplate('ai-chat')
  await page.fill('#chat-text', '<b>hi</b>')
  await page.keyboard.press('Enter')
  await page.keyboard.type('next')
  await page.evaluate(() => {
    const answer = document.createElement('li')
    answer.textContent = 'answer'
    document.querySelector('.chat-log').append(answer)
    window.answer()
  })
  assert.deepEqual((await page.locator('.chat-log > li').allTextContents()).slice(-2), ['You: <b>hi</b>', 'answer'])
  assert.equal(await page.inputValue('#chat-text'), 'next')
})

test('chat: a refused message goes back into the box, with what was typed since', async () => {
  const page = await openTemplate('ai-chat')
  const before = await page.locator('.chat-log > li').count()
  await page.fill('#chat-text', 'one')
  await page.keyboard.press('Enter')
  await page.keyboard.type('two')
  await page.evaluate(() => window.answer('Not sent.'))
  assert.equal(await page.inputValue('#chat-text'), 'one\ntwo')
  assert.equal(await page.locator('.chat-log > li').count(), before)
  assert.equal(await text(page, '#chat-error'), 'Not sent.')
})

test('approval: a reject needs a reason and sends the revision that was read', async () => {
  const page = await openTemplate('agent-approval')
  await page.click('#approval-reject')
  await page.fill('#reject-reason', '   ')
  await page.click('#reject-form [type=submit]')
  assert.equal(await page.evaluate(() => window.sent), undefined)
  await page.evaluate(() => { document.getElementById('approval-card').dataset.revision = '8' })
  await page.fill('#reject-reason', 'Wrong date')
  await page.click('#reject-form [type=submit]')
  assert.deepEqual(await page.evaluate(() => window.sent), { request: 'r12', revision: '7', decision: 'reject', reason: 'Wrong date' })
  assert.equal(await page.locator('.os-card [aria-disabled=true]').count(), 2)
  await page.evaluate(() => window.answer('The request has changed.'))
  assert.equal(await text(page, '#approval-error'), 'The request has changed.')
  assert.equal(await page.locator('.os-card [aria-disabled]').count(), 0)
})

// A run, its review and its chat with Server Actions, in a real browser. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, bareDifferences, openPage } from './consumer-browser.mjs'

const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
const composer = (page) => {
  const form = inCase(page, 'composer')
  return { form, field: form.getByRole('textbox', { name: 'Message' }), alert: form.getByRole('alert') }
}
function countPosts(page) {
  const posts = []
  page.on('request', (request) => { if (request.method() === 'POST') posts.push(request.url()) })
  return posts
}

test('runs: the HTML from the server has the whole run, and an open call shows what went in', async (t) => {
  const page = await openPage(t, '/runs', { reducedMotion: 'reduce', javaScriptEnabled: false })
  const call = inCase(page, 'call')
  await inCase(page, 'timeline').getByText('Read the calendar').waitFor()
  assert.equal(await call.getByText('{ "week": 52 }').isVisible(), false)
  await call.locator('summary').click()
  assert.equal(await call.getByText('{ "week": 52 }').isVisible(), true)
})

test('runs: a call runs again once, even on a double click, and shows why the server refuses', async (t) => {
  const page = await openPage(t, '/runs')
  const posts = countPosts(page)
  const call = inCase(page, 'call')
  await call.getByRole('button', { name: 'Try again' }).dblclick()
  await call.getByRole('alert').getByText('c1 cannot run again', { exact: true }).waitFor()
  await page.waitForTimeout(700)
  assert.equal(posts.length, 1)
  await call.getByRole('button', { name: 'Try again' }).waitFor()
})

test('runs: a version is sent back by keyboard with its id and the reason, and approved once', async (t) => {
  const page = await openPage(t, '/runs', { reducedMotion: 'reduce' })
  const trail = inCase(page, 'trail')
  await trail.getByRole('button', { name: 'Reject' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('dialog').waitFor()
  assert.deepEqual(await axeViolations(page), [])
  await page.waitForFunction(() => document.activeElement.tagName === 'TEXTAREA')
  await page.keyboard.type('Too long')
  await page.keyboard.press('Tab') // Cancel
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await trail.getByRole('alert').getByText('v2: Too long', { exact: true }).waitFor()
  const posts = countPosts(page)
  await trail.getByRole('button', { name: 'Approve' }).dblclick()
  await page.waitForTimeout(1500)
  assert.equal(posts.length, 1)
  assert.deepEqual(await trail.getByRole('button').evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-disabled'))), ['true', 'true'])
})

test('composer: the Enter that chooses a word of an input method does not send, the next one does', async (t) => {
  const page = await openPage(t, '/runs')
  const posts = countPosts(page)
  const { field } = composer(page)
  const chrome = await page.context().newCDPSession(page)
  await field.focus()
  for (const word of ['tiếng', '你好']) {
    await chrome.send('Input.imeSetComposition', { text: word, selectionStart: word.length, selectionEnd: word.length })
    // What Chrome gives the page while an input method has the key.
    await chrome.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 229 })
    await chrome.send('Input.insertText', { text: word })
  }
  await page.waitForTimeout(300)
  assert.deepEqual([posts.length, await field.inputValue()], [0, 'tiếng你好'])
  await page.keyboard.press('Shift+Enter')
  await page.keyboard.type('refuse')
  await page.keyboard.press('Enter')
  await composer(page).alert.waitFor()
  assert.deepEqual([posts.length, await field.inputValue()], [1, 'tiếng你好\nrefuse'])
})

test('composer: the server gets the text, the files, the model and what the person allows, and a refusal keeps them', async (t) => {
  const page = await openPage(t, '/runs', { reducedMotion: 'reduce' })
  const { form, field, alert } = composer(page)
  await field.fill('  refuse this  ')
  await form.locator('input[type="file"]').setInputFiles([
    { name: 'plan.txt', mimeType: 'text/plain', buffer: Buffer.from('four') },
    { name: 'wrong.txt', mimeType: 'text/plain', buffer: Buffer.from('x') },
  ])
  await form.getByRole('button', { name: 'Remove wrong.txt' }).click()
  await form.getByRole('combobox', { name: 'Model' }).selectOption('careful')
  await form.getByRole('button', { name: 'Permissions' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('dialog', { name: 'Permissions' }).waitFor()
  assert.deepEqual(await axeViolations(page), [])
  await page.getByRole('checkbox', { name: 'Send email' }).check()
  await page.keyboard.press('Escape')
  await form.getByText('Read the shared folder, Send email', { exact: true }).waitFor()
  await form.getByRole('button', { name: 'Send' }).click()
  await alert.waitFor()
  assert.deepEqual(JSON.parse(await alert.textContent()), { text: 'refuse this', files: [['plan.txt', 4]], model: 'careful', permissions: ['read', 'mail'] })
  assert.equal(await field.inputValue(), '  refuse this  ')
  assert.deepEqual(await form.getByRole('listitem').evaluateAll((rows) => rows.map((row) => row.textContent)), ['plan.txt'])
  assert.deepEqual(await axeViolations(page), [])
})

test('composer: a held Enter sends once, and the text empties when the server accepts', async (t) => {
  const page = await openPage(t, '/runs')
  const posts = countPosts(page)
  const { field } = composer(page)
  await field.fill('Write the posts')
  for (let press = 0; press < 8; press++) {
    await page.keyboard.down('Enter')
    await page.waitForTimeout(150)
  }
  await page.keyboard.up('Enter')
  await page.waitForFunction(() => document.querySelector('[data-case="composer"] textarea').value === '')
  assert.equal(posts.length, 1)
  assert.equal(await field.evaluate((element) => element === document.activeElement), true)
})

test('composer: on a touch screen Enter starts a new line, and the button sends', async (t) => {
  const page = await openPage(t, '/runs', { hasTouch: true, isMobile: true, viewport: { width: 360, height: 700 } })
  const posts = countPosts(page)
  const { form, field } = composer(page)
  await field.fill('Write the posts')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(300)
  assert.deepEqual([posts.length, await field.inputValue()], [0, 'Write the posts\n'])
  await form.getByRole('button', { name: 'Send' }).tap()
  await page.waitForFunction(() => document.querySelector('[data-case="composer"] textarea').value === '')
  assert.equal(posts.length, 1)
})

test('answer: the caret blinks while the text grows, and stands still with reduced motion', async (t) => {
  for (const [reducedMotion, count] of [['no-preference', 1], ['reduce', 0]]) {
    const page = await openPage(t, '/runs', { reducedMotion })
    assert.equal(await inCase(page, 'answer').evaluate((answer) => answer.getAnimations({ subtree: true }).length), count, reducedMotion)
  }
})

test('runs: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/runs', 'main :not(path, svg, option, [hidden])'), [])
})

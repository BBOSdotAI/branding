// The approval card with Server Actions. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { axeViolations, bareDifferences, openPage, readStyles } from './consumer-browser.mjs'

const inCase = (page, name) => page.locator(`[data-case="${name}"]`)

test('approvals: a Server Action that accepts gets one decision, even on a double click, and the card stays locked', async (t) => {
  const page = await openPage(t, '/approvals')
  const posts = []
  page.on('request', (request) => { if (request.method() === 'POST') posts.push(request.url()) })
  const card = inCase(page, 'pending')
  await card.getByRole('button', { name: 'Approve' }).dblclick()
  await card.getByRole('button', { name: 'Approving' }).click({ force: true })
  // Next sends the actions one at a time, so a second POST would only leave after the first answer.
  await page.waitForTimeout(2000)
  assert.equal(posts.length, 1)
  assert.deepEqual(await card.getByRole('button').evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-disabled'))), ['true', 'true'])
  await card.getByRole('button', { name: 'Reject' }).click({ force: true })
  assert.equal(await page.getByRole('dialog').count(), 0)
})

test('approvals: a held Enter sends one decision, even when the server refuses at once', async (t) => {
  const page = await openPage(t, '/approvals')
  const posts = []
  page.on('request', (request) => { if (request.method() === 'POST') posts.push(request.url()) })
  await inCase(page, 'refused').getByRole('button', { name: 'Approve' }).focus()
  // Every "down" after the first is a key repeat.
  for (let press = 0; press < 8; press++) {
    await page.keyboard.down('Enter')
    await page.waitForTimeout(150)
  }
  await page.keyboard.up('Enter')
  assert.equal(posts.length, 1)
})

test('approvals: a Server Action that redirects has accepted', async (t) => {
  const page = await openPage(t, '/approvals')
  const card = inCase(page, 'redirected')
  await card.getByRole('button', { name: 'Approve' }).click()
  await page.waitForURL(/decided=r3/)
  await page.waitForTimeout(500)
  assert.equal(await card.getByRole('alert').count(), 0)
  await card.getByRole('button', { name: 'Approving' }).waitFor()
})

test('approvals: a Server Action that refuses is shown, and a rejection by keyboard sends the revision and the reason', async (t) => {
  const page = await openPage(t, '/approvals', { reducedMotion: 'reduce' })
  const card = inCase(page, 'refused')
  const alert = card.getByRole('alert')
  await card.getByRole('button', { name: 'Approve' }).click()
  await alert.getByText('Refused r2 at revision 3', { exact: true }).waitFor()
  const reject = card.getByRole('button', { name: 'Reject' })
  await reject.focus()
  await page.keyboard.press('Enter')
  await page.getByRole('dialog', { name: 'Reject request' }).waitFor()
  assert.deepEqual(await axeViolations(page), [])
  await page.waitForFunction(() => document.activeElement.tagName === 'TEXTAREA')
  await page.keyboard.type('  Not now  ')
  await page.keyboard.press('Tab') // Cancel
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  await alert.getByText('Refused r2 at revision 3: Not now', { exact: true }).waitFor()
  await page.waitForFunction(() => document.activeElement.textContent === 'Reject')
  assert.deepEqual(await axeViolations(page), [])
})

test('approvals: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/approvals', 'main :not(path, circle, svg)'), [])
})

test('approvals: a theme on a part of the page reaches the card and, with "container", its dialog', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  await pick('[data-case="approval"] dt', { color: probe('muted') })
  await pick('[data-case="approval"] h4', { color: probe('muted'), 'font-size': probe('size-small') })
  await inCase(page, 'approval').getByRole('button', { name: 'Reject' }).click()
  await pick('[role="dialog"] textarea', { 'background-color': probe('field'), 'border-top-width': probe('stroke') })
})

// The approval card next to the old kit, and with Server Actions. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { OLD_APPROVALS, OLD_REJECT } from './consumer-approvals-page.mjs'
import { axeViolations, bareDifferences, compareElements, openOldKit, openPage, readStyles } from './consumer-browser.mjs'

const SHARED = [[':scope', ':scope'], [':scope > [role="status"]', ':scope > [role="status"]'], ['h3', 'h3'], ['dl', 'dl'], ['dt', 'dt'], ['dd', 'dd']]
const DECIDED = [...SHARED, ['[role="status"] > strong', 'strong'], ['[role="status"] > svg', '[role="status"] > svg']]
// [here, in the old kit], inside the element of the case.
const PARTS = {
  pending: [...SHARED, ['[role="status"] > span', '[role="status"] > span'], ['h4', 'h4'], ['li a', 'li a'], [':scope > div:last-child', ':scope > .os-row:last-child'], [':scope > div:last-child > button', ':scope > .os-row:last-child > button']],
  approved: DECIDED,
  rejected: DECIDED,
  expired: DECIDED,
}
const inCase = (page, name) => page.locator(`[data-case="${name}"]`)

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: the approval cards have the computed styles and the boxes of the old kit`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/approvals', options), openOldKit(t, OLD_APPROVALS, options)])
    const all = []
    for (const [name, parts] of Object.entries(PARTS)) {
      for (const [here, there] of parts) all.push(...await compareElements(`${name} ${here}`, inCase(page, name).locator(here), inCase(old, name).locator(there)))
    }
    assert.deepEqual(all, [])
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    if (options.hasTouch) {
      for (const button of await page.getByRole('button').all()) assert.ok((await button.boundingBox()).height >= 44)
    }
  })
}

test('approvals: the fields of the reject dialog look as in the old kit', async (t) => {
  const options = { reducedMotion: 'reduce' }
  const [page, old] = await Promise.all([openPage(t, '/approvals', options), openOldKit(t, OLD_REJECT, options)])
  await old.evaluate(() => document.querySelector('dialog').showModal())
  await inCase(page, 'pending').getByRole('button', { name: 'Reject' }).click()
  await page.getByRole('dialog').waitFor()
  await page.mouse.move(999, 699)
  const all = []
  for (const part of ['h2', 'p', 'label', 'textarea', 'button[type="submit"]', 'button[type="button"]']) {
    // Kept: a native <dialog> sets user-select, and a heading or a paragraph without padding has no use for box-sizing.
    all.push(...await compareElements(part, page.getByRole('dialog').locator(part), old.locator('dialog').locator(part), /^(user-select|box-sizing):/))
  }
  assert.deepEqual(all, [])
})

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
  await pick('[role="dialog"] textarea', { 'border-top-color': probe('border-strong'), 'border-top-width': probe('stroke') })
})

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { useChrome } from './chrome.mjs'

const { outputFiles: [bundle] } = await build({
  entryPoints: [fileURLToPath(new URL('approval-card-page.tsx', import.meta.url))],
  tsconfig: fileURLToPath(new URL('../tsconfig.json', import.meta.url)),
  bundle: true,
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const openPage = useChrome()

async function openCard() {
  const page = await openPage()
  await page.setContent('<link rel="stylesheet" href="https://kit.test/tokens.css"><link rel="stylesheet" href="https://kit.test/88os.css"><main></main>')
  await page.addScriptTag({ content: bundle.text })
  return {
    page,
    approve: page.locator('.os-card > .os-row > button').nth(0),
    reject: page.locator('.os-card > .os-row > button').nth(1),
    dialog: page.locator('dialog'),
    reason: page.locator('textarea'),
    submit: page.locator('dialog [type=submit]'),
    error: page.locator('[role=alert]'),
    calls: () => page.evaluate(() => window.calls),
    show: (props) => page.evaluate((next) => window.show(next), props),
  }
}

test('a double click sends one request and locks both buttons until the status changes', async () => {
  const { page, approve, reject, dialog, calls, show } = await openCard()
  await approve.dblclick()
  assert.deepEqual(await calls(), [['approve', 'r12', 7]])
  assert.equal(await approve.textContent(), 'Approving')
  assert.equal(await approve.getAttribute('aria-busy'), 'true')
  await reject.click({ force: true })
  assert.equal(await dialog.evaluate((node) => node.open), false)
  await page.evaluate(() => window.answer())
  await approve.click({ force: true })
  assert.equal((await calls()).length, 1, 'accepted, but the new status is not here yet')
  await show({ status: 'approved', decidedBy: '@admin' })
  assert.match(await page.locator('.os-card').innerText(), /^Approved[^]*@admin/)
  assert.equal(await page.locator('button').count(), 0)
})

test('a refusal and a lost connection are shown, and both can be tried again', async () => {
  const { page, approve, error, calls } = await openCard()
  await approve.click()
  await page.evaluate(() => window.answer('The request has expired.'))
  assert.equal(await error.textContent(), 'The request has expired.')
  await approve.click()
  assert.equal(await error.count(), 0)
  await page.evaluate(() => window.lose())
  assert.match(await error.textContent(), /Check your connection/)
  await approve.click()
  assert.equal((await calls()).length, 3)
})

test('a reject needs a reason and sends the revision that was on screen when the dialog opened', async () => {
  const { reject, dialog, reason, submit, calls, show } = await openCard()
  await show({ revision: 8 })
  await reject.click()
  await submit.click()
  await reason.fill('   ')
  await submit.click()
  assert.equal(await dialog.evaluate((node) => node.open), true)
  assert.deepEqual(await calls(), [])
  await show({ revision: 9 })
  await reason.fill('  Wrong date  ')
  await submit.click()
  assert.deepEqual(await calls(), [['reject', 'r12', 8, 'Wrong date']])
})

test('another request starts without the lock, the error and the reason of the last one', async () => {
  const { page, approve, reject, reason, error, calls, show } = await openCard()
  await approve.click()
  await page.evaluate(() => window.answer('You may not approve this.'))
  await reject.click()
  await reason.fill('for r12')
  await show({ requestId: 'r13', revision: 1 })
  assert.equal(await error.count(), 0)
  assert.equal(await reason.inputValue(), '')
  await approve.click()
  assert.deepEqual((await calls()).at(-1), ['approve', 'r13', 1])
  await show({ requestId: 'r14' })
  assert.equal(await approve.getAttribute('aria-disabled'), null)
})

test('what the agent prepared shows above the error and the buttons, and stays after the decision', async () => {
  const { page, approve, show } = await openCard()
  await approve.click()
  await page.evaluate(() => window.answer('The request has expired.'))
  const parts = () => page.locator('.os-card').evaluate((card) => [...card.children].map((node) => node.dataset.content ?? (node.role || node.localName)))
  assert.deepEqual(await parts(), ['status', 'h3', 'dl', 'h4', 'content', 'alert', 'div', 'dialog'])
  await show({ status: 'approved' })
  assert.deepEqual(await parts(), ['status', 'h3', 'dl', 'h4', 'content'])
})

test('a person who may not decide sees no buttons', async () => {
  const { page, show } = await openCard()
  await show({ onApprove: undefined, onReject: undefined })
  assert.match(await page.locator('.os-card').innerText(), /Publish 12 posts/)
  assert.equal(await page.locator('button').count(), 0)
})

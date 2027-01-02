// The live examples on the pages of the patterns.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { axeViolations, openPage, settled } from './site.mjs'

const open = async (t, name) => {
  const page = await openPage(t, `/en/docs/patterns/${name}`)
  return { page, demo: page.getByRole('group', { name: /^Preview: / }) }
}

test('the code of an example is the file that runs', async (t) => {
  for (const name of ['forms', 'agent-approval', 'empty-loading-and-error', 'lists-and-tables']) {
    const { page } = await open(t, name)
    await page.getByRole('tab', { name: 'Code' }).click()
    const source = readFileSync(new URL(`../components/docs/demos/${name}.tsx`, import.meta.url), 'utf8').replaceAll('\r\n', '\n').trimEnd()
    assert.equal(await page.getByRole('tabpanel').first().locator('pre code').first().textContent(), source, name)
  }
})

test('forms: the errors are beside their fields, the first wrong one has the focus, and the server can refuse', async (t) => {
  const { page, demo } = await open(t, 'forms')
  const [title, email, send] = [demo.getByLabel('Title'), demo.getByLabel('Owner’s email'), demo.getByRole('button', { name: 'Create task' })]
  await send.click()
  assert.deepEqual([await title.getAttribute('aria-invalid'), await email.getAttribute('aria-invalid')], ['true', 'true'])
  assert.equal(await title.evaluate((field) => field === document.activeElement), true)
  await settled(page)
  assert.deepEqual(await axeViolations(page), [])
  await title.fill('MCP Sync Server')
  await email.fill('lan@example.com')
  await send.click()
  await demo.getByText('A task with this title exists.').waitFor()
  await title.fill('Send the report')
  await send.click()
  await demo.getByRole('status').filter({ hasText: '“Send the report” is in the backlog.' }).waitFor()
})

test('agent approval: an old version is refused, no answer unlocks the buttons, and a rejection has a reason', async (t) => {
  const { page, demo } = await open(t, 'agent-approval')
  await demo.getByRole('radio', { name: 'New version' }).check()
  await demo.getByRole('button', { name: 'Approve' }).click()
  await demo.getByRole('alert').filter({ hasText: 'This is the new version' }).waitFor()
  await demo.getByText('Reply to this email if you have a question.').waitFor()
  await demo.getByRole('radio', { name: 'Offline' }).check()
  await demo.getByRole('button', { name: 'Approve' }).click()
  await demo.getByText('Could not send the decision').waitFor()
  await demo.getByRole('radio', { name: 'Accepts' }).check()
  await demo.getByRole('button', { name: 'Reject' }).click()
  await page.getByRole('dialog').getByLabel('Reason').fill('The price is wrong.')
  await page.getByRole('dialog').getByRole('button', { name: 'Reject request' }).click()
  await demo.getByText('The price is wrong.').waitFor()
  await demo.getByRole('button', { name: 'Start again' }).click()
  await demo.getByRole('button', { name: 'Approve' }).waitFor()
})

test('empty, loading and error: each state says what it is, and its action leads on', async (t) => {
  const { demo } = await open(t, 'empty-loading-and-error')
  const list = demo.getByRole('list', { name: 'Tasks' })
  await demo.getByRole('radio', { name: 'Empty' }).check()
  await demo.getByRole('button', { name: 'Create task' }).click()
  await list.waitFor()
  await demo.getByRole('radio', { name: 'Error' }).check()
  await demo.getByRole('alert').waitFor()
  await demo.getByRole('button', { name: 'Try again' }).click()
  await list.waitFor()
})

test('lists and tables: a filter without a match says so, and one button clears it', async (t) => {
  const { demo } = await open(t, 'lists-and-tables')
  const rows = demo.locator('tbody tr')
  const all = await rows.count()
  await demo.getByLabel('Find a task').fill('zzzz')
  const clear = demo.getByRole('button', { name: 'Clear filters' })
  await clear.waitFor()
  assert.match(await demo.getByRole('status').textContent(), /^0 of 8 tasks/)
  await clear.click()
  assert.equal(await rows.count(), all)
  await demo.getByRole('button', { name: 'Page 2' }).click()
  assert.equal(await rows.count(), 8 - all)
})

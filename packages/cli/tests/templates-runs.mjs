// The checks of the run history: its rows, its filter and the states of a list.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { assertAccessible, focused, openPage, press } from './templates-app.mjs'

const rowsOf = (page) => page.locator('tbody tr')

test('run history: times and money are formatted from the values, and every run links to itself', async (t) => {
  const page = await openPage(t, '/run-history', 1280, { timezoneId: 'UTC' })
  const row = (agent) => rowsOf(page).filter({ hasText: agent })
  await row('Research Agent').waitFor()
  assert.equal(await rowsOf(page).count(), 5)
  assert.match(await row('Research Agent').textContent(), /Running22 Dec( 2026)?, 09:05 UTCUS\$0\.42/)
  assert.match(await row('Content Agent').textContent(), /Failed.*< US\$0\.01/)
  assert.match(await row('Sales Agent').textContent(), /QueuedNot startedn\/a/)
  assert.equal(await row('Content Agent').getByRole('link').getAttribute('href'), '#run-1040')
})

test('run history: the filter works from the keyboard and "no match" can be cleared', async (t) => {
  const page = await openPage(t, '/run-history', 320)
  const filter = page.getByLabel('Status', { exact: true })
  await rowsOf(page).filter({ hasText: 'Research Agent' }).waitFor()

  await press(filter, 'c') // Cancelled: no example run has it
  await page.getByText('No runs with this status.').waitFor()
  const status = page.locator('main [role=status]')
  const says = async (words) => assert.equal((await status.textContent()), words)
  await says('Cancelled: 0')
  await assertAccessible(page, 'no match')
  await press(page.getByRole('button', { name: 'Show all statuses' }))
  assert.equal(await rowsOf(page).count(), 5)
  assert.equal(await filter.inputValue(), '')
  assert.ok(await focused(filter))
  await says('All statuses: 5')

  await filter.selectOption('failed')
  await says('Failed: 1')
  assert.equal(await rowsOf(page).count(), 1)
  assert.match(await rowsOf(page).textContent(), /Content Agent/)
})

test('run history: loading, a load error with "Try again", then nothing yet', async (t) => {
  const page = await openPage(t, '/run-history-states')
  const loading = page.getByRole('status').filter({ hasText: 'Loading runs' })
  const alert = page.locator('main [role=alert]')
  const answer = async (call) => {
    await page.waitForFunction((call) => window.asked === call, call)
    await page.evaluate(() => window.answer())
  }
  await loading.waitFor()
  await assertAccessible(page, 'loading')

  await answer(1)
  await alert.filter({ hasText: 'Could not load the runs' }).waitFor()
  await assertAccessible(page, 'load error')

  await press(page.getByRole('button', { name: 'Try again' }))
  await loading.waitFor()
  assert.ok(await focused(page.getByLabel('Status', { exact: true })))

  await answer(2)
  await page.getByRole('heading', { name: 'No runs yet' }).waitFor()
  assert.equal(await page.getByRole('link', { name: 'Start a run' }).count(), 1)
  assert.equal(await alert.count(), 0)
  await assertAccessible(page, 'nothing yet')
})

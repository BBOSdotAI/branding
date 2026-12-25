// Run with "pnpm check:consumer". Needs Chrome on this computer.
// SHOTS=<folder> also saves a screenshot of each screen there.
import assert from 'node:assert/strict'
import { Client } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'
import { join } from 'node:path'
import { test } from 'node:test'
import { app, assertAccessible, checked, focused, names, openPage, press, warnsBeforeLeaving } from './templates-app.mjs'
import './templates-others.mjs'
import './templates-runs.mjs'

test('a project with the added templates passes "88os check"', () => {
  assert.match(checked, /0 errors, 0 warnings, 0 os-allow/)
})

test('the installed CLI answers over MCP', async (t) => {
  const client = new Client({ name: 'test', version: '1.0.0' })
  t.after(() => client.close())
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [join(app.dir, 'node_modules/@88os/cli/bin/88os.mjs'), 'mcp'] }))
  const { content } = await client.callTool({ name: 'get_template', arguments: { name: 'login' } })
  assert.equal(content.length, 3)
})

// The cover and the slide have a size of their own: templates-others.mjs checks them at it.
for (const name of names.filter((name) => !['social-cover', 'pitch-slide'].includes(name))) {
  for (const width of [1280, 320]) {
    test(`${name} at ${width}px is accessible and does not scroll sideways`, async (t) => {
      const page = await openPage(t, `/${name}`, width)
      await assertAccessible(page, name)
      if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `${name}-${width}.png`), fullPage: true })
    })
  }
}

test('login: the browser checks the fields, a refusal is said once and typing clears it', async (t) => {
  const page = await openPage(t, '/login')
  const [email, password, alert] = [page.getByLabel('Email'), page.getByLabel('Password'), page.locator('main [role=alert]')]
  await press(email)
  assert.equal(await alert.textContent(), '')

  await email.fill('member@example.com')
  await password.fill('secret')
  await email.press('Enter')
  await alert.filter({ hasText: 'Wrong email or password' }).waitFor()
  assert.ok(await focused(password))
  for (const field of [email, password]) assert.equal(await field.getAttribute('aria-invalid'), 'true')
  await assertAccessible(page, 'refused')

  await password.press('a')
  assert.equal(await alert.textContent(), '')
  assert.notEqual(await email.getAttribute('aria-invalid'), 'true')
})

test('login: once the server says nothing, the person leaves the page', async (t) => {
  const page = await openPage(t, '/login-connected')
  await page.getByLabel('Email').fill('member@example.com')
  await page.getByLabel('Password').fill('secret')
  await page.getByLabel('Password').press('Enter')
  await page.waitForURL(`${app.url}/`)
})

test('settings: errors are on the field, a refused save keeps the changes and "Discard" takes them back', async (t) => {
  const page = await openPage(t, '/settings-form')
  const [name, address, report] = ['Workspace name', 'Address', 'Weekly report email'].map((label) => page.getByLabel(label, { exact: true }))
  const [save, discard] = ['Save changes', 'Discard'].map((label) => page.getByRole('button', { name: label }))
  const [state, alert] = [page.getByRole('status'), page.locator('.settings-save [role=alert]')]
  assert.equal(await state.textContent(), 'No changes')
  assert.ok(await save.isDisabled() && await discard.isDisabled())
  assert.equal(await warnsBeforeLeaving(page), false)

  await name.fill(' ')
  assert.equal(await state.textContent(), 'Unsaved changes')
  assert.equal(await warnsBeforeLeaving(page), true)
  await report.fill('nobody')
  await report.press('Enter')
  assert.ok(await focused(name))
  assert.equal(await name.getAttribute('aria-invalid'), 'true')
  assert.equal(await report.getAttribute('aria-invalid'), 'true')
  await assertAccessible(page, 'errors')
  await name.fill('88OS Lab')
  assert.notEqual(await name.getAttribute('aria-invalid'), 'true')
  await report.fill('')
  assert.notEqual(await report.getAttribute('aria-invalid'), 'true')

  await address.fill('Lab Core')
  await address.press('Enter')
  assert.ok(await focused(address))
  await page.getByText('Use only lowercase letters').waitFor()
  await address.fill('88os-lab')

  await press(save)
  await alert.filter({ hasText: 'Could not save the changes' }).waitFor()
  assert.ok(await focused(save))
  assert.equal(await name.inputValue(), '88OS Lab')
  assert.equal(await state.textContent(), 'Unsaved changes')

  await press(discard)
  assert.equal(await name.inputValue(), '88OS Core')
  assert.equal(await address.inputValue(), '88os-core')
  assert.equal(await report.inputValue(), 'team@example.com')
  assert.equal(await state.textContent(), 'No changes')
  assert.ok(await focused(state))
  assert.equal(await alert.textContent(), '')
  assert.ok(await save.isDisabled())
  assert.equal(await warnsBeforeLeaving(page), false)

  await press(page.getByLabel('Payments and deletes only'), 'Space')
  assert.equal(await state.textContent(), 'Unsaved changes')
})

test('settings: the delete dialog wants the address, and gives the focus back', async (t) => {
  const page = await openPage(t, '/settings-form', 320)
  const trigger = page.getByRole('button', { name: 'Delete workspace' })
  const dialog = page.getByRole('dialog')
  const confirm = dialog.getByLabel('Workspace address')

  await press(trigger)
  await dialog.waitFor()
  await confirm.and(page.locator(':focus')).waitFor()
  await assertAccessible(page, 'delete dialog')
  await confirm.fill('wrong')
  await confirm.press('Enter')
  assert.ok(await dialog.isVisible())
  await confirm.fill('88os-core')
  await confirm.press('Enter')
  await dialog.waitFor({ state: 'detached' })
  assert.ok(await focused(trigger))

  await press(trigger)
  assert.equal(await confirm.inputValue(), '')
  await confirm.press('Escape')
  await dialog.waitFor({ state: 'detached' })
})

test('settings: what is saved becomes the value to go back to', async (t) => {
  const page = await openPage(t, '/settings-form-connected')
  const address = page.getByLabel('Address', { exact: true })
  const state = page.getByRole('status')
  await address.fill('88os-lab')
  await press(page.getByRole('button', { name: 'Save changes' }))
  await state.filter({ hasText: 'Changes saved' }).waitFor()
  assert.ok(await focused(state))
  assert.ok(await page.getByRole('button', { name: 'Save changes' }).isDisabled())
  assert.equal(await warnsBeforeLeaving(page), false)

  await address.fill('88os-other')
  await press(page.getByRole('button', { name: 'Discard' }))
  assert.equal(await address.inputValue(), '88os-lab')
  await press(page.getByRole('button', { name: 'Delete workspace' }))
  await page.getByRole('dialog').getByText('88os-lab').waitFor()
})

test('dashboard: the numbers under the chart and the table can be reached by keyboard', async (t) => {
  const page = await openPage(t, '/task-dashboard', 320)
  await press(page.getByText('View data'))
  assert.equal(await page.locator('figure tbody tr').count(), 7)
  assert.ok(await page.locator('figure tbody tr').first().isVisible())
  const table = page.getByRole('region', { name: 'Tasks that need attention' })
  await table.focus()
  await page.keyboard.press('ArrowRight')
  await page.waitForFunction(() => document.querySelector('[role=region]').scrollLeft > 0)
})

test('board: "Create task" wants a title, closes and gives the focus back', async (t) => {
  const page = await openPage(t, '/kanban-board', 320)
  const trigger = page.getByRole('button', { name: 'Create task' })
  const dialog = page.getByRole('dialog')
  const title = dialog.getByLabel('Task title')
  assert.equal(await page.locator('article').count(), 10)

  await press(trigger)
  await title.and(page.locator(':focus')).waitFor()
  await assertAccessible(page, 'create dialog')
  await title.press('Enter')
  assert.ok(await dialog.isVisible())
  await title.fill('Write the release notes')
  await title.press('Enter')
  await dialog.waitFor({ state: 'detached' })
  assert.ok(await focused(trigger))

  await press(trigger)
  assert.equal(await title.inputValue(), '')
  await press(dialog.getByRole('button', { name: 'Cancel' }))
  await dialog.waitFor({ state: 'detached' })
})

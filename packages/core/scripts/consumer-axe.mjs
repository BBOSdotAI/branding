// The accessibility rules a tool can check, on the pages that look like a project. /themed and /probe have loud test colours.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, openPage } from './consumer-browser.mjs'

for (const path of ['/', '/forms', '/cards', '/agents', '/approvals', '/data', '/navigation', '/overlays', '/palette', '/passed']) {
  test(`axe: no WCAG A or AA violation on ${path}`, async (t) => {
    const page = await openPage(t, path, { reducedMotion: 'reduce' })
    assert.deepEqual(await axeViolations(page), [])
  })
}

test('axe: no WCAG A or AA violation with the dialog open', async (t) => {
  const page = await openPage(t, '/', { reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Reject' }).click()
  await page.getByRole('dialog', { name: 'Reject task' }).waitFor()
  assert.deepEqual(await axeViolations(page), [])
})

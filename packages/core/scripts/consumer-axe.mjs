// The accessibility rules a tool can check, on the pages that look like a project. /themed and /probe have loud test colours.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { axeViolations, openPage } from './consumer-browser.mjs'

export const LOOKS_LIKE_A_PROJECT = ['/', '/forms', '/cards', '/agents', '/approvals', '/brand', '/controls', '/data', '/navigation', '/overlays', '/palette', '/passed', '/runs', '/workflow', '/particles', '/reveal']

for (const path of LOOKS_LIKE_A_PROJECT) {
  test(`axe: no WCAG A or AA violation on ${path}`, async (t) => {
    const page = await openPage(t, path, { reducedMotion: 'reduce' })
    assert.deepEqual(await axeViolations(page), [])
  })
}

test('axe: no WCAG A or AA violation with the numbers of the charts open', async (t) => {
  const page = await openPage(t, '/data', { reducedMotion: 'reduce' })
  for (const toggle of await page.locator('summary').all()) await toggle.click()
  assert.deepEqual(await axeViolations(page), [])
})

test('axe: no WCAG A or AA violation with the dialog open', async (t) => {
  const page = await openPage(t, '/', { reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Reject' }).click()
  await page.getByRole('dialog', { name: 'Reject task' }).waitFor()
  assert.deepEqual(await axeViolations(page), [])
})

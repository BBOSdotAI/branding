// The controls and the parts of a run take the theme of the part of the page they are in. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { openPage, readStyles } from './consumer-browser.mjs'

const probe = (name) => PROBE[`--os-${name}`]

test('runs: a theme on a part of the page reaches them and, with "container", what they open', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  await pick('[role="switch"]', { 'border-top-color': 'rgba(0, 0, 0, 0)', 'background-color': probe('border-strong') })
  await pick('[data-case="avatar"]', { 'background-color': probe('surface-raised'), 'font-size': probe('size-small') })
  await pick('[data-case="run"] li p', { 'font-size': probe('size-body') })
  await pick('[data-case="run"] li div div', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('[data-case="call"]', { 'background-color': probe('surface'), 'border-top-left-radius': probe('radius') })
  await pick('[data-case="call"] pre', { 'background-color': probe('tile'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'font-size': probe('size-small') })
  await pick('[data-case="trail"] blockquote', { 'border-left-color': probe('border-strong'), 'border-left-width': probe('stroke') })
  await pick('[data-case="meter"] dt', { color: probe('muted') })
  await pick('[data-case="meter"] [role="meter"]', { 'background-color': probe('surface-raised'), 'border-top-left-radius': probe('radius-full') })
  await pick('[data-case="answer"] blockquote', { 'border-left-color': probe('border-strong') })
  await pick('[data-case="composer"] textarea', { 'border-top-color': probe('border-strong') })

  const popup = { 'background-color': probe('surface'), color: probe('text'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'box-shadow': 'rgb(1, 100, 200) 0px 0px 1px 0px' }
  for (const [name, role] of [['Probe filter', 'dialog'], ['Probe menu', 'menu'], ['Permissions', 'dialog']]) {
    await page.getByRole('button', { name }).click()
    await page.getByRole(role).waitFor()
    await pick(`[role="${role}"]`, popup)
    await page.keyboard.press('Escape')
    await page.getByRole(role).waitFor({ state: 'detached' })
  }
  await page.getByRole('button', { name: 'Probe hint' }).hover()
  await page.getByRole('tooltip').waitFor()
  await pick('[role="tooltip"]', { 'background-color': probe('text'), color: probe('bg'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'box-shadow': 'none', 'font-size': probe('size-small') })
})

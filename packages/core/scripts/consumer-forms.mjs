// The form fields. consumer.check.mjs imports it, so that one app serves both.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { differences, openPage, readStyles } from './consumer-browser.mjs'

test('forms: from a Server Component, every control is named by its label and described by its messages', async (t) => {
  const page = await openPage(t, '/forms')
  await page.getByRole('textbox', { name: 'Address', description: 'Use only lowercase letters. Old links stop working.' }).waitFor()
  await page.getByRole('combobox', { name: 'Owner', description: 'Choose one.' }).waitFor()
  const colour = page.getByLabel('Project colour')
  assert.equal(await colour.getAttribute('type'), 'color')
  await page.getByText('Task title').click()
  assert.equal(await page.getByRole('textbox', { name: 'Task title' }).evaluate((element) => element === document.activeElement), true)
})

test('forms: a theme cannot make a field or a checkbox row smaller than 44px, the text of a field smaller than 16px or bring motion back', async (t) => {
  const page = await openPage(t, '/themed', { hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  const styles = await readStyles(page.locator('input[name="themed"]'))
  assert.deepEqual([styles['min-height'], styles['font-size'], styles['transition-duration']], ['44px', '16px', '0s'])
  assert.equal((await readStyles(page.locator('label:has([name="themed-tick"])')))['min-height'], '44px')
})

test('forms: with styles.css alone, without base.css, the fields look the same and the browser draws them dark', async (t) => {
  const [page, bare] = await Promise.all([openPage(t, '/forms'), openPage(t, null)])
  const styles = await readFile(new URL('../dist/styles.css', import.meta.url), 'utf8')
  await bare.setContent(`<!doctype html><html lang="en"><style>body { margin: 0 } ${styles}</style><body><main>${await page.locator('main').innerHTML()}</main>`)
  const parts = (target) => target.locator('main > div *')
  const count = await parts(page).count()
  assert.equal(await parts(bare).count(), count)
  const all = []
  for (let index = 0; index < count; index++) {
    // base.css sets the text size adjust of the page.
    const found = differences(await readStyles(parts(bare).nth(index)), await readStyles(parts(page).nth(index))).filter((line) => !line.includes('text-size-adjust'))
    if (found.length) all.push(`${index} -> ${found.join('; ')}`)
  }
  assert.deepEqual(all, [])
  assert.equal((await readStyles(bare.locator('html')))['color-scheme'], 'dark')
})

test('forms: a field of the next page does not take the id of a field that stays', async (t) => {
  const page = await openPage(t, '/nav')
  await page.getByRole('link', { name: 'New task' }).click()
  await page.getByText('Task title').click()
  assert.equal(await page.evaluate(() => document.activeElement.labels?.[0]?.textContent), 'Task title')
  await page.getByRole('textbox', { name: 'Task title', description: 'Keep it short.' }).waitFor()
})

test('forms: a theme on a part of the page reaches every form control in it', async (t) => {
  const page = await openPage(t, '/probe')
  const probe = (name) => PROBE[`--os-${name}`]
  const font = (value) => value.replace(/^"(.+)", serif$/, '"$1", serif')
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick('input[name="plain"]', {
    'min-height': probe('control'), 'padding-top': probe('space-1'), 'padding-left': `${parseFloat(probe('space-1')) * 3}px`, 'border-top-width': probe('stroke'),
    'border-top-color': 'color(srgb 0 0 0 / 0)', 'border-top-left-radius': probe('radius-field'), 'background-color': probe('field'), color: probe('text'),
    'font-family': font(probe('font-sans')), 'font-size': probe('size-ui'), 'transition-duration': ['duration-fast', 'duration-base', 'duration-morph'].map(probe).join(', '), 'transition-timing-function': ['ease', 'ease-out', 'ease-press'].map(probe).join(', '),
  })
  await pick('input[name="wrong"]', { 'outline-color': probe('danger') })
  await pick('textarea', { 'padding-top': probe('space-2') })
  await pick('label[for]', { 'font-size': probe('size-ui') })
  await pick('[id$="-hint"]', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('[id$="-error"]', { color: probe('danger') })
  await pick('input[name="wrong"] ~ [id$="-hint"]', { color: probe('muted') })
  await pick('input[type="checkbox"]', { 'background-color': probe('mark') })
  await pick('fieldset', { 'column-gap': probe('space-4'), color: probe('text') })
  await pick('legend', { 'font-size': probe('size-ui'), 'font-family': font(probe('font-sans')) })
  await pick('fieldset label', { 'min-height': probe('control'), 'column-gap': probe('space-2'), 'font-size': probe('size-ui'), 'font-family': font(probe('font-sans')), color: probe('text') })
})

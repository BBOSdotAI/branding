// The form fields next to the old kit. consumer.check.mjs imports it, so that one app serves both.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { differences, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import { FIELDS } from './consumer-forms-page.mjs'

/** In the page, not in the window: a hover may scroll, and the two pages do not have the same height. */
const box = (locator) => locator.evaluate((element) => {
  const { x, y, width, height } = element.getBoundingClientRect()
  return [x + scrollX, y + scrollY, width, height].map(Math.round)
})

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
})) {
  test(`${device}: every field has the computed styles and the box of the old kit, at rest, on hover and with the focus`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/forms', options), openOldKit(t, Object.values(FIELDS).map(([, markup]) => markup).join(''), options)])
    const all = []
    for (const name of Object.keys(FIELDS)) {
      const controls = [page, old].map((target) => target.locator(`[data-case="${name}"]`))
      const compare = async (state, select) => {
        const [now, before] = controls.map(select)
        assert.equal(await now.count(), await before.count(), `${name} ${state}`)
        for (let index = 0; index < await now.count(); index++) {
          const found = differences(await readStyles(now.nth(index)), await readStyles(before.nth(index)))
          const boxes = await Promise.all([box(now.nth(index)), box(before.nth(index))])
          if (boxes[0].join() !== boxes[1].join()) found.push(`box: ${boxes[0]}, was ${boxes[1]}`)
          if (found.length) all.push(`${name} ${state} ${index} -> ${found.join('; ')}`)
        }
      }
      await compare('wrapper', (control) => control.locator('..'))
      await compare('label and messages', (control) => control.locator('..').locator(':scope > :not(input, select, textarea)'))
      await compare('at rest', (control) => control)
      await Promise.all(controls.map((locator) => locator.hover({ force: true })))
      await compare('on hover', (control) => control)
      await Promise.all([page, old].map((target) => target.mouse.move(999, 699)))
      await Promise.all([page, old].map((target) => target.keyboard.press('Shift')))
      await Promise.all(controls.map((locator) => locator.focus()))
      await compare('with the focus', (control) => control)
    }
    assert.deepEqual(all, [])
  })
}

test('forms: from a Server Component, every control is named by its label and described by its messages', async (t) => {
  const page = await openPage(t, '/forms')
  await page.getByRole('textbox', { name: 'Address', description: 'Use only lowercase letters. Old links stop working.' }).waitFor()
  await page.getByRole('combobox', { name: 'Owner', description: 'Choose one.' }).waitFor()
  const colour = page.getByLabel('Project colour')
  assert.equal(await colour.getAttribute('type'), 'color')
  await page.getByText('Task title').click()
  assert.equal(await page.getByRole('textbox', { name: 'Task title' }).evaluate((element) => element === document.activeElement), true)
})

test('forms: a theme cannot make a field smaller than 44px, its text smaller than 16px or bring motion back', async (t) => {
  const page = await openPage(t, '/themed', { hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  const styles = await readStyles(page.locator('input[name="themed"]'))
  assert.deepEqual([styles['min-height'], styles['font-size'], styles['transition-duration']], ['44px', '16px', '0s'])
})

test('forms: with styles.css alone, without base.css, the fields look the same and the browser draws them dark', async (t) => {
  const [page, bare] = await Promise.all([openPage(t, '/forms'), openPage(t, null)])
  const styles = await readFile(new URL('../dist/styles.css', import.meta.url), 'utf8')
  await bare.setContent(`<!doctype html><html lang="en"><style>body { margin: 0 } ${styles}</style><body><main>${await page.locator('main').innerHTML()}</main>`)
  const parts = (target) => target.locator('main > div > *')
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

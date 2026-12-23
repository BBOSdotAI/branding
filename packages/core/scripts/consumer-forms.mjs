// The form fields next to the old kit. consumer.check.mjs imports it, so that one app serves both.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { differences, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import { CHOICES, FIELDS } from './consumer-forms-page.mjs'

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

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: checkboxes, radios and their groups have the computed styles and the boxes of the old kit`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/forms', options), openOldKit(t, `<div data-choices style="display: grid">${CHOICES[1]}</div>`, options)])
    const [now, before] = [page, old].map((target) => target.locator('[data-choices] *'))
    const count = await before.count()
    assert.equal(await now.count(), count)
    // The forms above push the group down on the new page: boxes are compared from the corner of the group.
    const place = (locator) => locator.evaluate((element) => {
      const [own, group] = [element, element.closest('[data-choices]')].map((node) => node.getBoundingClientRect())
      return [own.x - group.x, own.y - group.y, own.width, own.height].map(Math.round)
    })
    const all = []
    const compare = async (index, state) => {
      const tag = await now.nth(index).evaluate((element) => element.tagName)
      // The text is in a span the kit does not have a class for: only base.css of the kit sets its box sizing.
      const found = differences(await readStyles(now.nth(index)), await readStyles(before.nth(index))).filter((line) => tag !== 'SPAN' || !line.startsWith('box-sizing: content-box'))
      const boxes = await Promise.all([place(now.nth(index)), place(before.nth(index))])
      if (boxes[0].join() !== boxes[1].join()) found.push(`box: ${boxes[0]}, was ${boxes[1]}`)
      if (found.length) all.push(`${index} ${tag} ${state} -> ${found.join('; ')}`)
    }
    for (let index = 0; index < count; index++) await compare(index, 'at rest')
    await Promise.all([page, old].map((target) => target.keyboard.press('Shift')))
    for (let index = 0; index < count; index++) {
      if (!await before.nth(index).evaluate((element) => element.matches('input:enabled'))) continue
      await Promise.all([now.nth(index).focus(), before.nth(index).focus()])
      await compare(index, 'with the focus')
    }
    assert.deepEqual(all, [])
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
}

test('forms: a theme on a part of the page reaches every form control in it', async (t) => {
  const page = await openPage(t, '/probe')
  const probe = (name) => PROBE[`--os-${name}`]
  const font = (value) => value.replace(/^"(.+)", serif$/, '"$1", serif')
  const pick = async (selector, expected) => {
    const styles = await readStyles(page.locator(`.probe ${selector}`).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick('input[name="plain"]', {
    'min-height': probe('control'), 'padding-top': probe('space-1'), 'padding-left': probe('space-4'), 'border-top-width': probe('stroke'),
    'border-top-color': probe('border-strong'), 'border-top-left-radius': probe('radius'), 'background-color': probe('bg'), color: probe('text'),
    'font-family': font(probe('font-sans')), 'font-size': probe('size-ui'), 'transition-duration': probe('duration-fast'), 'transition-timing-function': probe('ease'),
  })
  await pick('input[name="wrong"]', { 'border-top-color': probe('priority-p0') })
  await pick('textarea', { 'padding-top': probe('space-2') })
  await pick('label[for]', { 'font-size': probe('size-ui') })
  await pick('[id$="-hint"]', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('[id$="-error"]', { color: probe('priority-p0') })
  await pick('input[name="wrong"] ~ [id$="-hint"]', { color: probe('muted') })
  await pick('input[type="checkbox"]', { 'accent-color': probe('text') })
  await pick('fieldset', { 'column-gap': probe('space-4'), color: probe('text') })
  await pick('legend', { 'font-size': probe('size-ui'), 'font-family': font(probe('font-sans')) })
  await pick('fieldset label', { 'min-height': probe('control'), 'column-gap': probe('space-2'), 'font-size': probe('size-ui'), 'font-family': font(probe('font-sans')), color: probe('text') })
})

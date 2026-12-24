// Run with "pnpm check:consumer". Needs Chrome on this computer.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { app, differences, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import './consumer-agents.mjs'
import './consumer-approvals.mjs'
import './consumer-axe.mjs'
import './consumer-cards.mjs'
import './consumer-forms.mjs'
import './consumer-navigation.mjs'
import './consumer-overlays.mjs'
import './consumer-palette-keys.mjs'
import './consumer-palette.mjs'

const OLD_CLASS = { primary: 'os-btn-primary', secondary: '', ghost: 'os-btn-ghost', danger: 'os-btn-danger' }
const OLD_STATE = { '': '', disabled: 'disabled', loading: 'aria-busy="true" aria-disabled="true"' }
const CASES = Object.keys(OLD_CLASS).flatMap((variant) => Object.keys(OLD_STATE).map((state) => ({
  name: `${variant} ${state}`,
  old: `<button type="button" class="os-btn ${OLD_CLASS[variant]}" ${OLD_STATE[state]} data-case="${variant} ${state}">Create task</button>`,
})))
CASES.push(
  { name: 'aria-disabled', old: '<button type="button" class="os-btn" aria-disabled="true" data-case="aria-disabled">Create task</button>' },
  { name: 'icon', old: '<button type="button" class="os-btn os-btn-icon" aria-label="Notifications" data-case="icon">N</button>' },
  { name: 'fieldset', old: '<fieldset disabled><button type="button" class="os-btn" data-case="fieldset">Create task</button></fieldset>' },
)

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
})) {
  test(`${device}: every button has the computed styles of the old kit, at rest, on hover and with the focus`, async (t) => {
    const [page, old] = await Promise.all([openPage(t, '/', options), openOldKit(t, CASES.map((entry) => entry.old).join(' '), options)])
    const all = []
    for (const { name } of CASES) {
      const pair = [page, old].map((target) => target.locator(`[data-case="${name}"]`))
      const compare = async (state, pseudo) => {
        const [now, before] = await Promise.all(pair.map((locator) => readStyles(locator, pseudo)))
        const found = differences(now, before)
        if (found.length) all.push(`${name} ${state} ${pseudo ?? ''} -> ${found.join('; ')}`)
      }
      await compare('at rest')
      if (name.endsWith('loading')) await compare('at rest', '::before')
      await Promise.all(pair.map((locator) => locator.hover({ force: true })))
      await compare('on hover')
      await Promise.all([page, old].map((target) => target.mouse.move(999, 699)))
      await Promise.all([page, old].map((target) => target.keyboard.press('Shift')))
      await Promise.all(pair.map((locator) => locator.focus()))
      await compare('with the focus')
    }
    assert.deepEqual(all, [])
  })
}

test('the project wins with a class in "utilities", and its reset in "base" loses', async (t) => {
  const page = await openPage(t, '/')
  const styles = await readStyles(page.locator('[data-case="wide"]'))
  assert.deepEqual([styles['padding-left'], styles['background-color'], styles['border-top-left-radius']], ['40px', 'rgb(8, 8, 8)', '8px'])
})

test('built with Turbopack, and the button is in the HTML from the server', async () => {
  assert.match(app.buildLog, /Turbopack/)
  assert.match(await (await fetch(app.url)).text(), /<button[^>]*data-case="primary "/)
})

test('dialog with the keyboard: opens, keeps the focus inside, closes, gives the focus back', async (t) => {
  const page = await openPage(t, '/')
  const trigger = page.getByRole('button', { name: 'Reject' })
  const dialog = page.getByRole('dialog', { name: 'Reject task' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  await dialog.waitFor()
  for (let press = 0; press < 5; press++) {
    await page.waitForFunction(() => document.querySelector('[role="dialog"]').contains(document.activeElement))
    await page.keyboard.press('Tab')
  }
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'detached' })
  assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
})

test('dialog: covers a sticky bar, and a press outside does not close it', async (t) => {
  const page = await openPage(t, '/')
  await page.getByRole('button', { name: 'Reject' }).click()
  await page.getByRole('dialog').waitFor()
  assert.equal(await page.evaluate(() => document.elementFromPoint(5, 5).closest('header')), null)
  await page.mouse.click(5, 5)
  await page.waitForTimeout(500) // longer than the closing motion
  assert.equal(await page.getByRole('dialog').isVisible(), true)
  await page.getByRole('button', { name: 'Cancel' }).click()
  await page.getByRole('dialog').waitFor({ state: 'detached' })
})

test('dialog: fades in over 320 ms, and not at all with reduced motion', async (t) => {
  for (const [reducedMotion, expected] of [['no-preference', ['opacity 320', 'transform 320']], ['reduce', []]]) {
    const page = await openPage(t, '/', { reducedMotion })
    await page.evaluate(() => {
      window.motion = []
      document.addEventListener('transitionrun', (event) => { if (event.target.matches('[role="dialog"]')) window.motion.push(`${event.propertyName} ${parseFloat(getComputedStyle(event.target).transitionDuration) * 1000}`) })
    })
    await page.getByRole('button', { name: 'Reject' }).click()
    await page.getByRole('dialog').waitFor()
    await page.waitForTimeout(100)
    assert.deepEqual(await page.evaluate(() => window.motion.sort()), expected)
  }
})

// max-width: the browser cuts a <dialog> to 322px on a 360px screen, and the kit asks for 328px.
test('dialog: same place, size and look as the old kit', async (t) => {
  for (const width of [1000, 360]) {
    const options = { viewport: { width, height: 700 }, reducedMotion: 'reduce' }
    const page = await openPage(t, '/', options)
    await page.getByRole('button', { name: 'Reject' }).click()
    const old = await openOldKit(t, `<dialog class="os-dialog" aria-label="old" style="max-width: none"><h2>Reject task</h2><p class="os-muted">The task goes back to In Progress.</p>
      <div class="os-row"><button class="os-btn os-btn-primary">Send back</button><button class="os-btn os-btn-ghost">Cancel</button></div></dialog>`, options)
    await old.locator('dialog').evaluate((element) => element.showModal())
    const read = (target) => target.getByRole('dialog').evaluate((dialog) => {
      const pick = (element, names) => names.map((name) => `${name}: ${getComputedStyle(element).getPropertyValue(name)}`)
      const text = ['font-family', 'font-size', 'font-weight', 'line-height', 'color', 'margin-top', 'text-wrap']
      return [
        ...Object.values(dialog.getBoundingClientRect().toJSON()).map(Math.round),
        ...pick(dialog, [...text.slice(0, 5), 'padding-left', 'border-top', 'border-top-left-radius', 'background-color', 'row-gap', 'overflow-y']),
        ...pick(dialog.querySelector('h2'), text), ...pick(dialog.querySelector('p'), text), ...pick(dialog.querySelector('div'), ['display', 'column-gap']),
      ]
    })
    assert.deepEqual(await read(page), await read(old), `at ${width}`)
  }
})

test('a theme cannot make a touch target smaller than 44px or bring motion back', async (t) => {
  const page = await openPage(t, '/themed', { hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  const [popup, button] = await Promise.all([readStyles(page.getByRole('dialog')), readStyles(page.getByRole('dialog').getByRole('button', { name: 'Cancel' }))])
  assert.deepEqual([popup['transition-duration'], button['min-height']], ['0s', '44px'])
})

test('a theme is a CSS file: --os-* on :root changes both components, and a long dialog stays on the screen', async (t) => {
  const page = await openPage(t, '/themed')
  const dialog = page.getByRole('dialog')
  const [popup, primary] = await Promise.all([readStyles(dialog), readStyles(dialog.getByRole('button', { name: 'Send back' }))])
  assert.deepEqual([popup.color, popup['border-top-left-radius']], ['rgb(1, 2, 3)', '2px'])
  assert.deepEqual([primary['background-color'], primary['border-top-left-radius']], ['rgb(1, 2, 3)', '2px'])
  const box = await dialog.boundingBox()
  assert.ok(box.y >= 0 && box.y + box.height <= 700, JSON.stringify(box))
})

test('the hidden attribute hides a component, as a prop and set on the element', async (t) => {
  const page = await openPage(t, '/hidden')
  // The attribute off and on again, as code with a ref does it.
  const shown = await page.locator('main > *').evaluateAll((elements) => elements.map((element) => [true, false, true].map((hidden) => {
    element.hidden = hidden
    return `${element.tagName} ${getComputedStyle(element).display !== 'none'}`
  })))
  assert.deepEqual(shown, ['BUTTON', 'SPAN', 'DIV', 'LABEL', 'LABEL', 'FIELDSET', 'A', 'ARTICLE', 'DIV', 'DIV', 'SPAN', 'ARTICLE', 'ARTICLE', 'SPAN', 'SPAN', 'ARTICLE', 'ARTICLE', 'ARTICLE', 'UL', 'LI', 'ARTICLE', 'HEADER', 'NAV', 'DIV'].map((tag) => [`${tag} false`, `${tag} true`, `${tag} false`]))
})

test('base.css: the page and the focus ring look like the old kit', async (t) => {
  const [page, old] = await Promise.all([openPage(t, '/'), openOldKit(t, '<a href="#">Link</a>')])
  await page.locator('main').evaluate((main) => main.insertAdjacentHTML('beforeend', '<a href="#">Link</a>'))
  const rings = await Promise.all([page, old].map(async (target) => {
    await target.keyboard.press('Shift')
    await target.getByRole('link').focus()
    const styles = await readStyles(target.getByRole('link'))
    return [styles['outline-style'], styles['outline-width'], styles['outline-color'], styles['outline-offset']]
  }))
  assert.deepEqual(rings[0], rings[1])
  const names = ['color-scheme', 'background-color', 'color', 'font-family', 'font-size', 'font-variant-numeric', 'line-height', 'margin-top', 'text-size-adjust']
  for (const element of ['html', 'body']) {
    const [now, before] = await Promise.all([page, old].map((target) => readStyles(target.locator(element))))
    assert.deepEqual(names.map((name) => now[name]), names.map((name) => before[name]), element)
  }
})

test('a theme on a part of the page changes that part only, also the dialog added to it', async (t) => {
  const page = await openPage(t, '/probe')
  const dialog = page.getByRole('dialog')
  await dialog.waitFor()
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (locator, expected) => {
    const styles = await readStyles(locator)
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected)
  }
  const font = (value) => value.replace(/^"(.+)", serif$/, '"$1", serif')
  await pick(page.locator('[data-case="inside"]'), {
    'background-color': probe('text'), color: probe('bg'), 'border-top-left-radius': probe('radius'), 'border-top-width': probe('stroke'),
    'min-height': probe('control'), 'padding-left': probe('space-4'), 'column-gap': probe('space-2'), 'font-size': probe('size-ui'),
    'font-family': font(probe('font-sans')), 'transition-duration': probe('duration-fast'), 'transition-timing-function': probe('ease'),
  })
  await pick(dialog, {
    'background-color': probe('surface'), color: probe('text'), 'border-top-color': probe('border'), 'padding-left': probe('space-6'),
    'row-gap': probe('space-4'), 'font-size': probe('size-body'), 'transition-duration': probe('duration-slow'),
  })
  await pick(dialog.getByText('Why'), { color: probe('muted') })
  await pick(page.locator('[data-case="border"]'), { 'border-top-color': probe('border-strong') })
  // color-mix() of the probe black, rgb(1, 100, 200)
  assert.match(await page.locator('.probe [role="presentation"][data-open]').first().evaluate((element) => getComputedStyle(element).backgroundColor), /^color\(srgb 0\.0039/)
  await pick(dialog.getByRole('heading'), { 'font-family': font(probe('font-display')), 'font-size': probe('size-h2') })
  await pick(page.locator('[data-case="outside"]'), { 'background-color': 'rgb(255, 255, 255)', 'border-top-left-radius': '8px', 'font-size': '14px' })
})

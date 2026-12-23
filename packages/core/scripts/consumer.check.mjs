// Run with "pnpm check:consumer". Needs Chrome on this computer.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright-core'
import { startConsumerApp } from './consumer-app.mjs'

const kit = new URL('../../../kit/', import.meta.url)
let app
let browser
// One after the other: when the second fails, "after" still closes the first.
before(async () => {
  browser = await chromium.launch({ channel: 'chrome' })
  app = await startConsumerApp()
})
after(() => Promise.all([app?.stop(), browser?.close()]))

/** Every message in the console and every script error fails the test. */
async function openPage(t, path, options) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 }, ...options })
  const problems = []
  await context.route('https://kit.test/**', async (route) => route.fulfill({ body: await readFile(new URL(new URL(route.request().url()).pathname.slice(1), kit)), contentType: 'text/css' }))
  const page = await context.newPage()
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type())) problems.push(message.text()) })
  t.after(async () => { await context.close(); assert.deepEqual(problems, []) })
  if (path) await page.goto(`${app.url}${path}`, { waitUntil: 'networkidle' })
  return page
}

async function openOldKit(t, body, options) {
  const page = await openPage(t, null, options)
  await page.setContent(`<!doctype html><html lang="en"><link rel="stylesheet" href="https://kit.test/tokens.css"><link rel="stylesheet" href="https://kit.test/88os.css">${body}`)
  return page
}

/** All computed properties, after the running transitions. The spinner never ends, so it is left out. */
const readStyles = (locator, pseudo) => locator.evaluate(async (element, pseudo) => {
  await new Promise((resolve) => requestAnimationFrame(resolve))
  await Promise.all(element.getAnimations().filter((animation) => animation instanceof CSSTransition).map((animation) => animation.finished))
  const computed = getComputedStyle(element, pseudo)
  return Object.fromEntries([...computed].map((name) => [name, computed.getPropertyValue(name)]))
}, pseudo)

const PAGE_LEVEL = ['color-scheme', 'text-size-adjust']
/** "0.12s, 0.12s" is "0.12s": the old kit writes its transitions as a list. */
const once = (value) => { const parts = value.split(/, (?![^(]*\))/); return new Set(parts).size === 1 ? parts[0] : value }
function differences(now, old) {
  const animated = [now, old].map((styles) => styles['animation-name'] !== 'none')
  if (animated[0] !== animated[1]) return [`animated: ${animated[0]}, was ${animated[1]}`]
  // The keyframes have another name, and a spinner turns while we read it.
  const ignored = (name) => name.startsWith('--') || PAGE_LEVEL.includes(name) || name === 'animation-name' || (animated[0] ? name === 'transform' : name.startsWith('animation-'))
  return Object.keys(old).filter((name) => !ignored(name) && once(now[name]) !== once(old[name])).map((name) => `${name}: ${now[name]}, was ${old[name]}`)
}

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

test('a theme is a CSS file: --os-* on :root changes both components, and a long dialog stays on the screen', async (t) => {
  const page = await openPage(t, '/themed')
  const dialog = page.getByRole('dialog')
  const [popup, primary] = await Promise.all([readStyles(dialog), readStyles(dialog.getByRole('button', { name: 'Send back' }))])
  assert.deepEqual([popup.color, popup['border-top-left-radius']], ['rgb(1, 2, 3)', '2px'])
  assert.deepEqual([primary['background-color'], primary['border-top-left-radius']], ['rgb(1, 2, 3)', '2px'])
  const box = await dialog.boundingBox()
  assert.ok(box.y >= 0 && box.y + box.height <= 700, JSON.stringify(box))
})

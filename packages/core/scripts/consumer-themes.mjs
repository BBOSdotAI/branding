// Every page in another theme on :root: nothing may depend on the default look. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { ACCENT_COLORS, ACCENTS, accentCode } from '../../../apps/docs/lib/accents.ts'
import { LOOKS_LIKE_A_PROJECT } from './consumer-axe.mjs'
import { app, axeViolations, openPage } from './consumer-browser.mjs'

const stress = fileURLToPath(new URL('stress-theme.css', import.meta.url))
const style = (name) => (page) => page.evaluate((name) => { document.documentElement.dataset.style = name }, name)
const THEMES = {
  light: (page) => page.evaluate(() => { document.documentElement.dataset.theme = 'light' }),
  orbit: style('orbit'),
  precision: style('precision'),
  stress: (page) => page.addStyleTag({ path: stress }),
}
const token = (page, name) => page.evaluate((name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim(), name)
/** What a computed style calls a value. */
const computed = (page, value, property = 'color') => page.evaluate(([value, property]) => {
  const probe = document.body.appendChild(document.createElement('i'))
  probe.style[property] = value
  const result = getComputedStyle(probe)[property]
  probe.remove()
  return result
}, [value, property])

for (const [name, apply] of Object.entries(THEMES)) {
  test(`${name} theme: no WCAG A or AA violation, and every page fits 320px`, async (t) => {
    const page = await openPage(t, null, { reducedMotion: 'reduce', viewport: { width: 320, height: 700 } })
    const wrong = []
    for (const path of LOOKS_LIKE_A_PROJECT) {
      await page.goto(new URL(path, app.url).href, { waitUntil: 'networkidle' })
      await apply(page)
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) wrong.push(`${path} scrolls sideways`)
      wrong.push(...(await axeViolations(page)).map((violation) => `${path} ${violation}`))
    }
    assert.deepEqual(wrong, [])
  })

  test(`${name} theme: the page, a dialog and its shadow take the values of the theme`, async (t) => {
    const page = await openPage(t, '/', { reducedMotion: 'reduce' })
    await apply(page)
    await page.getByRole('button', { name: 'Reject' }).click()
    const dialog = page.getByRole('dialog', { name: 'Reject task' })
    await dialog.waitFor()
    const style = (locator, property) => locator.evaluate((element, property) => getComputedStyle(element)[property], property)
    assert.equal(await style(page.locator('html'), 'backgroundColor'), await computed(page, await token(page, '--os-bg')))
    assert.equal(await style(dialog, 'backgroundColor'), await computed(page, await token(page, '--os-surface')))
    assert.equal(await style(dialog, 'borderTopLeftRadius'), await token(page, '--os-radius-lg'))
    const shadow = await style(dialog, 'boxShadow')
    assert.notEqual(shadow, 'none')
    assert.equal(shadow, await computed(page, await token(page, '--os-shadow-overlay'), 'boxShadow'))
    assert.deepEqual(await axeViolations(page), [])
  })
}

test('the accent is the text colour of the theme, until a theme sets it', async (t) => {
  const page = await openPage(t, '/', { reducedMotion: 'reduce' })
  await page.evaluate(() => document.querySelector('main').insertAdjacentHTML('beforeend', '<p data-theme="light"></p>'))
  const accent = (selector) => page.evaluate((selector) => ['--os-accent', '--os-on-accent'].map((name) => getComputedStyle(document.querySelector(selector)).getPropertyValue(name).trim()), selector)
  assert.deepEqual(await accent(':root'), ['#f5f5f6', '#000'])
  assert.deepEqual(await accent('p[data-theme]'), ['#0a0a0a', '#fff'])
  await page.addStyleTag({ content: ':root { --os-text: #abcdef; --os-bg: #123456 }' })
  assert.deepEqual(await accent(':root'), ['#abcdef', '#123456'])
  await page.addStyleTag({ content: ':root { --os-accent: #fedcba }' })
  assert.deepEqual(await accent(':root'), ['#fedcba', '#123456'])
})

test('the CSS that "Copy theme" of the site gives works in a project, in dark, light and a part of the page', async (t) => {
  for (const accent of ACCENTS) {
    const page = await openPage(t, '/', { reducedMotion: 'reduce' })
    await page.evaluate(() => document.querySelector('main').insertAdjacentHTML('beforeend', '<p data-theme="light"></p><p data-theme="dark"></p>'))
    const accents = () => page.evaluate(() => [':root', 'p[data-theme=light]', 'p[data-theme=dark]'].map((selector) => getComputedStyle(document.querySelector(selector)).getPropertyValue('--os-accent').trim()))
    const { dark, light } = ACCENT_COLORS[accent] ? { dark: ACCENT_COLORS[accent].dark.accent, light: ACCENT_COLORS[accent].light.accent } : { dark: '#f5f5f6', light: '#0a0a0a' }
    await page.addStyleTag({ content: accentCode(accent) })
    assert.deepEqual(await accents(), [dark, light, dark], accent)
    assert.deepEqual(await axeViolations(page), [], accent)
    await page.evaluate(() => { document.documentElement.dataset.theme = 'light' })
    assert.deepEqual(await accents(), [light, light, dark], accent)
    assert.deepEqual(await axeViolations(page), [], accent)
  }
})

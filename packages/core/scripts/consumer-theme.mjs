// A theme on one part of the page. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { openPage, readStyles } from './consumer-browser.mjs'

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
    'background-color': probe('accent'), color: probe('on-accent'), 'border-top-left-radius': probe('radius-control'), 'border-top-width': probe('stroke'),
    'min-height': probe('control'), 'padding-left': probe('space-4'), 'column-gap': probe('space-2'), 'font-size': probe('size-ui'),
    'font-family': font(probe('font-sans')), 'transition-duration': ['duration-fast', 'duration-fast', 'duration-morph'].map(probe).join(', '), 'transition-timing-function': ['ease', 'ease', 'ease-press'].map(probe).join(', '),
  })
  const opens = `${parseFloat(probe('duration-morph')) * 1.2}s`
  await pick(dialog, {
    'background-color': probe('surface'), color: probe('text'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'font-size': probe('size-ui'),
    'transition-duration': [opens, opens, `${parseFloat(probe('duration-fast')) / 2}s`].join(', '),
    'box-shadow': 'rgb(1, 100, 200) 0px 0px 1px 0px',
  })
  await pick(dialog.locator('> div').first(), { 'padding-left': probe('space-6'), 'row-gap': probe('space-4') })
  await pick(dialog.getByText('Why'), { color: probe('muted') })
  await pick(page.locator('[data-case="border"]'), { 'background-color': 'color(srgb 0.0196078 0.392157 0.784314)' }) // surface-raised, through color-mix()
  // color-mix() of the probe black, rgb(1, 100, 200)
  assert.match(await page.locator('.probe [role="presentation"][data-open]').first().evaluate((element) => getComputedStyle(element).backgroundColor), /^color\(srgb 0\.0039/)
  await pick(dialog.getByRole('heading'), { 'font-family': font(probe('font-display')), 'font-size': `${parseFloat(probe('size-body')) + 1}px` })
  await pick(page.locator('[data-case="outside"]'), { 'background-color': 'rgb(245, 245, 246)', 'border-top-left-radius': '999px', 'font-size': '14px' })
})

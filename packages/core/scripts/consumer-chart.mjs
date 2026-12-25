// The line chart. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { openPage, readStyles } from './consumer-browser.mjs'

const chart = (page, name = 'chart') => page.locator(`[data-case="${name}"]`)
const narrow = { viewport: { width: 320, height: 700 } }

for (const [device, options] of Object.entries({ desktop: {}, 'narrow screen': narrow })) {
  test(`${device}: each day stands under its point, and no two days touch`, async (t) => {
    const page = await openPage(t, '/data', options)
    for (const [name, shown] of [['chart', [0, 1, 2, 3, 4, 5, 6]], ['month', [0, 10, 29]]]) {
      const [plot, days] = await chart(page, name).evaluate((figure) => {
        const sides = (element) => { const { left, right, width } = element.getBoundingClientRect(); return { left, right, width } }
        return [sides(figure.querySelector('svg')), [...figure.querySelector('svg + div').children].map((day) => ({ ...sides(day), text: day.textContent }))]
      })
      assert.equal(days.length, shown.length, name)
      for (const [index, day] of days.entries()) {
        const share = shown[index] / shown.at(-1)
        assert.ok(Math.abs(day.left + share * day.width - (plot.left + share * plot.width)) < 1, `${name} ${day.text}`)
        if (index) assert.ok(day.left - days[index - 1].right >= 4, `${name} ${days[index - 1].text} / ${day.text}`)
      }
    }
  })
}

test('line chart: the numbers of a month open with the keyboard, and a day is named under the pointer', async (t) => {
  const page = await openPage(t, '/data', { reducedMotion: 'reduce' })
  const month = chart(page, 'month')
  await month.locator('summary').focus()
  await page.keyboard.press('Enter')
  assert.equal(await month.getByRole('row').count(), 31)
  assert.deepEqual(await month.getByRole('row').nth(4).getByRole('cell').allTextContents(), ['Dec 4', '—'])
  const hit = chart(page).locator('path:has(title)').nth(1)
  const before = (await readStyles(hit)).stroke
  await hit.scrollIntoViewIfNeeded()
  const { x, y, width, height } = await hit.boundingBox()
  await page.mouse.move(x + width / 2, y + height / 2)
  assert.notEqual((await readStyles(hit)).stroke, before)
  assert.equal(await hit.locator('title').textContent(), 'Tue: 11')
})

for (const colorScheme of ['light', 'dark']) {
  test(`line chart: with forced colours, ${colorScheme}, the line and the dot have the colour of the text`, async (t) => {
    const page = await openPage(t, '/data', { forcedColors: 'active', colorScheme, reducedMotion: 'reduce' })
    const text = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('div'))
      probe.style.color = 'CanvasText'
      const { color } = getComputedStyle(probe)
      probe.remove()
      return color
    })
    const strokes = await chart(page).locator('path:not(:has(title))').evaluateAll((paths) => paths.slice(1).map((path) => getComputedStyle(path).stroke))
    assert.deepEqual(strokes, [text, text])
  })
}

test('line chart: a theme on a part of the page reaches it', async (t) => {
  const page = await openPage(t, '/probe', { reducedMotion: 'reduce' })
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (selector, expected) => {
    const styles = await readStyles(chart(page).locator(selector).first())
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((name) => [name, styles[name]])), expected, selector)
  }
  await pick(':scope', { 'background-color': probe('surface'), 'row-gap': probe('space-4') })
  await pick('path', { stroke: probe('border') })
  await pick('path:nth-of-type(2)', { stroke: probe('text') })
  await pick(':scope > div', { color: probe('muted'), 'font-size': probe('size-small'), 'column-gap': probe('space-4') })
  await pick('summary', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('th', { 'padding-left': probe('space-4') })
})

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
  const svg = chart(page).locator('svg')
  const value = chart(page).locator('strong')
  await svg.scrollIntoViewIfNeeded()
  const { x, y, width, height } = await svg.boundingBox()
  assert.equal(await value.count(), 0)
  for (const [share, text] of [[0, '8 Mon'], [0.18, '11 Tue'], [0.99, '17 Sun']]) {
    await page.mouse.move(x + 1 + share * (width - 2), y + height - 5)
    const box = value.locator('..')
    assert.equal(await box.textContent(), text)
    const { left, right, clear } = await box.evaluate((element) => {
      const [own, mark] = [element, element.previousElementSibling].map((part) => part.getBoundingClientRect())
      return { left: own.left, right: own.right, clear: own.bottom <= mark.top || own.top >= mark.bottom }
    })
    assert.ok(left >= x - 1 && right <= x + width + 1 && clear, `${text}: ${left} to ${right}`)
  }
  await page.mouse.move(5, 5)
  assert.equal(await value.count(), 0)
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
    const strokes = await chart(page).locator('path').evaluateAll((paths) => paths.slice(1).map((path) => getComputedStyle(path).stroke))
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
  await pick('g path', { stroke: probe('accent') })
  await pick(':scope > div', { color: probe('muted'), 'font-size': probe('size-small'), 'column-gap': probe('space-4') })
  await pick('summary', { color: probe('muted'), 'font-size': probe('size-ui') })
  await pick('th', { 'padding-left': probe('space-4') })
})

const clip = (page, name) => chart(page, name).locator('g').evaluate((group) => getComputedStyle(group).clipPath)
const held = (page) => page.waitForFunction(() => getComputedStyle(document.querySelector('[data-case="below"] g')).clipPath.includes('100%'))

test('line chart: below the screen it waits and draws itself when scrolled into view, and one in view is simply there', async (t) => {
  const page = await openPage(t, '/moves')
  await held(page)
  const whole = await clip(page, 'seen')
  assert.equal(whole, 'inset(-20px)')
  await page.evaluate(() => {
    window.clips = []
    const group = document.querySelector('[data-case="below"] g')
    const look = () => { window.clips.push(getComputedStyle(group).clipPath); requestAnimationFrame(look) }
    look()
  })
  await chart(page, 'below').locator('svg').scrollIntoViewIfNeeded()
  await page.waitForFunction((whole) => window.clips.at(-1) === whole, whole)
  assert.ok(new Set(await page.evaluate(() => window.clips)).size > 5, 'it draws itself')
})

test('line chart: what waits is there in print, and with reduced motion nothing waits', async (t) => {
  const page = await openPage(t, '/moves')
  await held(page)
  await page.emulateMedia({ media: 'print' })
  assert.equal(await clip(page, 'below'), 'inset(-20px)')
  const calm = await openPage(t, '/moves', { reducedMotion: 'reduce' })
  await calm.waitForTimeout(200)
  assert.equal(await clip(calm, 'below'), 'inset(-20px)')
})

test('line chart: other points, also another number of them, change the line little by little, or at once with reduced motion', async (t) => {
  const NEXT = ['M0 20L150 180L300 20L450 180L600 20', 'M600 20h.01']
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const page = await openPage(t, '/moves', { reducedMotion })
    const lines = () => chart(page, 'seen').locator('g path').evaluateAll((paths) => paths.map((path) => path.getAttribute('d')))
    assert.deepEqual(await lines(), ['M0 180L300 160L600 140', 'M600 140h.01'])
    await page.evaluate(() => {
      window.ends = []
      const dot = document.querySelector('[data-case="seen"] g path:last-child')
      new MutationObserver(() => window.ends.push(Number(dot.getAttribute('d').match(/ ([\d.]+)h/)[1]))).observe(dot, { attributes: true })
    })
    await page.getByRole('button', { name: 'Refresh' }).click()
    await page.waitForFunction((next) => document.querySelector('[data-case="seen"] g path').getAttribute('d') === next, NEXT[0])
    assert.deepEqual(await lines(), NEXT)
    const ends = await page.evaluate(() => window.ends)
    if (reducedMotion === 'reduce') assert.deepEqual(ends, [20])
    else assert.ok(ends.length > 5 && ends.some((end) => end > 30 && end < 130) && ends.every((end, index) => !index || end <= ends[index - 1]), ends.join())
    assert.equal(await chart(page, 'seen').locator('figcaption > span:last-child').textContent(), '90 orders')
  }
})

test('line chart: a finger reads a value, which stays after it lifts', async (t) => {
  const page = await openPage(t, '/data', { hasTouch: true, isMobile: true, viewport: { width: 390, height: 700 } })
  const svg = chart(page).locator('svg')
  await svg.scrollIntoViewIfNeeded()
  const { width, height } = await svg.boundingBox()
  await svg.tap({ position: { x: width / 2, y: height / 2 } })
  assert.equal(await chart(page).locator('strong').textContent(), '14')
})

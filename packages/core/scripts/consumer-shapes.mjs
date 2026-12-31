// ParticleCanvas with a shape: springs, states, the pointer, and a canvas that stands still. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { openPage } from './consumer-browser.mjs'

const still = { reducedMotion: 'reduce' }
const press = (page, name) => page.getByRole('button', { name, exact: true }).click()
const live = (page) => page.locator('[data-case="live"]')
const pixels = (canvas) => canvas.evaluate((element) => element.toDataURL())

/** Where the dots are, in CSS pixels from the middle, how many pixels they cover, how strong those are and the colours of the full ones. */
const look = (canvas) => canvas.evaluate((element) => {
  const { width, height } = element
  const copy = Object.assign(document.createElement('canvas'), { width, height }).getContext('2d', { willReadFrequently: true })
  copy.drawImage(element, 0, 0)
  const { data } = copy.getImageData(0, 0, width, height)
  const found = { left: 0, right: 0, top: 0, bottom: 0, count: 0, alpha: 0, colours: [] }
  const seen = new Set()
  for (let index = 0; index < data.length; index += 4) {
    if (data[index + 3] < 20) continue
    const x = ((index / 4) % width - width / 2) / devicePixelRatio
    const y = (Math.floor(index / 4 / width) - height / 2) / devicePixelRatio
    found.left = Math.min(found.left, x)
    found.right = Math.max(found.right, x)
    found.top = Math.min(found.top, y)
    found.bottom = Math.max(found.bottom, y)
    found.count++
    found.alpha += data[index + 3]
    if (data[index + 3] === 255) seen.add([...data.slice(index, index + 3)].join())
  }
  return { ...found, alpha: Math.round(found.alpha / found.count), colours: [...seen].sort() }
})
const wide = ({ left, right }) => right - left
const high = ({ top, bottom }) => bottom - top

test('shapes: with reduced motion each new shape, state and spread is one still frame of its own', async (t) => {
  const page = await openPage(t, '/shapes', still)
  const seen = [await pixels(live(page))]
  for (const name of ['Wave', 'Row', 'Think', 'Spread', 'No shape']) {
    await press(page, name)
    await page.waitForTimeout(100)
    const now = await pixels(live(page))
    assert.ok(!seen.includes(now), name)
    await page.waitForTimeout(150)
    assert.ok(now === await pixels(live(page)), `${name}: moved`)
    seen.push(now)
  }
})

test('shapes: a new shape moves over from the old one, and a function puts the dots where it says', async (t) => {
  const page = await openPage(t, '/shapes')
  await page.waitForTimeout(400)
  const ball = await look(live(page))
  assert.ok(Math.abs(wide(ball) - high(ball)) < 40 && high(ball) > 300, `a ball: ${wide(ball)} by ${high(ball)}`)
  await press(page, 'Row')
  await page.waitForTimeout(60)
  assert.ok(high(await look(live(page))) > 60, 'the change is instant')
  await page.waitForTimeout(1500)
  const row = await look(live(page))
  assert.ok(high(row) < 6 && Math.abs(wide(row) - 400 / 1.06) < 6, `a row: ${wide(row)} by ${high(row)}`)
})

test('shapes: in a canvas higher than wide nothing is cut off', async (t) => {
  const page = await openPage(t, '/shapes', still)
  const { left, right, top, bottom, count } = await look(page.locator('[data-case="tall"]'))
  assert.ok(count > 500 && left > -99 && right < 99 && top > -199 && bottom < 199, `${[left, right, top, bottom]}`)
})

test('shapes: spread drives the dots apart and fades them', async (t) => {
  const page = await openPage(t, '/shapes', still)
  const before = await look(live(page))
  await press(page, 'Spread')
  await page.waitForTimeout(100)
  const after = await look(live(page))
  assert.ok(wide(after) > wide(before) * 1.4 && after.alpha < before.alpha * 0.7, `${wide(before)} ${before.alpha}, then ${wide(after)} ${after.alpha}`)
})

test('shapes: the dots make room for the pointer, scatter under a press and come back', async (t) => {
  const page = await openPage(t, '/shapes')
  await press(page, 'Row')
  await page.waitForTimeout(1500)
  const box = await live(page).boundingBox()
  const middle = [box.x + box.width / 2, box.y + box.height / 2 + 6]
  await page.mouse.move(...middle)
  await page.waitForTimeout(500)
  const beside = high(await look(live(page)))
  assert.ok(beside > 12, `room: ${beside}`)
  await page.mouse.down()
  await page.waitForTimeout(80)
  assert.ok(high(await look(live(page))) > beside + 15, 'a press')
  await page.mouse.up()
  await page.mouse.move(box.x + 5, box.y - 5)
  await page.waitForTimeout(1500)
  assert.ok(high(await look(live(page))) < 6, 'back')
})

test('shapes: a finger that starts on the canvas scrolls the page', async (t) => {
  const page = await openPage(t, '/shapes', { hasTouch: true, isMobile: true, viewport: { width: 390, height: 700 } })
  const { x, y } = await live(page).boundingBox()
  const chrome = await page.context().newCDPSession(page)
  for (const [type, up] of [['touchStart', 0], ['touchMove', 20], ['touchMove', 100], ['touchMove', 200], ['touchEnd']]) {
    await chrome.send('Input.dispatchTouchEvent', { type, touchPoints: up === undefined ? [] : [{ x: x + 100, y: y + 300 - up }] })
    await page.waitForTimeout(30)
  }
  await page.waitForFunction(() => scrollY > 100, null, { timeout: 2000 })
})

test('shapes: paused, the dots stop where they are, take a new colour there and a new shape at once', async (t) => {
  const page = await openPage(t, '/shapes')
  await page.evaluate(() => {
    window.asked = 0
    const ask = window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame = (callback) => { window.asked++; return ask(callback) }
    document.querySelector('[data-case="tall"]').remove()
  })
  await press(page, 'Row')
  await press(page, 'Pause')
  const stopped = await look(live(page))
  await page.waitForTimeout(50)
  const asked = await page.evaluate(() => window.asked)
  await page.waitForTimeout(300)
  assert.equal(await page.evaluate(() => window.asked), asked)

  for (const [how, set, colour] of [
    ['an attribute', () => document.head.insertAdjacentHTML('beforeend', '<style>[data-any] { --os-accent: #00ff00; --os-text: #00ff00 }</style>') ?? document.documentElement.setAttribute('data-any', ''), '0,255,0'],
    ['a style', () => document.documentElement.setAttribute('style', '--os-accent: color(srgb 1 0 0); --os-text: rgb(255 0 0)'), '255,0,0'],
  ]) {
    await page.evaluate(set)
    await page.waitForTimeout(100)
    const now = await look(live(page))
    assert.deepEqual(now.colours, [colour], how)
    assert.deepEqual([now.left, now.right, now.top, now.bottom, now.count], [stopped.left, stopped.right, stopped.top, stopped.bottom, stopped.count], how)
  }

  await press(page, 'Wave')
  await page.waitForTimeout(50)
  assert.ok(wide(await look(live(page))) > 930, 'the wave is there at once')
  await press(page, 'Pause')
  const first = await pixels(live(page))
  await page.waitForTimeout(200)
  assert.ok(first !== await pixels(live(page)), 'it goes on')
})

test('shapes: a colour that fades in is the last one on a canvas that stands still', async (t) => {
  const page = await openPage(t, '/shapes')
  await page.addStyleTag({ content: '@property --os-accent { syntax: "<color>"; inherits: true; initial-value: white } :root { --os-accent: white; --os-text: var(--os-accent); transition: --os-accent .3s } .late { --os-accent: rgb(0 0 255) }' })
  await press(page, 'Pause')
  await page.evaluate(() => document.documentElement.classList.add('late'))
  await page.waitForTimeout(600)
  assert.deepEqual((await look(live(page))).colours, ['0,0,255'])
})

test('shapes: with forced colours, light, every dot has the colour of the text', async (t) => {
  const page = await openPage(t, '/shapes', { forcedColors: 'active', colorScheme: 'light', ...still })
  assert.deepEqual((await look(live(page))).colours, ['0,0,0'])
})

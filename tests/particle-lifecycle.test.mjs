import { beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { createParticleField, initParticleFields } from '../kit/particle-field.js'

let frames, observers, reducedMotion, page

/** A stand-in for the browser parts the engine uses. */
beforeEach(() => {
  frames = new Map()
  observers = new Set()
  page = Object.assign(new EventTarget(), { hidden: false })
  reducedMotion = Object.assign(new EventTarget(), { matches: false })
  let id = 0
  class Observer {
    constructor(callback) { this.callback = callback }
    observe() { observers.add(this) }
    disconnect() { observers.delete(this) }
  }
  Object.assign(globalThis, {
    document: page,
    devicePixelRatio: 2,
    ResizeObserver: class extends Observer {},
    IntersectionObserver: class extends Observer {},
    matchMedia: () => reducedMotion,
    getComputedStyle: () => ({ color: 'white' }),
    requestAnimationFrame: (callback) => (frames.set(++id, callback), id),
    cancelAnimationFrame: (frame) => frames.delete(frame),
  })
})

/** Without a CSS size, a canvas is as wide as its bitmap. */
function makeCanvas({ cssWidth = 300, mode = 'wave' } = {}) {
  const canvas = { dots: 0, width: 300, height: 150, style: {}, dataset: { particle: mode } }
  const context = { clearRect: () => { canvas.dots = 0 }, setTransform() {}, beginPath() {}, fill() {}, arc: () => { canvas.dots++ } }
  Object.defineProperty(canvas, 'clientWidth', { get: () => Number.parseInt(canvas.style.width ?? cssWidth ?? canvas.width) })
  Object.defineProperty(canvas, 'clientHeight', { get: () => 150 })
  return Object.assign(canvas, { getContext: () => context })
}

const rootOf = (...canvases) => ({ querySelectorAll: () => canvases })
const notify = (type, ...entries) => { for (const observer of observers) if (observer instanceof type) observer.callback(entries) }
const show = (...states) => { notify(ResizeObserver); notify(IntersectionObserver, ...states.map((isIntersecting) => ({ isIntersecting }))) }

test('a canvas on screen draws, in one loop however often it is started', () => {
  const canvas = makeCanvas()
  initParticleFields(rootOf(canvas))
  const secondCleanup = initParticleFields(rootOf(canvas))
  secondCleanup() // it started nothing, so it stops nothing
  show(true)
  assert.equal(observers.size, 2)
  assert.equal(frames.size, 1)
  assert.ok(canvas.dots > 0)
})

test('the loop stops off screen and in a hidden tab, and resumes', () => {
  createParticleField(makeCanvas())
  show(true)
  show(true, false)
  assert.equal(frames.size, 0, 'off screen')
  show(false, true)
  assert.equal(frames.size, 1, 'the newest entry of a batch counts')
  page.hidden = true
  page.dispatchEvent(new Event('visibilitychange'))
  assert.equal(frames.size, 0, 'hidden tab')
})

test('reduced motion draws one frame and starts no loop', () => {
  reducedMotion.matches = true
  const canvas = makeCanvas()
  createParticleField(canvas)
  show(true)
  assert.ok(canvas.dots > 0)
  assert.equal(frames.size, 0)
})

test('a running field follows a new pixel ratio', () => {
  const canvas = makeCanvas()
  createParticleField(canvas)
  show(true)
  globalThis.devicePixelRatio = 1
  for (const callback of [...frames.values()]) callback(performance.now())
  assert.equal(canvas.width, 300)
})

test('a canvas inside zoom: 2 gets twice the pixels, up to a ratio of 2', () => {
  for (const ratio of [1, 2]) {
    globalThis.devicePixelRatio = ratio
    const canvas = Object.assign(makeCanvas(), { currentCSSZoom: 2 })
    createParticleField(canvas)
    show(true)
    assert.equal(canvas.width, 600, `screen ratio ${ratio}`)
  }
})

test('cleanup ends the loop for good', () => {
  const canvas = makeCanvas()
  const cleanup = initParticleFields(rootOf(canvas))
  show(true)
  cleanup()
  assert.equal(frames.size + observers.size, 0)

  const field = createParticleField(canvas)
  show(true)
  field.destroy()
  field.setMode('orbit')
  page.dispatchEvent(new Event('visibilitychange'))
  reducedMotion.dispatchEvent(new Event('change'))
  assert.equal(frames.size, 0, 'a late setMode() must not restart it')
})

test('a canvas without a CSS size does not grow', () => {
  const canvas = makeCanvas({ cssWidth: null })
  createParticleField(canvas)
  for (let i = 0; i < 5; i++) notify(ResizeObserver)
  assert.equal(canvas.clientWidth, 300)
  assert.equal(canvas.width, 600)
})

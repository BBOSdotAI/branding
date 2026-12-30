import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createParticleField } from '../particle-field.ts'

let frames: FrameRequestCallback[]
let observers: ((entries: { isIntersecting: boolean }[]) => void)[]

beforeEach(() => {
  frames = []
  observers = []
  class Observer {
    constructor(callback: (typeof observers)[number]) { observers.push(callback) }
    observe() {}
    disconnect() {}
  }
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  vi.stubGlobal('ResizeObserver', Observer)
  vi.stubGlobal('IntersectionObserver', Observer)
  vi.stubGlobal('matchMedia', () => Object.assign(new EventTarget(), { matches: false }))
  vi.stubGlobal('getComputedStyle', () => ({ color: 'white' }))
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => frames.push(callback))
  vi.stubGlobal('cancelAnimationFrame', () => {})
})
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks() })

/** A canvas 300px wide on screen, whatever its bitmap. */
function start(currentCSSZoom?: number) {
  const context = { fillStyle: '', clearRect() {}, setTransform() {}, beginPath() {}, fill() {}, arc() {} }
  const canvas = { width: 300, height: 150, clientWidth: 300, clientHeight: 150, style: {}, currentCSSZoom, context, getContext: () => context }
  createParticleField(canvas as unknown as HTMLCanvasElement, 'wave', 10)
  for (const callback of observers.splice(0)) callback([{ isIntersecting: true }])
  return canvas
}

test('a running field follows a new pixel ratio', () => {
  vi.stubGlobal('devicePixelRatio', 2)
  const canvas = start()
  expect(canvas.width).toBe(600)
  vi.stubGlobal('devicePixelRatio', 1)
  for (const callback of frames.splice(0)) callback(performance.now())
  expect(canvas.width).toBe(300)
})

test('a field that stands still is drawn again when the theme changes', async () => {
  vi.stubGlobal('matchMedia', () => Object.assign(new EventTarget(), { matches: true }))
  let colour = 'white'
  vi.stubGlobal('getComputedStyle', () => ({ color: colour }))
  const { context } = start()
  colour = 'black'
  document.documentElement.dataset.theme = 'light'
  await vi.waitFor(() => expect(context.fillStyle).toBe('black'))
  delete document.documentElement.dataset.theme
})

test.each([1, 2])('inside zoom: 2 on a screen of ratio %i the canvas gets twice the pixels, up to a ratio of 2', (ratio) => {
  vi.stubGlobal('devicePixelRatio', ratio)
  expect(start(2).width).toBe(600)
})

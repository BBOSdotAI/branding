// Animates the dots on one canvas.
import { particleModes, type Dot, type ParticleMode } from './particle-modes.ts'

const MORPH_MS = 1200
const MAX_PARTICLES = 2000
const easeInOut = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2)

export type ParticleField = { setMode(mode: ParticleMode): void, destroy(): void }

export function createParticleField(canvas: HTMLCanvasElement, mode: ParticleMode, count: number): ParticleField {
  const context = canvas.getContext('2d')
  // A browser that has run out of canvases gives none: the space stays empty.
  if (!context) return { setMode() {}, destroy() {} }
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let ratio = 1
  let time = 4 // the first and the static frame show a formed shape
  let lastTick = 0
  let frame = 0
  let onScreen = false
  let drawn: Dot[] = []
  let morphFrom: Dot[] = []
  let morph = 1

  // currentCSSZoom: a slide laid out at half size with zoom: 2 needs twice the pixels.
  const pixelRatio = () => Math.min(devicePixelRatio * ((canvas as { currentCSSZoom?: number }).currentCSSZoom ?? 1), 2)

  function draw() {
    const total = Math.floor(Math.min(count, MAX_PARTICLES, (width * height) / 100))
    const k = easeInOut(morph)
    context!.clearRect(0, 0, width, height)
    context!.fillStyle = getComputedStyle(canvas).color
    drawn = Array.from({ length: total }, (_, i) => {
      const dot = particleModes[mode](i, total, time, width, height)
      const from = morph < 1 ? morphFrom[i] : undefined
      if (from) for (const key of ['x', 'y', 'radius', 'alpha'] as const) dot[key] = from[key] + (dot[key] - from[key]) * k
      context!.globalAlpha = dot.alpha
      context!.beginPath()
      context!.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
      context!.fill()
      return dot
    })
  }

  function tick(now: number) {
    const elapsed = Math.min(now - lastTick, 100) // after a stall, continue instead of jumping
    lastTick = now
    time += elapsed / 1000
    morph = Math.min(1, morph + elapsed / MORPH_MS)
    if (ratio !== pixelRatio()) resize() // zoomed, or moved to another screen
    else draw()
    frame = requestAnimationFrame(tick)
  }

  function play() {
    cancelAnimationFrame(frame)
    if (reducedMotion.matches) {
      morph = 1
      draw()
    } else if (onScreen && !document.hidden) {
      lastTick = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }

  function resize() {
    ratio = pixelRatio()
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = width * ratio
    canvas.height = height * ratio
    // Without a CSS size the bitmap sets the element's size, and each resize would cause the next one.
    if (canvas.clientWidth !== width) Object.assign(canvas.style, { width: `${width}px`, height: `${height}px` })
    context!.setTransform(ratio, 0, 0, ratio, 0, 0)
    draw()
  }

  const resizeObserver = new ResizeObserver(resize)
  const intersectionObserver = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)!.isIntersecting // entries can be batched, oldest first
    play()
  })
  // A field that stands still has no next frame to take the new colour.
  const themeObserver = new MutationObserver(play)
  themeObserver.observe(document, { subtree: true, attributeFilter: ['data-theme'] })
  resizeObserver.observe(canvas)
  intersectionObserver.observe(canvas)
  document.addEventListener('visibilitychange', play)
  reducedMotion.addEventListener('change', play)

  return {
    setMode(next) {
      if (next === mode) return
      mode = next
      morphFrom = drawn
      morph = 0
      play()
    },
    destroy() {
      cancelAnimationFrame(frame)
      onScreen = false // a late setMode() must not start the loop again
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      themeObserver.disconnect()
      document.removeEventListener('visibilitychange', play)
      reducedMotion.removeEventListener('change', play)
    },
  }
}

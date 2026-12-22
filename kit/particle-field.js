// 88OS particles. Markup: <canvas data-particle="wave" aria-hidden="true"></canvas>, then call initParticleFields().
// One canvas per screen: hero, loading or empty state. Never behind dense data.

const TURN = Math.PI * 2
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const MORPH_MS = 1200
const MAX_PARTICLES = 2000

const fraction = (value) => value - Math.floor(value)
const random = (i, salt) => fraction(Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453)
const fadeEnds = (progress) => Math.min(1, progress * 6, (1 - progress) * 6) // hides the jump where a loop restarts
const easeInOut = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2)

const MODES = {
  // A ribbon that runs away to the right: dots circle a tube, so they gather along its two edges.
  wave(i, n, t, w, h) {
    const u = random(i, 1)
    const across = Math.sin(TURN * random(i, 2) + t * 0.2)
    const center = 0.4 + 0.2 * u + 0.05 * Math.sin(u * 5 - t * 0.6)
    const spread = 0.27 + 0.05 * Math.sin(u * 4 + t * 0.4)
    const near = 1 - u
    return { x: 4 + u * (w - 8), y: (center + spread * Math.sign(across) * Math.abs(across) ** 0.65) * h, radius: 0.6 + near * 0.9, alpha: 0.2 + 0.7 * near }
  },

  // Two streams meet in the middle: work coming in.
  attract(i, n, t, w, h) {
    const progress = fraction(random(i, 1) + t * 0.06)
    const distance = 1 - progress
    const y = h / 2 + (random(i, 2) - 0.5) * 2 * distance * h * 0.38
    return { x: w / 2 + (i % 2 ? 1 : -1) * distance * w * 0.47, y, radius: 0.6 + random(i, 3) * 0.8, alpha: Math.min(1, progress * 6) * (0.25 + (0.65 * y) / h) }
  },

  // Dots leave the middle and fill the frame evenly: growth.
  disperse(i, n, t, w, h) {
    const progress = fraction(random(i, 1) + t * 0.03)
    const edge = random(i, 2) * 4
    const along = fraction(edge) * 2 - 1
    const [dx, dy] = [[along, -1], [1, along], [along, 1], [-1, along]][Math.floor(edge)]
    const distance = Math.sqrt(progress) * 0.47
    const y = h / 2 + dy * distance * h
    return { x: w / 2 + dx * distance * w, y, radius: 0.6 + (0.9 * y) / h, alpha: fadeEnds(progress) * (0.2 + (0.7 * y) / h) }
  },

  // A flat ring, dense on its inner edge: continuous processing.
  orbit(i, n, t, w, h) {
    const reach = 0.28 + 0.19 * random(i, 2) ** 2
    const angle = TURN * random(i, 1) + (t * 0.05) / reach
    const size = Math.min(w, h * 2) * reach
    const near = (1 - Math.cos(angle)) / 2
    return { x: w / 2 + Math.cos(angle) * size, y: h / 2 + Math.sin(angle) * size * 0.42, radius: 0.6 + near * 0.8, alpha: 0.15 + 0.75 * near }
  },

  // The Fabric Core: the logo's golden-angle disc, with light moving through it.
  sphere(i, n, t, w, h) {
    const spacing = (Math.min(w, h) * 0.47) / Math.sqrt(n)
    const angle = (i + 1) * GOLDEN_ANGLE + t * 0.05
    const distance = spacing * Math.sqrt(i + 0.5)
    return {
      x: w / 2 + Math.cos(angle) * distance,
      y: h / 2 + Math.sin(angle) * distance,
      radius: spacing * (0.215 + 0.065 * (i % 4)),
      alpha: 0.65 + 0.35 * Math.sin(i * 0.22 - t * 0.8),
    }
  },
}

export const PARTICLE_MODES = Object.keys(MODES)

function assertMode(mode) {
  if (!Object.hasOwn(MODES, mode)) throw new Error(`Unknown particle mode "${mode}". Use one of: ${PARTICLE_MODES.join(', ')}`)
}

/** Dot i of n at time t (seconds) on a w × h canvas: { x, y, radius, alpha }. */
export function particlePosition(mode, i, n, t, w, h) {
  assertMode(mode)
  return MODES[mode](i, n, t, w, h)
}

const fields = new WeakMap()

/** Animates one canvas. Returns { setMode(mode), destroy() }. */
export function createParticleField(canvas, { mode = 'wave', count = 900 } = {}) {
  assertMode(mode)
  fields.get(canvas)?.destroy()

  const context = canvas.getContext('2d')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let ratio = 1
  let time = 4 // the first and the static frame show a formed shape
  let lastTick = 0
  let frame = 0
  let onScreen = false
  let drawn = []
  let morphFrom = []
  let morph = 1

  // currentCSSZoom: a slide laid out at half size with zoom: 2 needs twice the pixels.
  const pixelRatio = () => Math.min(devicePixelRatio * (canvas.currentCSSZoom ?? 1), 2)

  function draw() {
    const total = Math.floor(Math.min(count, MAX_PARTICLES, (width * height) / 100))
    const k = easeInOut(morph)
    context.clearRect(0, 0, width, height)
    context.fillStyle = getComputedStyle(canvas).color
    drawn = Array.from({ length: total }, (_, i) => {
      const dot = MODES[mode](i, total, time, width, height)
      const from = morph < 1 && morphFrom[i]
      if (from) for (const key in dot) dot[key] = from[key] + (dot[key] - from[key]) * k
      context.globalAlpha = dot.alpha
      context.beginPath()
      context.arc(dot.x, dot.y, dot.radius, 0, TURN)
      context.fill()
      return dot
    })
  }

  function tick(now) {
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
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    draw()
  }

  const resizeObserver = new ResizeObserver(resize)
  const intersectionObserver = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1).isIntersecting // entries can be batched, oldest first
    play()
  })
  resizeObserver.observe(canvas)
  intersectionObserver.observe(canvas)
  document.addEventListener('visibilitychange', play)
  reducedMotion.addEventListener('change', play)

  const field = {
    setMode(next) {
      assertMode(next)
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
      document.removeEventListener('visibilitychange', play)
      reducedMotion.removeEventListener('change', play)
      if (fields.get(canvas) === field) fields.delete(canvas)
    },
  }
  fields.set(canvas, field)
  return field
}

/**
 * Starts every <canvas data-particle="mode"> in root that is not running yet. Returns a cleanup function.
 * @param {ParentNode} root
 */
export function initParticleFields(root = document) {
  const started = [...root.querySelectorAll('canvas[data-particle]')]
    .filter((canvas) => !fields.has(canvas))
    .map((canvas) => createParticleField(canvas, { mode: canvas.dataset.particle }))
  return () => started.forEach((field) => field.destroy())
}

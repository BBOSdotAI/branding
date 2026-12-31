// When a canvas of dots is drawn: every frame while people can see it move, and once for each change while it stands still.
type Painter = {
  /** "elapsed" is in milliseconds, 0 when only the look changed. */
  draw(context: CanvasRenderingContext2D, width: number, height: number, elapsed: number): void
  /** Everything that is on its way arrives. */
  settle(): void
}

export type ParticleLoop = {
  readonly still: boolean
  /** The dots got another look. A canvas that stands still has no next frame to show it. */
  update(): void
  pause(on: boolean): void
  destroy(): void
}

/** null in a browser that has run out of canvases: the space stays empty. */
export function createParticleLoop(canvas: HTMLCanvasElement, { draw, settle }: Painter): ParticleLoop | null {
  const context = canvas.getContext('2d')
  if (!context) return null
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let ratio = 1
  let lastTick = 0
  let frame = 0
  let onScreen = false
  let paused = false

  // currentCSSZoom: a slide laid out at half size with zoom: 2 needs twice the pixels.
  const pixelRatio = () => Math.min(devicePixelRatio * ((canvas as { currentCSSZoom?: number }).currentCSSZoom ?? 1), 2)
  const isStill = () => paused || reducedMotion.matches

  function tick(now: number) {
    const elapsed = Math.min(now - lastTick, 100) // after a stall, continue instead of jumping
    lastTick = now
    if (ratio !== pixelRatio()) resize() // zoomed, or moved to another screen
    else draw(context!, width, height, elapsed)
    frame = requestAnimationFrame(tick)
  }

  function update() {
    if (!isStill()) return
    settle()
    draw(context!, width, height, 0)
  }

  function play() {
    cancelAnimationFrame(frame)
    if (reducedMotion.matches) update()
    else if (!paused && onScreen && !document.hidden) {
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
    if (isStill()) settle()
    draw(context!, width, height, 0)
  }

  const recolour = () => { if (isStill()) draw(context!, width, height, 0) }
  const faded = (event: TransitionEvent) => { if (event.target === document.documentElement) recolour() }
  const resizeObserver = new ResizeObserver(resize)
  const intersectionObserver = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)!.isIntersecting // entries can be batched, oldest first
    play()
  })
  // A theme can be on a part of the page. The accent can be any attribute of the page, and can fade.
  const themeObserver = new MutationObserver(recolour)
  themeObserver.observe(document, { subtree: true, attributeFilter: ['data-theme'] })
  themeObserver.observe(document.documentElement, { attributes: true })
  document.addEventListener('transitionend', faded)
  resizeObserver.observe(canvas)
  intersectionObserver.observe(canvas)
  document.addEventListener('visibilitychange', play)
  reducedMotion.addEventListener('change', play)

  return {
    get still() { return isStill() },
    update,
    pause(on) {
      if (on === paused) return
      paused = on
      play()
    },
    destroy() {
      cancelAnimationFrame(frame)
      onScreen = false // a late pause(false) must not start the loop again
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      themeObserver.disconnect()
      document.removeEventListener('transitionend', faded)
      document.removeEventListener('visibilitychange', play)
      reducedMotion.removeEventListener('change', play)
    },
  }
}

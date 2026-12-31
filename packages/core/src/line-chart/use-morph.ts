import { useLayoutEffect, useRef } from 'react'

const STEPS = 80

/** The heights at even steps, so that lines with another number of points can change into each other. */
const sample = (heights: number[]) => Array.from({ length: STEPS + 1 }, (_, step) => {
  const at = step / STEPS * (heights.length - 1)
  const before = Math.min(Math.floor(at), heights.length - 2)
  return heights[before] + (heights[before + 1] - heights[before]) * (at - before)
})

/** Draws the way from the old line to the new one, over the transition-duration of the line. A line with a gap changes at once. */
export function useMorph(heights: (number | null)[], width: number, exact: [line: string, dot: string]) {
  const line = useRef<SVGPathElement>(null)
  const dot = useRef<SVGPathElement>(null)
  const shown = useRef<number[]>(null)
  useLayoutEffect(() => {
    const whole = heights.filter((height) => height !== null)
    const from = shown.current
    const to = whole.length > 1 && whole.length === heights.length ? sample(whole) : null
    shown.current = to
    if (!line.current || !dot.current) return
    const [path, end] = [line.current, dot.current]
    const settle = () => [path, end].forEach((element, index) => element.setAttribute('d', exact[index]))
    settle() // React does not know what a morph that was cut short has drawn
    if (!from || !to) return
    const time = parseFloat(getComputedStyle(path).transitionDuration) * 1000
    if (!(time > 0)) return
    const start = performance.now()
    let frame = 0
    const draw = (now: number) => {
      const left = (1 - Math.min(1, Math.max(0, now - start) / time)) ** 4
      if (!left) {
        shown.current = to
        return settle()
      }
      const heightsNow = to.map((height, step) => height + (from[step] - height) * left)
      shown.current = heightsNow
      path.setAttribute('d', `M${heightsNow.map((height, step) => `${step / STEPS * width} ${height.toFixed(2)}`).join('L')}`)
      end.setAttribute('d', `M${width} ${heightsNow[STEPS].toFixed(2)}h.01`)
      frame = requestAnimationFrame(draw)
    }
    draw(start)
    return () => cancelAnimationFrame(frame)
  }, [heights.join()]) // the heights and not the array, which is a new one at every render
  return { line, dot }
}

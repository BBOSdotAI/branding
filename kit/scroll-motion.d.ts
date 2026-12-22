/** The gsap object, described loosely so that projects without GSAP still type-check. */
interface Gsap {
  from(...args: never[]): unknown
  matchMedia(...args: never[]): unknown
}

export function heroEntrance(gsap: Gsap, root?: Element): () => void
export function revealOnScroll(gsap: Gsap, root?: Element): () => void

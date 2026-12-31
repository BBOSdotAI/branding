// What moves with the page. Only Home loads this file, and with it GSAP: the packages do not have it.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** What a person already sees never disappears. */
const below = (elements: Iterable<Element>) => [...elements].filter((element) => element.getBoundingClientRect().top >= innerHeight)

/** Runs while the person wants motion, and leaves no trace behind. */
function whileMoving(effects: () => void | (() => void)) {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', effects)
  document.fonts.ready.then(() => ScrollTrigger.refresh())
  return () => media.revert()
}

function rise(elements: Element[], trigger: Element, start: string) {
  if (elements.length) gsap.from(elements, { opacity: 0, y: 24, duration: 0.9, stagger: 0.1, ease: 'expo.out', clearProps: 'opacity,transform', scrollTrigger: { trigger, start } })
}

/** The dots of the shape fly apart over the page. */
export function openStage(stage: Element, controls: Element, onSpread: (spread: number) => void) {
  return whileMoving(() => {
    const look = { spread: 0 }
    gsap.to(look, { spread: 1, ease: 'power1.in', onUpdate: () => onSpread(look.spread), scrollTrigger: { trigger: stage, start: 'top 24%', end: 'bottom 12%', scrub: 0.5 } })
    gsap.to(controls, { opacity: 0, y: -24, ease: 'none', scrollTrigger: { trigger: controls, start: 'top 42%', end: 'top 14%', scrub: true } })
    return () => onSpread(0)
  })
}

export function raiseTiles(section: Element) {
  return whileMoving(() => {
    const [head, ...tiles] = [section.querySelector('[data-head]')!, ...section.querySelectorAll('[data-tile]')]
    rise(below(head.children), head, 'top 86%')
    const hidden = below(tiles)
    gsap.set(hidden, { opacity: 0, y: 64, scale: 0.96 })
    ScrollTrigger.batch(hidden, {
      start: 'top 92%',
      once: true,
      onEnter: (entered) => {
        gsap.to(entered, { opacity: 1, y: 0, scale: 1, duration: 1.1, stagger: 0.09, ease: 'expo.out', clearProps: 'opacity,transform' })
        for (const tile of entered) {
          const parts = tile.querySelectorAll('[data-parts] > *')
          if (parts.length) gsap.from(parts, { opacity: 0, y: 14, duration: 0.7, delay: 0.18, stagger: 0.045, ease: 'expo.out', clearProps: 'opacity,transform' })
        }
      },
    })
    // What is on the tiles drifts a little apart, so that the wall has depth.
    tiles.forEach((tile, i) => gsap.fromTo(tile.querySelector('[data-show]'), { y: 14 + (i % 3) * 5 }, { y: -10 - (i % 3) * 4, ease: 'none', scrollTrigger: { trigger: tile, start: 'top bottom', end: 'bottom top', scrub: 0.6 } }))
  })
}

/** "onStep" gets the number of the kind that the page has scrolled to. The CSS makes the section tall on the same screens. */
export function stepThroughKinds(section: Element, steps: number, onStep: (step: number) => void) {
  return whileMoving(() => {
    const footer = document.querySelector('body footer')
    if (footer) rise(below(footer.children), footer, 'top 96%')
    if (innerHeight < 600) return
    ScrollTrigger.create({ trigger: section, start: 'top top', end: 'bottom bottom', onUpdate: ({ progress }) => onStep(Math.min(steps - 1, Math.floor(progress * steps))) })
    if (!below([section]).length) return
    gsap.from(section.querySelector('[data-shape]'), { scale: 0.7, opacity: 0, ease: 'none', scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 10%', scrub: 0.5 } })
    gsap.from(section.querySelectorAll('li'), { x: -48, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: section, start: 'top 55%' } })
  })
}

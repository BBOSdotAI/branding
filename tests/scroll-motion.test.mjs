import { test } from 'node:test'
import assert from 'node:assert/strict'
import { heroEntrance, revealOnScroll } from '../kit/scroll-motion.js'

const page = { hero: [{}, {}], groups: [{ children: [{}, {}] }, { children: [] }, { children: [{}] }] }
const root = { querySelectorAll: (selector) => ({ '[data-enter]': page.hero, '[data-reveal]': page.groups })[selector] }

/** Records what the helpers ask of GSAP and of the browser. */
function fakes() {
  const log = { queries: [], from: [], played: [], reverted: 0, observed: new Set() }
  globalThis.IntersectionObserver = class {
    constructor(callback) { log.scrollTo = (target, isIntersecting = true) => callback([{ target, isIntersecting }]) }
    observe(target) { log.observed.add(target) }
    unobserve(target) { log.observed.delete(target) }
    disconnect() { log.observed.clear() }
  }
  let undo
  const gsap = {
    matchMedia: () => ({
      add(query, setup) { log.queries.push(query); undo = setup() },
      revert() { log.reverted++; undo?.() },
    }),
    from(targets, vars) { log.from.push([targets, vars]); return { play: () => log.played.push(targets) } },
  }
  return { gsap, log }
}

test('heroEntrance animates data-enter, only when motion is allowed, and cleans up', () => {
  const { gsap, log } = fakes()
  const cleanup = heroEntrance(gsap, root)
  assert.deepEqual(log.queries, ['(prefers-reduced-motion: no-preference)'])
  assert.equal(log.from[0][0], page.hero)
  cleanup()
  assert.equal(log.reverted, 1)
})

test('revealOnScroll plays each group once, when it comes into view', () => {
  const { gsap, log } = fakes()
  const [first, , last] = page.groups
  const cleanup = revealOnScroll(gsap, root)
  assert.deepEqual(log.queries, ['(prefers-reduced-motion: no-preference)'])
  assert.deepEqual([...log.observed], [first, last], 'an empty group is skipped')
  assert.ok(log.from.every(([, vars]) => vars.paused))

  log.scrollTo(first, false)
  assert.deepEqual(log.played, [])
  log.scrollTo(first)
  assert.deepEqual(log.played, [first.children])
  assert.deepEqual([...log.observed], [last])
  cleanup()
  assert.equal(log.reverted, 1)
  assert.equal(log.observed.size, 0)
})

test('hidden content stays reachable: opacity only, never visibility', () => {
  const { gsap, log } = fakes()
  heroEntrance(gsap, root)
  revealOnScroll(gsap, root)
  for (const [, vars] of log.from) {
    assert.equal(vars.opacity, 0)
    assert.ok(!('autoAlpha' in vars) && !('visibility' in vars))
  }
})

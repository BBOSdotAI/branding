// What holds on every page: it fits the screen, touch targets are large and the focus is visible.
// consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { app, openPage } from './consumer-browser.mjs'

const PAGES = ['/', '/agents', '/approvals', '/brand', '/cards', '/controls', '/data', '/forms', '/navigation', '/overlays', '/particles', '/reveal', '/runs', '/workflow']

// What a finger must hit on a touch screen.
const TARGETS = { '/': 'main button', '/approvals': 'main button', '/controls': 'main button, main label', '/runs': 'main button, main summary', '/navigation': 'header a, nav a', '/overlays': '[role="tab"]' }
// The rows of a list are that tall with a mouse too.
const ALWAYS = { '/data': '[data-case="list"] a' }

for (const [device, options] of Object.entries({
  desktop: {},
  'touch, reduced motion': { hasTouch: true, isMobile: true, reducedMotion: 'reduce' },
  'narrow screen': { viewport: { width: 320, height: 700 } },
})) {
  test(`${device}: every page fits the screen, and its touch targets are 44px`, async (t) => {
    const page = await openPage(t, null, options)
    for (const path of PAGES) {
      await page.goto(new URL(path, app.url).href, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.querySelectorAll('details').forEach((details) => { details.open = true }))
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} scrolls sideways`)
      const targets = ALWAYS[path] ?? (options.hasTouch && TARGETS[path])
      if (!targets) continue
      const heights = await page.locator(targets).evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height))
      assert.ok(heights.length > 0 && heights.every((height) => height >= 44), `${path}: ${heights}`)
    }
  })
}

test('keyboard: every element that Tab reaches shows its focus', async (t) => {
  const page = await openPage(t, null, { reducedMotion: 'reduce' })
  let reached = 0
  for (const path of PAGES) {
    await page.goto(new URL(path, app.url).href, { waitUntil: 'networkidle' })
    for (;;) {
      await page.keyboard.press('Tab')
      const found = await page.evaluate(() => {
        const element = document.activeElement
        if (element === document.body || element.dataset.reached) return null
        element.dataset.reached = 'yes'
        // A task card draws the ring of its link around itself.
        const ringed = [element, element.closest('article')].some((target) => target && getComputedStyle(target).outlineStyle === 'solid')
        return { ringed, html: element.outerHTML.slice(0, 120) }
      })
      if (!found) break
      assert.ok(found.ringed, `${path}: ${found.html}`)
      reached++
    }
  }
  assert.ok(reached > 30, `only ${reached} elements reached`)
})

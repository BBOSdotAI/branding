// The agent nodes and the workflow. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CARD_SHADOW, PROBE } from './consumer-app.mjs'
import { bareDifferences, openPage, readStyles } from './consumer-browser.mjs'

const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
const still = { reducedMotion: 'reduce' }
const narrow = { viewport: { width: 320, height: 700 }, ...still }

const heights = (page, name) => inCase(page, name).locator('li > div').evaluateAll((nodes) => nodes.map((node) => Math.round(node.getBoundingClientRect().height)))

test('workflow: each line ends at the middle of its agent, also beside a long name', async (t) => {
  const page = await openPage(t, '/workflow', still)
  // The long name has to wrap, or nothing is tested.
  assert.ok((await heights(page, 'long'))[0] > 56)
  for (const name of ['flow', 'long']) {
    const off = await inCase(page, name).evaluate((frame) => {
      const agents = [...frame.querySelectorAll('li > div')].map((node) => { const { top, height } = node.getBoundingClientRect(); return top + height / 2 })
      const [into, out] = [...frame.querySelectorAll(':scope > div > svg')].map((svg) => [...svg.querySelectorAll('path')])
      const y = (path, at) => path.getPointAtLength(at).matrixTransform(path.getScreenCTM()).y
      return agents.flatMap((middle, index) => [y(into[index], into[index].getTotalLength()) - middle, y(out[index], 0) - middle])
    })
    assert.ok(off.every((distance) => Math.abs(distance) <= 1), `${name}: ${off.map(Math.round)}`)
  }
})

test('workflow: in a narrow column of a wide screen it stacks, joined by a short line', async (t) => {
  const page = await openPage(t, '/workflow', still)
  // The start, its line, the agents, their line, the end.
  const boxes = await inCase(page, 'column').locator(':scope > div > div, :scope > div > svg, li > div').evaluateAll((parts) => parts.map((part) => {
    const { top, bottom } = part.getBoundingClientRect()
    return { top: Math.round(top), bottom: Math.round(bottom), border: getComputedStyle(part).borderLeftWidth }
  }))
  assert.equal(boxes.length, 7)
  // Each line touches what it joins, and the agents keep their gap.
  assert.deepEqual(boxes.slice(1).map((part, index) => part.top - boxes[index].bottom), [0, 0, 16, 16, 0, 0])
  assert.deepEqual([boxes[1], boxes[5]].map((line) => [line.border, line.bottom - line.top]), [['1px', 24], ['1px', 24]])
  assert.equal((await readStyles(inCase(page, 'flow').locator(':scope > div > svg').first()))['border-left-width'], '0px')
  // Stacked, a long name makes its own node taller and no other.
  const small = await heights(await openPage(t, '/workflow', narrow), 'long')
  assert.ok(small[0] < small[3], `${small}`)
})

test('workflow: the dot and the line of a running agent move, and rest with reduced motion', async (t) => {
  const animated = (target, selector, pseudo) => inCase(target, 'flow').locator(selector).first().evaluate((element, pseudo) => getComputedStyle(element, pseudo).animationName !== 'none', pseudo)
  const [page, reduced] = await Promise.all([openPage(t, '/workflow'), openPage(t, '/workflow', still)])
  for (const [target, expected] of [[page, true], [reduced, false]]) {
    assert.deepEqual([await animated(target, 'li:nth-child(2) > div', '::before'), await animated(target, ':scope > div > svg path:nth-child(2)')], [expected, expected])
  }
})

for (const colorScheme of ['light', 'dark']) {
  test(`workflow: with forced colours, ${colorScheme}, the lines and the dots are drawn in the colour of the text`, async (t) => {
    const page = await openPage(t, '/workflow', { forcedColors: 'active', colorScheme, ...still })
    const found = await inCase(page, 'flow').evaluate((frame) => {
      const probe = document.body.appendChild(document.createElement('div'))
      probe.style.color = 'CanvasText'
      const text = getComputedStyle(probe).color
      probe.remove()
      const lines = [...frame.querySelectorAll(':scope > div > svg path')].map((path) => getComputedStyle(path).stroke === text)
      const dot = getComputedStyle(frame.querySelector('li > div'), '::before')
      return { lines: lines.every(Boolean), dot: [dot.borderTopWidth, dot.borderTopColor === text] }
    })
    assert.deepEqual(found, { lines: true, dot: ['4px', true] })
  })
}

test('workflow: with styles.css alone, without base.css, they look the same', async (t) => {
  assert.deepEqual(await bareDifferences(t, '/workflow', 'main > div :not(path, circle, rect, [data-case="nodes"], [data-scaffold])'), [])
})

test('workflow: a theme on a part of the page reaches the node and the diagram', async (t) => {
  const page = await openPage(t, '/probe', still)
  const probe = (name) => PROBE[`--os-${name}`]
  const pick = async (name, selector, expected, pseudo) => {
    const styles = await readStyles(page.locator(`.probe [data-case="${name}"]`).locator(selector).first(), pseudo)
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((key) => [key, styles[key]])), expected, `${name} ${selector}`)
  }
  await pick('node', ':scope', { 'background-color': probe('surface'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'box-shadow': CARD_SHADOW, 'column-gap': probe('space-4') })
  await pick('node', 'small', { color: probe('muted'), 'font-size': probe('size-small') })
  await pick('node', ':scope', { 'background-color': probe('status-done') }, '::before')
  await pick('workflow', ':scope', { 'background-color': probe('tile'), 'border-top-color': 'rgba(0, 0, 0, 0)', 'padding-left': probe('space-6') })
  await pick('workflow', 'path', { stroke: probe('border-strong') })
})

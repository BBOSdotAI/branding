// The agent nodes and the workflow next to the old kit. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PROBE } from './consumer-app.mjs'
import { bareDifferences, compareElements, differences, openOldKit, openPage, readStyles } from './consumer-browser.mjs'
import { OLD_WORKFLOW } from './consumer-workflow-page.mjs'

const old = `<main><div class="os-stack">${OLD_WORKFLOW}</div></main>`
const inCase = (page, name) => page.locator(`[data-case="${name}"]`)
const still = { reducedMotion: 'reduce' }
const narrow = { viewport: { width: 320, height: 700 }, ...still }
// Kept: a word too long for its node breaks, where the old one stuck out.
const BREAKS = /^(overflow-wrap|word-wrap|min-width|min-inline-size|list-style-type):/
// Kept: inherited from the list of agents, where nothing has a marker.
const LISTED = /^list-style-type:/
// Kept: the svg is the project's own, inside a box that does not shrink.
const THEIRS = /^(box-sizing|flex-shrink|max-width|max-inline-size):/
// Kept: the lines and the list reach half a gap further up and down, so that any height of node is met. The nodes stay where they were.
const FLOW = /^(box|margin-(top|bottom|block-start|block-end)|height|block-size|grid-template-rows|perspective-origin|transform-origin):/
const LINE = /^(box|d):/
// [case, here, in the old kit, what differs on purpose]
const PARTS = [
  ['nodes', ':scope > div', '.os-node'], ['nodes', ':scope > div > span:last-child', '.os-node > span', BREAKS], ['nodes', 'small', 'small', BREAKS], ['nodes', 'svg', 'svg', THEIRS],
  ['flow', ':scope', ':scope'], ['flow', ':scope > div', '.os-flow', FLOW], ['flow', ':scope > div > svg', '.os-connector', FLOW], ['flow', ':scope > div > svg > path', '.os-connector path', LINE],
  // Kept: a list, with rows of one height and the gap inside them.
  ['flow', 'ul', '.os-flow-branch', /^(box|margin-(top|bottom|block-start|block-end)|grid-auto-rows|grid-template-rows|list-style-type|row-gap|column-gap|height|block-size|perspective-origin|transform-origin):/],
  ['flow', ':scope > div > div, li > div', '.os-node', LISTED], ['flow', 'small', 'small', BREAKS], ['flow', 'svg[width]', 'svg.os-icon', THEIRS],
]

for (const [device, options] of Object.entries({
  desktop: still,
  touch: { hasTouch: true, isMobile: true, ...still },
  'narrow screen': narrow,
})) {
  test(`${device}: the agent nodes and the workflow have the computed styles and the boxes of the old kit`, async (t) => {
    const [page, before] = await Promise.all([openPage(t, '/workflow', options), openOldKit(t, old, options)])
    const all = []
    for (const [name, here, there, kept] of PARTS) all.push(...await compareElements(`${name} ${here}`, inCase(page, name).locator(here), inCase(before, name).locator(there), kept))
    // The dot is ::before here, ordered to the end, and ::after in the old kit.
    for (const [name, here] of [['nodes', ':scope > div'], ['flow', ':scope > div > div, li > div']]) {
      const [now, was] = [inCase(page, name).locator(here), inCase(before, name).locator('.os-node')]
      for (let index = 0; index < await was.count(); index++) {
        const [a, b] = [await readStyles(now.nth(index), '::before'), await readStyles(was.nth(index), '::after')]
        if (b.content !== 'none') all.push(...differences(a, b).filter((line) => !line.startsWith('order:') && !LISTED.test(line)).map((line) => `${name} dot ${index}: ${line}`))
        else assert.equal(a.content, 'none', `${name} ${index}`)
      }
    }
    assert.deepEqual(all, [])
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
}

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

test('workflow: the lines start and end where those of the old kit do', async (t) => {
  const [page, before] = await Promise.all([openPage(t, '/workflow', still), openOldKit(t, old, still)])
  const ends = (target, svgs) => inCase(target, 'flow').locator(svgs).evaluateAll((elements) => elements.flatMap((svg) => [...svg.querySelectorAll('path')].flatMap((path) => [0, path.getTotalLength()].map((at) => {
    const { x, y } = path.getPointAtLength(at).matrixTransform(path.getScreenCTM())
    return [Math.round(x + scrollX), Math.round(y + scrollY)]
  }))))
  assert.deepEqual(await ends(page, ':scope > div > svg'), await ends(before, '.os-connector'))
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
  const [page, before] = await Promise.all([openPage(t, '/workflow'), openOldKit(t, old)])
  const motion = async (target, selector, pseudo) => {
    const styles = await readStyles(inCase(target, 'flow').locator(selector).first(), pseudo)
    return ['animation-duration', 'animation-timing-function', 'animation-iteration-count', 'stroke-dasharray'].map((name) => styles[name])
  }
  const animated = (target, selector, pseudo) => inCase(target, 'flow').locator(selector).first().evaluate((element, pseudo) => getComputedStyle(element, pseudo).animationName !== 'none', pseudo)
  assert.deepEqual(await motion(page, 'li:nth-child(2) > div', '::before'), await motion(before, '.os-flow-branch > :nth-child(2)', '::after'))
  assert.deepEqual(await motion(page, ':scope > div > svg path:nth-child(2)'), await motion(before, '.os-connector path:nth-child(2)'))
  const reduced = await openPage(t, '/workflow', still)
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
  await pick('node', ':scope', { 'background-color': probe('surface'), 'border-top-color': probe('border-strong'), 'column-gap': probe('space-4') })
  await pick('node', 'small', { color: probe('muted'), 'font-size': probe('size-small') })
  await pick('node', ':scope', { 'background-color': probe('status-done') }, '::before')
  await pick('workflow', ':scope', { 'background-color': probe('bg'), 'border-top-color': probe('border'), 'padding-left': probe('space-6') })
  await pick('workflow', 'path', { stroke: probe('border-strong') })
})

// Home: the particles, the seven tiles that work, and what moves with the page.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ACCENT_COLORS } from '../lib/accents.ts'
import { byKind, ITEMS } from '../lib/resources.ts'
import { axeViolations, openPage, scrollsSideways, settled, url } from './site.mjs'

const KINDS = ['Primitives', 'Components', 'Screens', 'Illustrations', 'Motion']
/** Down the whole page, so that everything that waits for its turn has had it. */
async function scrollThrough(page) {
  for (let y = 0; y < await page.evaluate(() => document.documentElement.scrollHeight); y += 400) {
    await page.evaluate((y) => scrollTo(0, y), y)
    await page.waitForTimeout(60)
  }
  await page.waitForTimeout(1200) // the last tiles and the footer are up
  await page.evaluate(() => scrollTo(0, 0)) // the controls of the stage come back
  await page.waitForTimeout(800)
}
/** What nobody can see, but for the arrow of a tile, the closed table of the chart and the button that reduced motion takes away. */
const unseen = (page) => page.locator('main *:not([aria-hidden=true], [aria-hidden=true] *, details:not([open]) > table, details:not([open]) > table *), body footer *').evaluateAll((elements) =>
  elements.filter((element) => !element.checkVisibility({ opacityProperty: true }) || element.textContent && !element.getClientRects().length).filter((element) => element.ariaLabel !== 'Pause' || !matchMedia('(prefers-reduced-motion: reduce)').matches).map((element) => element.outerHTML.slice(0, 120)))
const kinds = (page) => page.locator('main li:has(sup, a[href*="/library/"] span)').filter({ hasText: new RegExp(`^(${KINDS.join('|')}) \\d+`) })
/** The kinds with their text on the page. */
const open = (page) => kinds(page).evaluateAll((items) => items.map((item) => item.querySelector('a > span:last-child')).flatMap((text, i) => text.getBoundingClientRect().height > 20 && getComputedStyle(text).opacity === '1' ? [i] : []))
const opens = (page, wanted) => page.waitForFunction(({ names, wanted }) => {
  const texts = [...document.querySelectorAll('main li > a > span:last-child')].filter((text) => names.some((name) => text.parentElement.textContent.startsWith(name)))
  const shown = texts.flatMap((text, i) => text.getBoundingClientRect().height > 20 && getComputedStyle(text).opacity === '1' ? [i] : [])
  return JSON.stringify(shown) === JSON.stringify(wanted)
}, { names: KINDS, wanted })
const toasts = (page) => page.getByRole('region', { name: 'Notifications' })
const tile = (page, link) => page.locator('[data-tile]').filter({ has: page.getByRole('link', { name: link, exact: true }) })

test('the title is one sentence, and the numbers come from the library', async (t) => {
  for (const [locale, title] of [['en', 'The interface of everything 88OS'], ['vi', 'Giao diện của mọi thứ 88OS'], ['zh', '88OS 的全部界面']]) {
    const page = await openPage(t, `/${locale}`)
    await page.getByRole('heading', { level: 1, name: title, exact: true }).waitFor()
    assert.ok((await page.locator('main p').first().textContent()).includes(`${ITEMS.length}`))
    const counts = byKind().map(({ items }) => String(items.length))
    assert.deepEqual(await page.locator('[data-shape]').locator('xpath=..').locator('li a > span:first-child > span').allTextContents(), counts)
  }
})

test('the dots move, stop with the button, and with reduced motion nothing moves', async (t) => {
  const still = async (page) => {
    const canvas = page.locator('main canvas').first()
    const first = await canvas.screenshot()
    await page.waitForTimeout(400)
    return first.equals(await canvas.screenshot())
  }
  const page = await openPage(t, '/en')
  assert.equal(await still(page), false)
  await page.getByRole('button', { name: 'Pause' }).click()
  await page.mouse.move(5, 5)
  const play = page.getByRole('button', { name: 'Play' })
  await play.waitFor()
  // The edge of the button is in the picture, and it is still on its way back from the press.
  await page.waitForFunction((button) => !button.hasAttribute('data-pressed') && !button.getAnimations().length, await play.elementHandle())
  assert.equal(await still(page), true)
  await play.click()
  assert.equal(await still(page), false)

  const calm = await openPage(t, '/en', { reducedMotion: 'reduce' })
  const running = await calm.evaluate(() => document.getAnimations().filter(({ playState }) => playState === 'running').length)
  assert.deepEqual([await still(calm), running, await unseen(calm)], [true, 0, []])
  assert.equal(await calm.getByRole('button', { name: 'Pause' }).count(), 0)
})

test('the stage: a state and a shape can be chosen, and a new shape ends "Thinking", which would hide it', async (t) => {
  const page = await openPage(t, '/en')
  const states = page.getByRole('group', { name: 'State' })
  const pressed = () => states.locator('[aria-pressed=true]').textContent()
  await states.getByRole('button', { name: 'Speaking' }).click()
  await page.getByRole('button', { name: 'Next shape' }).click()
  assert.equal(await pressed(), 'Speaking')
  assert.equal(await page.getByRole('group', { name: 'Shape' }).locator('[aria-live]').textContent(), 'ring')
  await states.getByRole('button', { name: 'Thinking' }).click()
  await page.getByRole('button', { name: 'Previous shape' }).click()
  await page.getByRole('button', { name: 'Previous shape' }).click()
  assert.equal(await pressed(), 'Idle')
  assert.equal(await page.getByRole('group', { name: 'Shape' }).locator('[aria-live]').textContent(), 'cluster')
})

test('the controls of the stage are gone when the page has passed them, but not from under the keyboard', async (t) => {
  const page = await openPage(t, '/en')
  const controls = page.getByRole('group', { name: 'State' }).locator('xpath=..')
  const faded = (wanted) => page.waitForFunction(([element, wanted]) => getComputedStyle(element).opacity === wanted, [controlsHandle, wanted])
  const controlsHandle = await controls.elementHandle()
  await page.waitForTimeout(500)
  await controls.evaluate((element) => scrollBy(0, element.getBoundingClientRect().top - 90))
  await faded('0')
  await page.getByRole('link', { name: `See all ${ITEMS.length}` }).focus()
  await page.keyboard.press('Shift+Tab')
  assert.equal(await page.evaluate(() => document.activeElement.ariaLabel), 'Pause')
  await faded('1')
})

test('without a script, on a low screen and with reduced motion the kinds are a plain list with every text', async (t) => {
  for (const options of [{ javaScriptEnabled: false }, { viewport: { width: 1280, height: 500 } }, { reducedMotion: 'reduce' }]) {
    const page = await openPage(t, '/en', options)
    const section = await page.locator('section:has([data-shape])').boundingBox()
    assert.ok(section.height < 1000, JSON.stringify([options, section]))
    if (options.javaScriptEnabled !== false) await opens(page, [0, 1, 2, 3, 4])
    if (options.viewport) await scrollThrough(page)
    else await page.waitForTimeout(1200) // the title has come in
    if (options.javaScriptEnabled !== false) assert.deepEqual(await unseen(page), [], JSON.stringify(options))
    for (const text of ['Buttons, fields, menus, dialogs', 'Particles, and reveal on scroll', 'January price list']) assert.equal(await page.getByRole('main').getByText(text).first().isVisible(), true, text)
  }
})

test('the page steps through the five kinds, and the pointer or the keyboard picks one', async (t) => {
  const page = await openPage(t, '/en')
  await page.waitForTimeout(300)
  const { top, length } = await page.locator('section:has([data-shape])').evaluate((section) => ({ top: section.getBoundingClientRect().top + scrollY, length: section.offsetHeight - innerHeight }))
  for (const step of [0, 1, 2, 3, 4]) {
    await page.evaluate((y) => scrollTo(0, y), top + length * (step + 0.5) / 5)
    await opens(page, [step])
  }
  await settled(page)
  const link = (name) => page.getByRole('main').getByRole('link', { name: new RegExp(`^${name} \\d`) })
  await link('Components').hover()
  await opens(page, [1])
  await page.mouse.move(1200, 780)
  await opens(page, [4])
  await link('Motion').focus()
  await page.keyboard.press('Shift+Tab')
  await opens(page, [3])
  await page.keyboard.press('Enter')
  await page.waitForURL(`${url}/en/library/illustration`)
})

test('the tiles work: chart, tasks, buttons with a dialog, form, switch, board and menu', async (t) => {
  const page = await openPage(t, '/en')
  await scrollThrough(page)
  await tile(page, 'LineChart').getByRole('button', { name: '30 days' }).click()
  await tile(page, 'LineChart').getByRole('img', { name: 'Orders of the last 30 days: 4,910, +8%' }).waitFor()

  await tile(page, 'Checkbox').getByRole('checkbox', { name: 'Stock sync' }).check()
  await tile(page, 'Checkbox').getByText('3/5 tasks').waitFor()

  await page.getByRole('button', { name: 'Save changes' }).click()
  await toasts(page).getByText('Changes saved').waitFor()
  await page.getByRole('button', { name: 'Delete board' }).click()
  await page.getByRole('dialog', { name: 'Delete this board?' }).getByRole('button', { name: 'Delete board' }).click()
  await toasts(page).getByText('Board deleted').waitFor()
  await page.getByRole('dialog', { name: 'Delete this board?' }).waitFor({ state: 'detached' })

  const email = page.getByRole('textbox', { name: 'Email' })
  await email.fill('an@')
  await page.getByRole('button', { name: 'Send me the report' }).click()
  await page.getByText('Write it like name@example.com').waitFor()
  assert.equal(await email.evaluate((element) => element === document.activeElement), true)
  await email.fill('an@example.com')
  await email.press('Enter')
  await toasts(page).getByText('Report goes to an@example.com').waitFor()

  await page.getByRole('switch', { name: 'Sounds' }).check()
  await page.getByRole('button', { name: 'Actions for Size guide' }).click()
  await page.getByRole('menuitem', { name: 'Rename' }).click()
  await toasts(page).getByText('Renamed: Size guide').waitFor()
  await tile(page, 'KanbanBoard').getByRole('link', { name: 'Fix stock sync' }).click()
  await page.waitForURL(`${url}/en/library/component/task-card`)
})

test('after a scroll through the page everything is there, in both themes and every accent', async (t) => {
  const page = await openPage(t, '/en')
  await scrollThrough(page)
  // Left out: the texts of the four kinds that are not chosen, and their picture, which grows when the page gets there.
  assert.deepEqual((await unseen(page)).filter((html) => !/^<(span|div data-shape)/.test(html)), [])
  await page.locator('[data-shape]').evaluate((shape) => scrollTo(0, shape.closest('section').getBoundingClientRect().top + scrollY))
  await page.waitForFunction(() => getComputedStyle(document.querySelector('[data-shape]')).opacity === '1')
  for (const theme of ['light', 'dark']) {
    for (const accent of ['', ...Object.keys(ACCENT_COLORS)]) {
      await page.evaluate(([theme, accent]) => {
        document.documentElement.dataset.theme = theme
        if (accent) document.documentElement.dataset.accent = accent
        else delete document.documentElement.dataset.accent
      }, [theme, accent])
      await settled(page)
      assert.deepEqual(await axeViolations(page), [], `${theme} ${accent}`)
    }
  }
})

test('GSAP comes with Home only, and leaves nothing on the page after it', async (t) => {
  const page = await openPage(t, '/en/docs')
  const scripts = new Set()
  page.on('response', async (response) => {
    if (response.request().resourceType() === 'script' && (await response.text().catch(() => '')).includes('ScrollTrigger')) scripts.add(response.url())
  })
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal(scripts.size, 0)
  await page.getByRole('banner').getByRole('link', { name: '88OS' }).click()
  await page.getByRole('heading', { level: 1, name: 'The interface of everything 88OS' }).waitFor()
  await page.waitForTimeout(1000)
  assert.ok(scripts.size > 0)
  assert.equal(await page.locator('body footer > [style*=opacity]').count() > 0, true) // it waits below the screen
  await page.getByRole('main').getByRole('link', { name: 'Get started' }).click()
  await page.waitForURL('**/en/docs/getting-started/installation')
  await page.waitForTimeout(300)
  assert.equal(await page.locator('body footer > [style*=opacity]').count(), 0)
})

test('no language scrolls sideways or cuts its title at any width', async (t) => {
  await Promise.all(['en', 'vi', 'zh'].map(async (locale) => {
    const page = await openPage(t, `/${locale}`, { reducedMotion: 'reduce' })
    for (const width of [320, 360, 390, 640, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 })
      assert.equal(await scrollsSideways(page), false, `${locale} ${width}`)
      const outside = await page.locator('h1 span, main li a > span:first-child').evaluateAll((parts) => parts.filter((part) => part.getBoundingClientRect().right > innerWidth).length)
      assert.equal(outside, 0, `${locale} ${width}: a title is cut`)
    }
  }))
})

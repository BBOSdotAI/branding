// The list of components and the page of each one, in three languages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readComponents } from '../scripts/generate-previews.mjs'
import { axeViolations, openPage, scrollsSideways, url } from './site.mjs'

const components = await readComponents()
const LOCALES = ['en', 'vi', 'zh']
// Names, ids and terms that stay English in every language.
const ENGLISH = [/^P1 Cao$/, /* Vietnamese, from the English example of a translated label */ /^(Research|Lookup|Review|Content|Publish|Sales|Cleanup) Agent$/, /^(88OS|AgentOS|Task OS|Gateway|MCP Sync Server|CPU|Telegram|ID|UX|Esc)$/, /^Cloud Computer 0\d$/, /^TASK-0\d+$/, /^@\w+/]

/** Every string a person or a screen reader gets from the element: text, names, hints and values. */
const strings = (locator) => locator.evaluateAll((elements) => elements.flatMap((element) => {
  const found = []
  const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  while (texts.nextNode()) found.push(texts.currentNode.textContent)
  for (const part of [element, ...element.querySelectorAll('*')]) {
    for (const name of ['aria-label', 'placeholder', 'title', 'alt', 'aria-valuetext']) found.push(part.getAttribute(name) ?? '')
  }
  return found.map((text) => text.trim())
}))

/** The strings of the English page that are still there on the translated one. */
function untranslated(english, translated) {
  const before = new Set(english)
  // "Đang duyệt" is already in the English example: it is left over only in Chinese.
  return [...new Set(translated)].filter((text) => before.has(text) && /[A-Za-z]{2}/.test(text) && !/[À-ỹ]/.test(text) && !ENGLISH.some((name) => name.test(text)))
}

for (const locale of LOCALES) {
  test(`${locale}/components: every component is listed, and the search narrows the list`, async (t) => {
    const page = await openPage(t, `/${locale}/components`)
    assert.equal(await page.locator('main section a').count(), components.length)
    assert.deepEqual(await axeViolations(page), [])
    const search = page.locator('main input[type=search]')
    await search.fill('statusbadge')
    assert.equal(await page.locator('main section a').count(), 1)
    await search.fill('zzzz')
    assert.equal(await page.locator('main section a').count(), 0)
    assert.deepEqual(await axeViolations(page), [])
    await page.locator('main h2 ~ div button').click()
    assert.equal(await page.locator('main section a').count(), components.length)
    await page.setViewportSize({ width: 320, height: 640 })
    assert.equal(await scrollsSideways(page), false)
  })
}

for (const { slug, en, names } of components) {
  test(`${slug}: three languages, live examples, no axe violation, no sideways scroll, no English left`, async (t) => {
    const previews = {}
    for (const locale of LOCALES) {
      const page = await openPage(t, `/${locale}/components/${slug}`)
      assert.equal(await page.locator('h1').textContent(), names[0])
      const boxes = page.locator('[data-preview]')
      assert.equal(await boxes.count(), Object.keys(en.examples).length)
      for (const box of await boxes.all()) assert.ok((await box.boundingBox()).height > 40, `${locale}: an empty preview`)
      assert.deepEqual(await axeViolations(page), [], locale)
      previews[locale] = await strings(boxes)
      await page.setViewportSize({ width: 320, height: 640 })
      assert.equal(await scrollsSideways(page), false, `${locale} at 320px`)
    }
    for (const locale of ['vi', 'zh']) assert.deepEqual(untranslated(previews.en, previews[locale]), [], locale)
  })
}

// What opens over the page is not inside its preview: open it and read it too.
const OVERLAYS = {
  dialog: { role: 'dialog', open: (box) => box.getByRole('button').first() },
  'command-palette': { role: 'dialog', open: (box) => box.getByRole('button').first() },
  'approval-card': { role: 'dialog', open: (box) => box.getByRole('button').nth(1) },
  toaster: { role: 'region', open: (box) => box.getByRole('button').first() },
}

for (const [slug, { role, open }] of Object.entries(OVERLAYS)) {
  test(`${slug}: opens by keyboard, in the language of the page, and Escape closes it`, async (t) => {
    const shown = {}
    for (const locale of LOCALES) {
      const page = await openPage(t, `/${locale}/components/${slug}`)
      const button = open(page.locator('[data-preview]').first())
      await button.focus()
      await page.keyboard.press('Enter')
      const overlay = role === 'dialog' ? page.getByRole('dialog') : page.locator('body [role=region]:not(main *)')
      await overlay.getByRole('button').first().waitFor()
      // axe reads the colours of a dialog that is still fading in as too faint.
      await page.waitForFunction(() => document.getAnimations().every(({ playState }) => playState !== 'running'))
      // axe leaves the text in parentheses out of a name, so "Close (Esc)" does not count as naming the Esc key.
      const found = (await axeViolations(page)).filter((violation) => slug !== 'command-palette' || !violation.startsWith('label-content-name-mismatch'))
      assert.deepEqual(found, [], locale)
      shown[locale] = await strings(overlay)
      if (slug === 'toaster') for (const key of ['F6', 'Tab']) await page.keyboard.press(key) // to the toast
      await page.keyboard.press('Escape')
      await overlay.getByRole('button').first().waitFor({ state: 'detached' })
    }
    for (const locale of ['vi', 'zh']) assert.deepEqual(untranslated(shown.en, shown[locale]), [], locale)
  })
}

test('copy puts the code as the page shows it on the clipboard', async (t) => {
  const page = await openPage(t, '/vi/components/button', { permissions: ['clipboard-read', 'clipboard-write'] })
  for (const figure of [page.locator('figure').first(), page.locator('figure').nth(1)]) {
    await figure.getByRole('button').click()
    await figure.getByRole('button', { name: /^Đã chép/ }).waitFor()
    assert.equal((await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', ''), await figure.locator('code').textContent())
  }
})

test('a component that does not exist answers 404', async () => {
  for (const path of ['/en/components/nope', '/vi/components/badge/more']) assert.equal((await fetch(`${url}${path}`)).status, 404, path)
})

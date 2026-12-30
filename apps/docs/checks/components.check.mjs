// The library page of each component, in three languages.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readComponents } from '../scripts/generate-previews.mjs'
import { axeViolations, openPage } from './site.mjs'
import { strings, untranslated } from './translations.mjs'

const components = await readComponents()
const kinds = Object.fromEntries(components.map(({ slug, en }) => [slug, en.kind]))
const LOCALES = ['en', 'vi', 'zh']
// Names, ids and terms that stay English in every language.
const ENGLISH = [/^P1 Cao$/, /* Vietnamese, from the English example of a translated label */ /^(Research|Lookup|Review|Content|Publish|Sales|Cleanup) Agent$/, /^(88OS|AgentOS|Task OS|Gateway|MCP Sync Server|CPU|Telegram|ID|UX|Esc)$/, /^Cloud Computer 0\d$/, /^TASK-0\d+$/, /^@\w+/]

for (const { slug, en, vi, zh, names } of components) {
  test(`${slug}: three languages, live examples, no English left of a translated one`, async (t) => {
    const previews = {}
    for (const locale of LOCALES) {
      const page = await openPage(t, `/${locale}/library/${en.kind}/${slug}`)
      assert.equal(await page.locator('h1').textContent(), names[0])
      const boxes = page.locator('[data-preview]')
      assert.equal(await boxes.count(), Object.keys(en.examples).length)
      for (const box of await boxes.all()) assert.ok((await box.boundingBox()).height > 40, `${locale}: an empty preview`)
      previews[locale] = await strings(boxes)
    }
    for (const [locale, translated] of Object.entries({ vi, zh })) if (translated) assert.deepEqual(untranslated(previews.en, previews[locale], ENGLISH), [], locale)
  })
}

// What opens over the page is not inside its preview: open it and read it too.
const OVERLAYS = {
  popover: { role: 'dialog', inside: 'checkbox', open: (box) => box.getByRole('button').first() },
  menu: { role: 'menu', inside: 'menuitem', open: (box) => box.getByRole('button').first() },
  dialog: { role: 'dialog', open: (box) => box.getByRole('button').first() },
  'command-palette': { role: 'dialog', open: (box) => box.getByRole('button').first() },
  'approval-card': { role: 'dialog', open: (box) => box.getByRole('button').nth(1) },
  toaster: { role: 'region', open: (box) => box.getByRole('button').first() },
}

for (const [slug, { role, inside = 'button', open }] of Object.entries(OVERLAYS)) {
  test(`${slug}: opens by keyboard, in the language of the page, and Escape closes it`, async (t) => {
    const shown = {}
    for (const locale of LOCALES) {
      const page = await openPage(t, `/${locale}/library/${kinds[slug]}/${slug}`)
      const button = open(page.locator('[data-preview]').first())
      await button.focus()
      await page.keyboard.press('Enter')
      const overlay = role === 'region' ? page.locator('body [role=region]:not(main *)') : page.getByRole(role)
      await overlay.getByRole(inside).first().waitFor()
      // axe reads the colours of a dialog that is still fading in as too faint.
      await page.waitForFunction(() => document.getAnimations().every(({ playState }) => playState !== 'running'))
      // axe leaves the text in parentheses out of a name, so "Close (Esc)" does not count as naming the Esc key.
      const found = (await axeViolations(page)).filter((violation) => slug !== 'command-palette' || !violation.startsWith('label-content-name-mismatch'))
      assert.deepEqual(found, [], locale)
      shown[locale] = await strings(overlay)
      if (slug === 'toaster') for (const key of ['F6', 'Tab']) await page.keyboard.press(key) // to the toast
      await page.keyboard.press('Escape')
      await overlay.getByRole(inside).first().waitFor({ state: 'detached' })
    }
    const { vi, zh } = components.find((component) => component.slug === slug)
    for (const [locale, translated] of Object.entries({ vi, zh })) if (translated) assert.deepEqual(untranslated(shown.en, shown[locale], ENGLISH), [], locale)
  })
}

test('copy puts the code as the page shows it on the clipboard', async (t) => {
  const page = await openPage(t, '/vi/library/primitive/button', { permissions: ['clipboard-read', 'clipboard-write'] })
  for (const figure of [page.locator('figure').first(), page.locator('figure').nth(1)]) {
    await figure.getByRole('button').click()
    await figure.getByRole('button', { name: /^Đã chép/ }).waitFor()
    assert.equal((await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', ''), await figure.locator('code').textContent())
  }
})

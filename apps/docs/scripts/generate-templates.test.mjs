import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { TEMPLATES } from '../../../packages/cli/src/template-list.mjs'
import { templatesModule } from './generate-templates.mjs'

const names = Object.keys(TEMPLATES)

test('every template folder is listed and has its code on the site', async () => {
  assert.deepEqual(readdirSync(new URL('../../../packages/cli/templates/', import.meta.url)).sort(), [...names].sort())
  const module = await templatesModule()
  for (const name of names) assert.ok(module.includes(`"name":"${name}.tsx"`) && module.includes(`"name":"${name}.css"`), name)
})

test('the site describes each template in three languages, in English as the CLI does', () => {
  for (const locale of ['en', 'vi', 'zh']) {
    const { items } = JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), 'utf8')).templates
    assert.deepEqual(Object.keys(items), names, locale)
    if (locale === 'en') for (const name of names) assert.equal(items[name].description, TEMPLATES[name])
  }
})

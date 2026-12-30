import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { RESOURCES } from '../../../packages/cli/resources/index.ts'
import { templatesModule, unknownRelated } from './generate-templates.mjs'

const names = Object.keys(RESOURCES)

test('every template has its code on the site', async () => {
  const module = await templatesModule()
  for (const name of names) assert.ok(module.includes(`"name":"${name}.tsx"`) && module.includes(`"name":"${name}.css"`), name)
})

test('the site describes each template in three languages, in English as the CLI does', () => {
  for (const locale of ['en', 'vi', 'zh']) {
    const { items } = JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), 'utf8')).templates
    assert.deepEqual(Object.keys(items), names, locale)
    if (locale === 'en') for (const name of names) assert.deepEqual(items[name], { title: RESOURCES[name].name, description: RESOURCES[name].description })
  }
})

test('a related item that does not exist is reported', () => {
  const card = { kind: 'primitive', related: ['screen/login', 'primitive/login'] }
  assert.deepEqual(unknownRelated([['card', card], ['login', { kind: 'screen' }]]), ['card: no item "primitive/login"'])
})

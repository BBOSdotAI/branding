import assert from 'node:assert/strict'
import { test } from 'node:test'
import { RESOURCES } from '../../../packages/cli/resources/index.ts'
import { templateModules, unknownRelated } from './generate-templates.mjs'

const names = Object.keys(RESOURCES)

test('every template has its code on the site', async () => {
  const { templates: module, screens } = await templateModules()
  for (const name of names) assert.ok(module.includes(`"name":"${name}.tsx"`) && module.includes(`"name":"${name}.css"`) && screens.includes(`/${name}.tsx')`), name)
})

test('a related item that does not exist is reported', () => {
  const card = { kind: 'primitive', related: ['screen/login', 'primitive/login'] }
  assert.deepEqual(unknownRelated([['card', card], ['login', { kind: 'screen' }]]), ['card: no item "primitive/login"'])
})

import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { test } from 'node:test'
import { previewModule, readComponents } from './generate-previews.mjs'

const components = await readComponents()

test('every component folder with docs is read', () => {
  const folders = readdirSync(new URL('../../../packages/core/src/', import.meta.url), { recursive: true })
  const docs = folders.filter((file) => /\.doc\.ts$/.test(file)).length
  assert.ok(docs >= 40)
  assert.equal(components.length, docs)
})

test('a preview module has each example in three languages, translated or else English', () => {
  const badge = components.find(({ slug }) => slug === 'badge')
  const module = previewModule(badge)
  assert.ok(module.startsWith("'use client'"))
  assert.match(module, /import \{ StatusBadge \} from '@88os\/core'/)
  assert.match(module, /export const vi_translated = .*Đang duyệt/)
  assert.match(module, /export const zh_translated = .*审核中/)
  const logo = components.find(({ slug }) => slug === 'logo')
  const lines = previewModule(logo).match(/^export const .*$/gm)
  assert.equal(lines.length, 3 * Object.keys(logo.en.examples).length)
  for (const key of Object.keys(logo.en.examples)) assert.ok(lines.includes(`export const vi_${key} = () => (${logo.en.examples[key].code})`), key)
})

test('the import line names the component first and everything its examples use', () => {
  const toaster = components.find(({ slug }) => slug === 'toaster')
  assert.deepEqual(toaster.names, ['Toaster', 'Button', 'toast'])
})

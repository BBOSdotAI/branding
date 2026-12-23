import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { COPIES, syncKit } from '../site/scripts/sync-kit.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const list = (folder) => readdirSync(folder, { recursive: true }).filter((name) => statSync(join(folder, name)).isFile()).map((name) => name.replaceAll('\\', '/')).sort()

test('the site gets every kit file unchanged, and files that left the kit go away', () => {
  const site = mkdtempSync(join(tmpdir(), '88os-site-'))
  try {
    for (const folder of COPIES) {
      mkdirSync(join(site, folder), { recursive: true })
      writeFileSync(join(site, folder, 'left-the-kit.txt'), '')
    }
    mkdirSync(join(site, 'public'), { recursive: true })
    writeFileSync(join(site, 'public/own-file.txt'), 'stays')
    syncKit(site)

    const same = (source, copy, names = list(join(root, source))) => {
      assert.ok(names.length > 1, source)
      for (const name of names) assert.ok(readFileSync(join(root, source, name)).equals(readFileSync(join(site, copy, name))), `${copy}/${name}`)
    }
    for (const [source, copy] of [['kit', '88os'], ['kit', 'public/kit'], ['r', 'public/r']]) {
      assert.deepEqual(list(join(site, copy)).filter((name) => !name.startsWith('preview-')), list(join(root, source)))
      same(source, copy)
    }
    const engine = ['particle-field.d.ts', 'particle-field.js']
    assert.deepEqual(list(join(site, 'components/88os')), [...list(join(root, 'registry')), ...engine].sort())
    same('registry', 'components/88os')
    same('kit', 'components/88os', engine)
    for (const [locale, title] of [['vi', 'Đăng nhập'], ['zh', '登录']]) {
      const folder = join(site, `public/kit/preview-${locale}`)
      assert.deepEqual(list(folder), list(join(root, 'kit/templates')))
      for (const name of list(folder)) assert.ok(readFileSync(join(folder, name), 'utf8').includes(`<html lang="${locale}">`), name)
      assert.ok(readFileSync(join(folder, 'login.html'), 'utf8').includes(`<h1>${title}</h1>`))
    }
    assert.equal(readFileSync(join(site, 'public/own-file.txt'), 'utf8'), 'stays')
  } finally {
    rmSync(site, { recursive: true })
  }
})

test('git ignores the copies, and no bare docs/ line hides a page of the site', () => {
  const ignored = readFileSync(join(root, '.gitignore'), 'utf8').split(/\r?\n/)
  for (const folder of COPIES) assert.ok(ignored.includes(`/site/${folder}/`), folder)
  assert.deepEqual(ignored.filter((line) => /^\/?(docs|app|lib)\/?$/.test(line)), [], 'this also hides site/app/docs: write /docs/')
})

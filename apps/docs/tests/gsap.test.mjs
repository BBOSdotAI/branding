import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { test } from 'node:test'

const root = new URL('../../../', import.meta.url)
const sources = async (folder) => (await readdir(new URL(folder, root), { recursive: true })).filter((name) => /\.(tsx?|mjs|css)$/.test(name) && !name.includes('node_modules')).map((name) => `${folder}/${name.replaceAll('\\', '/')}`)

// Its licence is not an open one: it may move our site, but it must not be in what others install or copy.
test('GSAP is only on Home of the site, never in a package or in what the command line copies', async () => {
  for (const name of ['tokens', 'core', 'cli']) {
    const { dependencies, devDependencies, peerDependencies } = JSON.parse(await readFile(new URL(`packages/${name}/package.json`, root), 'utf8'))
    assert.equal('gsap' in { ...dependencies, ...devDependencies, ...peerDependencies }, false, name)
  }
  const files = (await Promise.all(['packages/core/src', 'packages/cli/src', 'packages/cli/resources', 'apps/docs/app', 'apps/docs/components', 'apps/docs/lib'].map(sources))).flat()
  const users = []
  for (const file of files) if (/from ['"]gsap|import\(['"]gsap/.test(await readFile(new URL(file, root), 'utf8'))) users.push(file)
  assert.deepEqual(users, ['apps/docs/components/home/home-motion.ts'])
})

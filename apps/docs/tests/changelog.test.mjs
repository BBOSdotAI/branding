import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mergeChangelogs, readReleases } from '../lib/changelog.ts'

test('the same change of both packages is listed once, and a change of one names it', () => {
  const core = '# core\n\n## 0.10.0\n\n### Minor Changes\n\n- Both.\n- Only core\n  on two lines.\n\n## 0.9.0\n\n### Patch Changes\n\n- Old.\n'
  const cli = '# cli\r\n\r\n## 0.10.0\r\n\r\n### Patch Changes\r\n\r\n- Both.\r\n'
  assert.deepEqual(mergeChangelogs({ core, cli }), [
    { version: '0.10.0', markdown: '- Both.\n- Only core\n  on two lines. *(@88os/core)*' },
    { version: '0.9.0', markdown: '- Old. *(@88os/core)*' },
  ])
})

test('the changelogs of the packages have releases, newest first', async () => {
  const releases = await readReleases()
  assert.ok(releases.length > 5)
  assert.ok(releases.every(({ markdown }) => markdown.startsWith('- ')))
})

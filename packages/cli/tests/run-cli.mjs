import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const bin = fileURLToPath(new URL('../bin/88os.mjs', import.meta.url))

/** Runs the CLI in a new folder that holds these files. "read" names the files to give back. */
export function run(args, files = {}, { read = [], times = 1 } = {}) {
  const dir = mkdtempSync(join(tmpdir(), '88os-cli-'))
  try {
    for (const [path, text] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, path)), { recursive: true })
      writeFileSync(join(dir, path), text)
    }
    let result
    for (let time = 0; time < times; time++) result = spawnSync(process.execPath, [bin, ...args], { cwd: dir, encoding: 'utf8' })
    const after = Object.fromEntries(read.filter((path) => existsSync(join(dir, path))).map((path) => [path, readFileSync(join(dir, path), 'utf8')]))
    return { status: result.status, stdout: result.stdout + result.stderr, files: after }
  } finally {
    rmSync(dir, { recursive: true })
  }
}

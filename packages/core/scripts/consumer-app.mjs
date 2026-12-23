// A new Next app outside the repo that installs the packed package, the way a project will.
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const core = fileURLToPath(new URL('..', import.meta.url))
const { devDependencies: dev } = JSON.parse(readFileSync(join(core, 'package.json'), 'utf8'))

const BUTTONS = ['primary', 'secondary', 'ghost', 'danger']
  .flatMap((variant) => ['', 'disabled', 'loading'].map((state) => `<Button variant="${variant}" ${state} data-case="${variant} ${state}">Create task</Button>`))
  .join('\n      ')

const dialog = (props) => `<Dialog title="Reject task" description="The task goes back to In Progress." trigger={<Button>Reject</Button>}
        actions={<><Button variant="primary">Send back</Button><DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose></>} ${props}`

// No 'use client' in the pages: they are Server Components.
const FILES = {
  'next.config.mjs': 'export default { turbopack: { root: import.meta.dirname } }',
  'tsconfig.json': '{ "compilerOptions": { "strict": true } }',
  'app/layout.tsx': `import type { ReactNode } from 'react'
import './globals.css'
import '@88os/core/styles.css'
export default function Layout({ children }: { children: ReactNode }) { return <html lang="en"><body>{children}</body></html> }`,
  // The layers of Tailwind: its reset of a button in "base", a class in "utilities". Imported first, the order that is easy to get wrong.
  'app/globals.css': `@layer properties; @layer theme, base, components, utilities;
@layer base { button { background: red; border-radius: 0; padding: 0; color: red } }
@layer utilities { .wide { padding-inline: 40px } }
body { margin: 0 } header { position: sticky; top: 0; z-index: 50; height: 40px; background: #333 }`,
  'app/page.tsx': `import { Button, Dialog, DialogClose } from '@88os/core'
export default function Page() {
  return <><header /><main>
      ${BUTTONS}
      <fieldset disabled><Button data-case="fieldset">Create task</Button></fieldset>
      <Button aria-disabled data-case="aria-disabled">Create task</Button>
      <Button iconOnly aria-label="Notifications" data-case="icon">N</Button>
      <Button className="wide" data-case="wide">Create task</Button>
      ${dialog('/>')}
  </main></>
}`,
  'app/themed/page.tsx': `import { Button } from '@88os/core/button'
import { Dialog, DialogClose } from '@88os/core/dialog'
import './theme.css'
export default function Page() { return <>${dialog('defaultOpen><p style={{ height: 2000 }}>Long</p></Dialog>')}</> }`,
  'app/themed/theme.css': ':root { --os-text: rgb(1, 2, 3); --os-radius: 2px }',
}

const freePort = async () => {
  const server = createServer().listen(0, '127.0.0.1')
  await once(server, 'listening')
  const { port } = server.address()
  server.close()
  return port
}

export async function startConsumerApp() {
  const app = mkdtempSync(join(tmpdir(), 'consumer-app-'))
  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }
  const run = (command) => execFileSync(command, { cwd: app, env, shell: true, encoding: 'utf8' })
  let server
  const stop = async () => {
    if (server && server.exitCode === null) { server.kill(); await once(server, 'exit') }
    rmSync(app, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  }
  try {
    execFileSync(`pnpm pack --pack-destination "${app}"`, { cwd: core, shell: true })
    const tarball = readdirSync(app).find((name) => name.endsWith('.tgz'))
    writeFileSync(join(app, 'package.json'), JSON.stringify({
      private: true,
      type: 'module',
      dependencies: { '@88os/core': `file:${tarball}`, next: '16.5.3', react: dev.react, 'react-dom': dev['react-dom'] },
      devDependencies: { '@types/node': dev['@types/node'], '@types/react': dev['@types/react'], '@types/react-dom': dev['@types/react-dom'], typescript: dev.typescript },
    }))
    mkdirSync(join(app, 'app/themed'), { recursive: true })
    for (const [name, text] of Object.entries(FILES)) writeFileSync(join(app, name), text)
    run('npm install --no-audit --no-fund --prefer-offline')
    const buildLog = run('npx next build')
    const port = await freePort()
    server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], { cwd: app, env, stdio: 'ignore' })
    const url = `http://127.0.0.1:${port}`
    for (let tries = 0; !(await fetch(url).catch(() => null))?.ok; tries++) {
      if (tries > 100 || server.exitCode !== null) throw new Error('next start does not answer')
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
    return { url, buildLog, stop }
  } catch (error) {
    await stop()
    throw new Error(`${error.message}\n${error.stdout ?? ''}`)
  }
}

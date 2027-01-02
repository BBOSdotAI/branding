// A new Next app outside the repo that installs the packed package, the way a project will.
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { AGENTS_PAGE } from './consumer-agents-page.mjs'
import { APPROVAL_FILES } from './consumer-approvals-page.mjs'
import { BRAND_FILES } from './consumer-brand-page.mjs'
import { CARDS_PAGE, PASSED_FILES } from './consumer-cards-page.mjs'
import { BENCHMARK_FILES } from './consumer-benchmarks-page.mjs'
import { CONTROLS_FILES } from './consumer-controls-page.mjs'
import { DATA_FILES } from './consumer-data-page.mjs'
import { MOTION_FILES } from './consumer-motion-page.mjs'
import { COLOUR_FIELD, FORMS_PAGE, NAV_FILES } from './consumer-forms-page.mjs'
import { HIDDEN_FILES } from './consumer-hidden-page.mjs'
import { NAVIGATION_PAGE } from './consumer-navigation-page.mjs'
import { OVERLAY_FILES } from './consumer-overlays-page.mjs'
import { PALETTE_FILES } from './consumer-palette-page.mjs'
import { PRIMITIVES_FILES } from './consumer-primitives-page.mjs'
import { PROBE_FILES } from './consumer-probe-page.mjs'
import { RUNS_FILES } from './consumer-runs-page.mjs'
import { WORKFLOW_FILES } from './consumer-workflow-page.mjs'

export { CARD_SHADOW, PROBE } from './consumer-probe-page.mjs'

const core = fileURLToPath(new URL('..', import.meta.url))
const { devDependencies: dev } = JSON.parse(readFileSync(join(core, 'package.json'), 'utf8'))

const BUTTONS = ['primary', 'secondary', 'ghost', 'danger', 'danger-solid']
  .flatMap((variant) => ['', 'disabled', 'loading'].map((state) => `<Button variant="${variant}" ${state} data-case="${variant} ${state}">Create task</Button>`))
  .join('\n      ')

const dialog = (props) => `<Dialog title="Reject task" description="The task goes back to In Progress." trigger={<Button>Reject</Button>}
        actions={<><DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose><Button variant="primary">Send back</Button></>} ${props}`

// No 'use client' in the pages: they are Server Components.
const FILES = {
  'next.config.mjs': 'export default { turbopack: { root: import.meta.dirname } }',
  'tsconfig.json': '{ "compilerOptions": { "strict": true } }',
  'app/layout.tsx': `import type { ReactNode } from 'react'
import './globals.css'
import '@88os/core/base.css'
import '@88os/core/styles.css'
export const metadata = { title: '88OS check' }
export default function Layout({ children }: { children: ReactNode }) { return <html lang="en"><body>{children}</body></html> }`,
  // The layers of Tailwind: its reset of a button in "base", a class in "utilities". Imported first, the order that is easy to get wrong.
  'app/globals.css': `@layer properties; @layer theme, base, components, utilities;
@layer base { button { background: red; border-radius: 0; padding: 0; color: red } }
@layer utilities { .wide { padding-inline: 40px } }
header.sticky { position: sticky; top: 0; z-index: 50; height: 40px; background: #333 }`,
  'app/page.tsx': `import { Button, Dialog, DialogClose } from '@88os/core'
export default function Page() {
  return <><header className="sticky" /><main>
      ${BUTTONS}
      <fieldset disabled><Button data-case="fieldset">Create task</Button></fieldset>
      <Button aria-disabled data-case="aria-disabled">Create task</Button>
      <Button iconOnly aria-label="Notifications" data-case="icon">N</Button>
      <Button className="wide" data-case="wide">Create task</Button>
      ${dialog('/>')}
  </main></>
}`,
  'app/forms/page.tsx': FORMS_PAGE,
  'app/forms/colour-field.tsx': COLOUR_FIELD,
  ...NAV_FILES,
  'app/cards/page.tsx': CARDS_PAGE,
  'app/agents/page.tsx': AGENTS_PAGE,
  'app/navigation/page.tsx': NAVIGATION_PAGE,
  ...APPROVAL_FILES,
  ...OVERLAY_FILES,
  ...PALETTE_FILES,
  ...DATA_FILES,
  ...CONTROLS_FILES,
  ...PRIMITIVES_FILES,
  ...BENCHMARK_FILES,
  ...RUNS_FILES,
  ...BRAND_FILES,
  ...WORKFLOW_FILES,
  ...MOTION_FILES,
  ...PASSED_FILES,
  ...HIDDEN_FILES,
  'app/themed/page.tsx': `import { Button } from '@88os/core/button'
import { Dialog, DialogClose } from '@88os/core/dialog'
import { Checkbox } from '@88os/core/checkbox'
import { Input } from '@88os/core/input'
import { TopBar } from '@88os/core/top-bar'
import { Tabs } from '@88os/core/tabs'
import './theme.css'
import '@88os/core/tokens.css'
export default function Page() { return <><Button data-case="themed">Create task</Button><Input label="Name" name="themed" /><Checkbox label="Tick" name="themed-tick" /><TopBar brand={{ label: '88OS', href: '#top' }} crumbs={[{ label: 'Tasks', href: '#tasks' }]} /><Tabs label="Views" tabs={[{ value: 'a', label: 'Board', content: 'x' }]} />${dialog('defaultOpen><p style={{ height: 2000 }}>Long</p></Dialog>')}</> }`,
  // In "base", as Tailwind projects write it, with values that must not beat a touch screen or reduced motion.
  'app/themed/theme.css': '@layer base { :root { --os-text: rgb(1, 2, 3); --os-radius: 2px; --os-radius-lg: 2px; --os-radius-full: 2px; --os-control: 30px; --os-size-body: 12px; --os-duration-fast: 1s; --os-duration-slow: 1s } }',
  ...PROBE_FILES,
  // Chrome asks for it once, and the 404 would fail whichever test loads the first page.
  'public/favicon.ico': '',
}

const freePort = async () => {
  const server = createServer().listen(0, '127.0.0.1')
  await once(server, 'listening')
  const { port } = server.address()
  server.close()
  return port
}

/**
 * "packages" are the folders to pack and install, "files" the app, and "prepare" runs between the install and the build.
 * packages/cli uses these to check its templates in the same kind of app.
 */
export async function startConsumerApp({ files = FILES, packages = [core], prepare } = {}) {
  const app = mkdtempSync(join(tmpdir(), 'consumer-app-'))
  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }
  const run = (command) => execFileSync(command, { cwd: app, env, shell: true, encoding: 'utf8' })
  let server
  const stop = async () => {
    if (server && server.exitCode === null) { server.kill(); await once(server, 'exit') }
    rmSync(app, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  }
  try {
    const tarballs = packages.map((folder) => {
      const { name, version } = JSON.parse(readFileSync(join(folder, 'package.json'), 'utf8'))
      execFileSync(`pnpm pack --pack-destination "${app}"`, { cwd: folder, shell: true })
      return [name, `file:${name.slice(1).replace('/', '-')}-${version}.tgz`]
    })
    writeFileSync(join(app, 'package.json'), JSON.stringify({
      private: true,
      type: 'module',
      dependencies: { ...Object.fromEntries(tarballs), next: '16.5.3', react: dev.react, 'react-dom': dev['react-dom'] },
      devDependencies: { '@types/node': dev['@types/node'], '@types/react': dev['@types/react'], '@types/react-dom': dev['@types/react-dom'], typescript: dev.typescript },
    }))
    for (const [name, text] of Object.entries(files)) {
      mkdirSync(dirname(join(app, name)), { recursive: true })
      writeFileSync(join(app, name), text)
    }
    run('npm install --no-audit --no-fund --prefer-offline')
    prepare?.(run, app)
    const buildLog = run('npx next build')
    const port = await freePort()
    server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], { cwd: app, env, stdio: 'ignore' })
    const url = `http://127.0.0.1:${port}`
    for (let tries = 0; !(await fetch(url).catch(() => null))?.ok; tries++) {
      if (tries > 100 || server.exitCode !== null) throw new Error('next start does not answer')
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
    return { url, buildLog, dir: app, stop }
  } catch (error) {
    await stop()
    throw new Error(`${error.message}\n${error.stdout ?? ''}`)
  }
}

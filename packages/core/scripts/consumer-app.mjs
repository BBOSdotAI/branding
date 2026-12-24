// A new Next app outside the repo that installs the packed package, the way a project will.
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tokens } from '../../tokens/generate.mjs'
import { AGENTS_PAGE } from './consumer-agents-page.mjs'
import { APPROVAL_FILES } from './consumer-approvals-page.mjs'
import { CARDS_PAGE, PASSED_FILES } from './consumer-cards-page.mjs'
import { COLOUR_FIELD, FORMS_PAGE, NAV_FILES } from './consumer-forms-page.mjs'

const core = fileURLToPath(new URL('..', import.meta.url))
const { devDependencies: dev } = JSON.parse(readFileSync(join(core, 'package.json'), 'utf8'))

const BUTTONS = ['primary', 'secondary', 'ghost', 'danger']
  .flatMap((variant) => ['', 'disabled', 'loading'].map((state) => `<Button variant="${variant}" ${state} data-case="${variant} ${state}">Create task</Button>`))
  .join('\n      ')

const dialog = (props) => `<Dialog title="Reject task" description="The task goes back to In Progress." trigger={<Button>Reject</Button>}
        actions={<><Button variant="primary">Send back</Button><DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose></>} ${props}`

/** A loud value for every token, so that one that does not reach a component shows. Only for this check. */
export const PROBE = Object.fromEntries(Object.entries(tokens).flatMap(([group, entries]) => Object.keys(entries).map((name, index) => {
  const n = index + 1
  const value = group === 'color' ? `rgb(${n}, 100, 200)`
    : name.startsWith('font-') ? `"probe ${name}", serif`
      : name === 'ease' ? 'linear'
        : group === 'motion' ? `${n}s` : name === 'stroke' ? '3px' : name === 'tracking-h1' ? '0.1em' : `${n + 40}px`
  return [`--os-${name}`, value]
})))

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
header { position: sticky; top: 0; z-index: 50; height: 40px; background: #333 }`,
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
  'app/forms/page.tsx': FORMS_PAGE,
  'app/forms/colour-field.tsx': COLOUR_FIELD,
  ...NAV_FILES,
  'app/cards/page.tsx': CARDS_PAGE,
  'app/agents/page.tsx': AGENTS_PAGE,
  ...APPROVAL_FILES,
  ...PASSED_FILES,
  'app/hidden/page.tsx': `import { AgentCard, AgentStatus, ApprovalCard, ArtifactList, ArtifactRow, Button, ButtonLink, Card, Checkbox, CloudComputerCard, EmptyState, Fieldset, Input, KpiTile, PriorityTag, Radio, Skeleton, StatusBadge, Tag, TaskCard, TaskProgress } from '@88os/core'
export default function Page() {
  return <main>
      <Button hidden>Create task</Button>
      <StatusBadge status="done" hidden />
      <Input label="Title" hidden />
      <Checkbox label="Tick" hidden />
      <Radio label="Mine" name="scope" hidden />
      <Fieldset legend="Group" hidden>x</Fieldset>
      <ButtonLink href="#top" hidden>Open</ButtonLink>
      <Card title="Plan" hidden />
      <EmptyState title="Empty" hidden />
      <Skeleton label="Loading" hidden />
      <PriorityTag priority="p1" hidden />
      <KpiTile label="Open" value={1} hidden />
      <TaskCard taskId="TASK-1" priority="p1" due="Today" hidden><a href="#top">Hidden task</a></TaskCard>
      <AgentStatus state="idle" hidden />
      <Tag hidden>Old</Tag>
      <AgentCard name="Hidden agent" agentRole="task" state="idle" hidden />
      <TaskProgress title="Run" done={1} total={2} hidden />
      <CloudComputerCard name="Box" cpu={1} memory={2} storage={3} hidden />
      <ArtifactList hidden />
      <ArtifactRow name="a" author="b" version={1} href="#top" hidden />
      <ApprovalCard requestId="r" revision={1} action="a" requestedBy="b" permission="c" expires="d" hidden />
  </main>
}`,
  'app/themed/page.tsx': `import { Button } from '@88os/core/button'
import { Dialog, DialogClose } from '@88os/core/dialog'
import { Checkbox } from '@88os/core/checkbox'
import { Input } from '@88os/core/input'
import './theme.css'
import '@88os/core/tokens.css'
export default function Page() { return <><Button data-case="themed">Create task</Button><Input label="Name" name="themed" /><Checkbox label="Tick" name="themed-tick" />${dialog('defaultOpen><p style={{ height: 2000 }}>Long</p></Dialog>')}</> }`,
  // In "base", as Tailwind projects write it, with values that must not beat a touch screen or reduced motion.
  'app/themed/theme.css': '@layer base { :root { --os-text: rgb(1, 2, 3); --os-radius: 2px; --os-control: 30px; --os-size-body: 12px; --os-duration-fast: 1s; --os-duration-slow: 1s } }',
  // A theme on one part of the page. The dialog is added inside that part, so it needs a client component.
  'app/probe/page.tsx': `'use client'
import { AgentCard, ApprovalCard, ArtifactList, ArtifactRow, Button, ButtonLink, Card, Checkbox, CloudComputerCard, Dialog, EmptyState, Fieldset, Input, KpiTile, Skeleton, Tag, TaskCard, TaskProgress, Textarea } from '@88os/core'
import { useState } from 'react'
import './probe.css'
export default function Page() {
  const [part, setPart] = useState<HTMLDivElement | null>(null)
  return <>
    <div className="probe" ref={setPart}>
      <Button variant="primary" data-case="inside">Create task</Button>
      <Button data-case="border">Create task</Button>
      <Input label="Name" hint="Short." name="plain" />
      <Input label="Due" hint="Day first." error="Wrong." name="wrong" />
      <Textarea label="Reason" name="area" />
      <Fieldset legend="Group"><Checkbox label="Tick" name="tick" /></Fieldset>
      <Card title="Plan" description="Why" actions={<ButtonLink href="#top">Open</ButtonLink>}><Skeleton label="Loading" /></Card>
      <EmptyState data-case="state" icon="!" title="Empty" action={<Button>Add</Button>}>None yet.</EmptyState>
      <KpiTile data-case="kpi" label="Open" value="128" />
      <TaskCard data-case="task" taskId="TASK-1" priority="p0" due="Today" overdue="Late"><a href="#top">Task</a></TaskCard>
      <AgentCard data-case="agent" name="Probe" agentRole="task" state="approval" />
      <Tag data-case="tag">Team</Tag><Tag data-case="late" overdue>Late</Tag>
      <TaskProgress data-case="progress" title="Probe run" done={1} total={2} />
      <CloudComputerCard data-case="computer" name="Probe" cpu={50} memory={null} storage={null} />
      <ArtifactList data-case="files"><ArtifactRow name="f" author="a" version={1} href="#top" /></ArtifactList>
      <ApprovalCard data-case="approval" requestId="r" revision={1} action="Act" requestedBy="b" permission="c" expires="d" container={part} onReject={async () => {}}>x</ApprovalCard>
      {part && <Dialog defaultOpen container={part} title="Reject task" description="Why">Reason</Dialog>}
    </div>
    <Button variant="primary" data-case="outside">Create task</Button>
  </>
}`,
  'app/probe/probe.css': `.probe { ${Object.entries(PROBE).map(([name, value]) => `${name}: ${value}`).join('; ')} }`,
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
    for (const [name, text] of Object.entries(FILES)) {
      mkdirSync(dirname(join(app, name)), { recursive: true })
      writeFileSync(join(app, name), text)
    }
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

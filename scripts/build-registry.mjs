// Writes registry.json and the installable items in r/. Run "npm run build:registry" after any change in kit/ or registry/.
import { execSync } from 'node:child_process'
import { readdirSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))

const listFiles = (folder) => readdirSync(join(root, folder), { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => relative(join(root, folder), join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
  .sort()

const component = (path) => ({ path, type: 'registry:component', target: `@components/88os/${path.split('/').at(-1)}` })

const files = [
  ...listFiles('kit').map((name) => ({ path: `kit/${name}`, type: 'registry:file', target: `~/88os/${name}` })),
  ...listFiles('registry').map((name) => component(`registry/${name}`)),
  // particle-canvas.tsx imports the engine, and the path to 88os/ differs per project.
  component('kit/particle-field.js'),
  component('kit/particle-field.d.ts'),
]

const theme = {
  'font-sans': 'var(--os-font-sans)',
  'font-mono': 'var(--os-font-mono)',
  'font-display': 'var(--os-font-display)',
  'radius-sm': '4px',
  'radius-md': '6px',
  ...Object.fromEntries(['lg', 'xl', '2xl', '3xl', '4xl'].map((size) => [`radius-${size}`, '8px'])),
}

const docs = `88OS is in 88os/ and components/88os/. To finish:
1. Paste 88os/agents-snippet.md into AGENTS.md or CLAUDE.md. Without it an AI does not know that 88os/DESIGN.md exists.
2. Put "dark" on <html> and load the three fonts: see "Set up Next.js" in 88os/DESIGN.md, or the line on Vite below it.
3. Add the shadcn/ui primitives you need, for example: npx shadcn@4.24.1 add button input dialog tabs sonner
If the build cannot resolve 88os/tokens.css, this was the wrong one of the two items: delete the three 88os imports from your main CSS file and install the other (88os or 88os-src).`

// registry:theme and not registry:item: only a theme replaces the font and radius lines the project already has.
const item = (name, description, kitPath) => ({
  name,
  type: 'registry:theme',
  title: '88OS brand kit',
  description,
  files,
  cssVars: { theme },
  css: Object.fromEntries(['tokens.css', '88os.css', 'shadcn.css'].map((file) => [`@import "${kitPath}/${file}"`, {}])),
  docs,
})

export const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: '88os',
  homepage: 'https://branding.88os.ai',
  items: [
    item('88os', 'For projects whose main CSS file is in app/ or src/.', '../88os'),
    item('88os-src', 'For projects whose main CSS file is in src/app/.', '../../88os'),
  ],
}

if (process.argv[1]?.endsWith('build-registry.mjs')) {
  writeFileSync(join(root, 'registry.json'), `${JSON.stringify(registry, null, 2)}\n`)
  execSync('npx shadcn@4.24.1 build -o r', { cwd: root, stdio: 'inherit' })
}

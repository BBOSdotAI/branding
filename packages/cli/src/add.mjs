import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { plain } from './data.mjs'

/** The whole screens that "88os add" copies into a project, and what each is. */
export const TEMPLATES = {
  login: 'Sign in with email and password, or with Google.',
  'settings-form': 'Workspace settings: checked fields, a save bar and a delete dialog.',
  'task-dashboard': 'System overview: numbers, a chart and the tasks that need attention.',
  'kanban-board': 'Sprint board with a "Create task" dialog.',
  'ai-chat': 'Chat with an agent: a file, a task, a progress bar and a message box.',
  'agent-approval': 'Approve or reject what an agent wants to do, with the queue beside it.',
  'telegram-mini-app': 'Telegram Mini App: the tasks of one person.',
  'landing-hero': 'Landing page: a hero with dots, the path of a request and three cards.',
  'social-cover': 'Cover for a social post, 1080 × 1350.',
  'pitch-slide': 'One slide, 1920 × 1080.',
}

const findTemplate = (query = '') => Object.keys(TEMPLATES).find((name) => plain(name) === plain(query))

export function templateDocs(query) {
  const name = findTemplate(query)
  return name && `# ${name} (template)

${TEMPLATES[name]}

Copy it into a project: \`npx @88os/cli add ${name}\`. That gives \`${name}.tsx\` and \`${name}.css\`, which are yours to change. It needs \`@88os/core\`.

Before you ship, replace the example words and data, and the server call if there is one. For other words or another language, pass a \`text\` prop with the keys of \`english\` in the file.`
}

/** Copies one template. Writes nothing when one of its files is already there. */
export function add([query, dir], cwd, print) {
  const name = findTemplate(query)
  if (!name) {
    print(`${query ? `No template named "${query}".` : 'Name a template.'} There are: ${Object.keys(TEMPLATES).join(', ')}.`)
    return 1
  }
  dir ??= existsSync(join(cwd, 'src')) ? 'src/components' : 'components'
  const files = [`${name}.tsx`, `${name}.css`]
  const taken = files.filter((file) => existsSync(resolve(cwd, dir, file)))
  if (taken.length) {
    print(`Already in ${dir}: ${taken.join(', ')}. Nothing was written.`)
    return 1
  }
  mkdirSync(resolve(cwd, dir), { recursive: true })
  for (const file of files) copyFileSync(new URL(`../templates/${name}/${file}`, import.meta.url), resolve(cwd, dir, file))
  print(`Added ${files.join(' and ')} to ${dir}.

Then, in the project:
  npm install @88os/core
The root layout must import '@88os/core/styles.css' once: see "88os init".

The screen is the default export of ${name}.tsx. Before you ship, replace its example words and data, and the server call if there is one.`)
  return 0
}

import { add, templateDocs, TEMPLATES } from './add.mjs'
import { check } from './check.mjs'
import { closest, DATA, find } from './data.mjs'
import { init } from './init.mjs'

const USAGE = `88os ${DATA.version}

  88os list [--json]    the components, templates and design text sections
  88os docs <name>      one component, template or section, as Markdown
  88os add <name> [dir] copy a template, a whole screen, into a project
  88os init             add the 88OS rules to AGENTS.md or CLAUDE.md
  88os check [path...]  find brand mistakes in a project
  88os mcp              serve the same answers to an agent over the Model Context Protocol (stdio)

check reads one line at a time: colours, token names, fonts, corners, shadows, gradients and motion.
It does not see layout, contrast, keyboard use or wording: 0 errors does not mean the screen is on brand.`

function list(args, print) {
  const { components, sections } = DATA
  if (args.includes('--json')) {
    print(JSON.stringify([
      ...components.map(({ name, group, description }) => ({ name, kind: 'component', group, description })),
      ...Object.entries(TEMPLATES).map(([name, description]) => ({ name, kind: 'template', description })),
      ...sections.map(({ slug, title }) => ({ name: slug, kind: 'section', description: title })),
    ], null, 2))
    return 0
  }
  const width = Math.max(...[...components.map(({ name }) => name), ...Object.keys(TEMPLATES)].map((name) => name.length))
  for (const group of [...new Set(components.map((component) => component.group))].sort()) {
    print(`${group}`)
    for (const { name, description } of components.filter((component) => component.group === group)) print(`  ${name.padEnd(width)}  ${description}`)
  }
  print('\nTemplates: whole screens to copy with "88os add <name>"')
  for (const [name, description] of Object.entries(TEMPLATES)) print(`  ${name.padEnd(width)}  ${description}`)
  print(`\nSections of the design text: ${sections.map(({ slug }) => slug).join(', ')}`)
  return 0
}

function docs([name], print) {
  // "kanban-board" is both a component and a template: show both.
  const found = name ? [find(name)?.markdown, templateDocs(name)].filter(Boolean) : []
  if (found.length) print(found.join('\n\n'))
  else if (name) print(`Nothing is named "${name}". Did you mean ${closest(name, Object.keys(TEMPLATES)).join(', ')}?`)
  else print('Name a component, a template or a section: "88os list" shows them.')
  return found.length ? 0 : 1
}

/** Returns the exit code. */
export function run([command, ...args], cwd, print) {
  if (args.includes('--help')) command = 'help'
  if (command === 'list') return list(args, print)
  if (command === 'docs') return docs(args, print)
  if (command === 'add') return add(args, cwd, print)
  if (command === 'init') return init(cwd, print)
  if (command === 'check') return check(args, cwd, print)
  if (command === '--version') print(DATA.version)
  else print(command && !['help', '--help'].includes(command) ? `Unknown command "${command}".\n\n${USAGE}` : USAGE)
  return !command || ['help', '--help', '--version'].includes(command) ? 0 : 1
}

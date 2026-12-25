import { check } from './check.mjs'
import { closest, DATA, find } from './data.mjs'
import { init } from './init.mjs'

const USAGE = `88os ${DATA.version}

  88os list [--json]    the components, and the sections of the design text
  88os docs <name>      one component or section, as Markdown
  88os init             add the 88OS rules to AGENTS.md or CLAUDE.md
  88os check [path...]  find brand mistakes in a project`

function list(args, print) {
  const { components, sections } = DATA
  if (args.includes('--json')) {
    print(JSON.stringify([
      ...components.map(({ name, group, description }) => ({ name, kind: 'component', group, description })),
      ...sections.map(({ slug, title }) => ({ name: slug, kind: 'section', description: title })),
    ], null, 2))
    return 0
  }
  const width = Math.max(...components.map(({ name }) => name.length))
  for (const group of [...new Set(components.map((component) => component.group))].sort()) {
    print(`${group}`)
    for (const { name, description } of components.filter((component) => component.group === group)) print(`  ${name.padEnd(width)}  ${description}`)
  }
  print(`\nSections of the design text: ${sections.map(({ slug }) => slug).join(', ')}`)
  return 0
}

function docs([name], print) {
  const entry = name && find(name)
  if (entry) print(entry.markdown)
  else if (name) print(`No component or section named "${name}". Did you mean ${closest(name).join(', ')}?`)
  else print('Name a component or a section: "88os list" shows them.')
  return entry ? 0 : 1
}

/** Returns the exit code. */
export function run([command, ...args], cwd, print) {
  if (args.includes('--help')) command = 'help'
  if (command === 'list') return list(args, print)
  if (command === 'docs') return docs(args, print)
  if (command === 'init') return init(cwd, print)
  if (command === 'check') return check(args, cwd, print)
  if (command === '--version') print(DATA.version)
  else print(command && !['help', '--help'].includes(command) ? `Unknown command "${command}".\n\n${USAGE}` : USAGE)
  return !command || ['help', '--help', '--version'].includes(command) ? 0 : 1
}

import { add, templateDocs, TEMPLATES } from './add.mjs'
import { check } from './check.mjs'
import { closest, DATA, find } from './data.mjs'
import { init } from './init.mjs'

const USAGE = `88os ${DATA.version}

  88os list [--json]    the components, templates and design text sections
  88os docs <name>      one component, template or section, as Markdown
  88os add <name> [dir] copy a template, a whole screen, into a project (--print: show it only)
  88os init             add the 88OS rules to AGENTS.md or CLAUDE.md
  88os check [path...]  find brand mistakes in a project
  88os mcp              serve the same answers to an agent over the Model Context Protocol (stdio)
  88os <command> --help what one command does

check reads one line at a time: colours, token names, fonts, type sizes, spacing, corners, shadows,
gradients and motion.
It does not see layout, contrast, keyboard use or wording: 0 errors does not mean the screen is on brand.`

const HELP = {
  list: `88os list [--json]

Prints the components by group, the templates and the names of the design text sections. --json gives them as data.`,
  docs: `88os docs <name>

Prints one component, template or section of the design text as Markdown. The name works in any case, with or
without hyphens. Exit code 1 when nothing has that name.`,
  add: `88os add <name> [dir]
88os add <name> --print

Copies <name>.tsx and <name>.css into dir. Without dir: src/components, or components when there is no src folder.
Writes nothing when one of the two files is already there. Exit code 1 then, and for a name that is not a template.
--print shows the two files and writes nothing.`,
  init: `88os init

Adds the 88OS rules to AGENTS.md, or to CLAUDE.md when only that exists. A file that already has the section is
left as it is. Changes no other file.`,
  check: `88os check [path...]

Reads the files under the paths, by default the current folder, without node_modules, build output and folders that
start with a dot. Reports colours, token names, fonts, corners, shadows, gradients, motion, spacing off the 4px grid
and type sizes that no token has, one line at a time, and, when it reads the whole current folder (no path, or "."),
a missing import of the styles. It does not see layout, contrast, keyboard use or wording.

Exit code 1 with an error, or when there is nothing to check; warnings alone exit 0.
A comment with "os-allow: <reason>" on the same line accepts a finding.`,
  mcp: `88os mcp

Serves list, get_docs, get_template and check_source over the Model Context Protocol on stdio. The tools only read
what ships with this package.`,
}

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
  if (args.includes('--help')) {
    print(Object.hasOwn(HELP, command) ? HELP[command] : USAGE)
    return 0
  }
  if (command === 'list') return list(args, print)
  if (command === 'docs') return docs(args, print)
  if (command === 'add') return add(args, cwd, print)
  if (command === 'init') return init(cwd, print)
  if (command === 'check') return check(args, cwd, print)
  if (command === '--version') print(DATA.version)
  else print(command && !['help', '--help'].includes(command) ? `Unknown command "${command}".\n\n${USAGE}` : USAGE)
  return !command || ['help', '--help', '--version'].includes(command) ? 0 : 1
}

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const HEADING = '## UI and brand (88OS)'

const NEXT = `
Then, in the project:
  npm install @88os/core
  npm install -D @88os/cli # so that "npx @88os/cli" runs the version of this project

And once, in the root layout:
  import '@88os/core/base.css' // optional: the background, text and focus of the page
  import '@88os/core/styles.css'

The three fonts: see "88os docs overview".`

/** Adds the agent rules to AGENTS.md, or to CLAUDE.md when only that exists. Changes no other file. */
export function init(cwd, print) {
  const [agents, claude] = ['AGENTS.md', 'CLAUDE.md'].map((name) => join(cwd, name))
  const file = !existsSync(agents) && existsSync(claude) ? claude : agents
  const name = file === claude ? 'CLAUDE.md' : 'AGENTS.md'
  const text = existsSync(file) ? readFileSync(file, 'utf8') : ''
  if (text.includes(HEADING)) {
    print(`${name} already has a "${HEADING}" section: left as it is.`)
  } else {
    const snippet = readFileSync(new URL('./agents-snippet.md', import.meta.url), 'utf8').replaceAll('\r\n', '\n')
    writeFileSync(file, text ? `${text.replace(/\n*$/, '')}\n\n${snippet}` : snippet)
    print(`${name}: added the 88OS rules.`)
  }
  print(NEXT)
  return 0
}

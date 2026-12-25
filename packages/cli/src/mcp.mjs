// "88os mcp": the answers of the CLI over the Model Context Protocol, on stdio. Every tool only reads what
// ships with this package: none reads or writes a file of the machine. All use of the SDK stays here.
import { McpServer } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { readFileSync } from 'node:fs'
import { extname } from 'node:path'
import * as z from 'zod'
import { findTemplate, templateDocs, TEMPLATES } from './add.mjs'
import { checkSource } from './check-rules.mjs'
import { EXTENSIONS, findingLine } from './check.mjs'
import { run } from './commands.mjs'
import { closest, DATA } from './data.mjs'

const INSTRUCTIONS = `88OS is a design system: React components in @88os/core, CSS variables named --os-* and written rules.
Before UI work, call list, then get_docs for "overview" and "dos-and-donts", and for every component you use.
For a whole screen, start from get_template. Where a text says "88os docs" or "88os add", call get_docs or get_template.
Before you report UI work as done, call check_source on each file you wrote and fix every error and every warning, or ask.`

const name = z.string().min(1).max(100)
const answer = (...parts) => ({ content: parts.map((text) => ({ type: 'text', text })) })
const refusal = (text) => ({ ...answer(text), isError: true })

/** What a command of the CLI prints. */
function command(args) {
  const lines = []
  const status = run(args, process.cwd(), (line) => lines.push(line))
  return (status ? refusal : answer)(lines.join('\n'))
}

function getTemplate(query) {
  const found = findTemplate(query)
  if (!found) return refusal(`No template named "${query}". Did you mean ${closest(query, Object.keys(TEMPLATES), []).join(', ')}?`)
  const files = ['tsx', 'css'].map((type) => {
    const file = `${found}.${type}`
    return `${file}\n\n\`\`\`${type}\n${readFileSync(new URL(`../templates/${found}/${file}`, import.meta.url), 'utf8')}\`\`\``
  })
  return answer(`${templateDocs(found)}\n\nOr write the two files below into the project yourself.`, ...files)
}

function check(filename, content) {
  if (!EXTENSIONS.has(extname(filename))) return refusal(`Only ${[...EXTENSIONS].join(' ')} files are checked.`)
  const findings = checkSource(filename, content)
  const count = (level) => findings.filter((finding) => finding.level === level).length
  return answer([...findings.map((finding) => findingLine(filename, finding)), `${count('error')} errors, ${count('warn')} warnings, ${count('allowed')} os-allow`].join('\n'))
}

function createServer() {
  const server = new McpServer({ name: '88os', version: DATA.version }, { instructions: INSTRUCTIONS })
  const tool = (toolName, description, shape, handle) => server.registerTool(toolName, {
    description,
    inputSchema: z.object(shape),
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, handle)

  tool('list', 'The components, templates and design text sections of 88OS.', {}, () => command(['list']))
  tool('get_docs', 'One component, template or section of the design text, as Markdown.', { name }, (input) => command(['docs', input.name]))
  tool('get_template', 'The source of a template, a whole screen: its .tsx and its .css.', { name }, (input) => getTemplate(input.name))
  tool('check_source', 'Find brand mistakes in the content of one file.', { filename: z.string().min(1).max(255), content: z.string().max(500_000) }, (input) => check(input.filename, input.content))
  return server
}

// stdout carries the protocol: errors go to stderr.
export const serve = () => serveStdio(createServer, { onerror: (error) => console.error(error.message) })

// "node scripts/check-components.mjs": every component in src/ has its files, export, docs and examples.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/
/** src/theme holds the tokens and page styles, not a component. */
const NOT_A_COMPONENT = 'theme'
const STANDARD_PROPS = new Set(['children', 'className', 'style', 'ref', 'key'])

function checkFiles(root, report) {
  for (const top of ['src', 'scripts']) {
    if (!existsSync(join(root, top))) continue
    for (const entry of readdirSync(join(root, top), { recursive: true, withFileTypes: true })) {
      const path = join(entry.parentPath, entry.name)
      if (/(^|[\\/])(\.|__snapshots__)/.test(path.slice(root.length))) continue
      if (!KEBAB.test(entry.name.split('.')[0])) report(path, 'name is not kebab-case')
      if (entry.isFile() && /\.(tsx?|mjs|css)$/.test(entry.name) && readFileSync(path, 'utf8').trimEnd().split('\n').length > 200) report(path, 'over 200 lines')
    }
  }
}

function checkFolders(root, folders, report) {
  const { exports } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  const index = readFileSync(join(root, 'src/index.ts'), 'utf8').split('\n').map((line) => line.trim()).filter(Boolean)
  for (const line of index) {
    if (!folders.some((folder) => line === `export * from './${folder}/index.ts'`)) report('src/index.ts', `not an export of a component folder: ${line}`)
  }
  for (const name of Object.keys(exports)) {
    if (name !== '.' && !name.endsWith('.css') && !folders.includes(name.slice(2))) report('package.json', `${name} has no component folder`)
  }
  for (const folder of folders) {
    for (const file of [`${folder}.tsx`, 'index.ts', `${folder}.test.tsx`, `${folder}.doc.ts`]) {
      if (!existsSync(join(root, 'src', folder, file))) report(`src/${folder}`, `missing ${file}`)
    }
    const entry = exports[`./${folder}`]
    if (entry?.default !== `./dist/${folder}/index.js` || entry.types !== `./dist/${folder}/index.d.ts`) report('package.json', `no export for ./${folder}, with types and default`)
    if (!index.includes(`export * from './${folder}/index.ts'`)) report('src/index.ts', `does not export ${folder}`)
  }
}

/** A TypeScript program over src/, plus one virtual file for each doc example. */
function createProgram(root, examples = new Map()) {
  const config = ts.readConfigFile(join(root, 'tsconfig.json'), ts.sys.readFile).config
  const { options, fileNames } = ts.parseJsonConfigFileContent(config, ts.sys, root)
  const host = ts.createCompilerHost(options)
  const { readFile, fileExists } = host
  host.readFile = (name) => examples.get(resolve(name)) ?? readFile(name)
  host.fileExists = (name) => examples.has(resolve(name)) || fileExists(name)
  return ts.createProgram([...fileNames, ...examples.keys()], options, host)
}

/** name → symbol of what a module exports. */
function exportsOf(program, path) {
  const checker = program.getTypeChecker()
  const file = program.getSourceFile(path.replaceAll('\\', '/'))
  const symbol = file && checker.getSymbolAtLocation(file)
  return new Map((symbol ? checker.getExportsOfModule(symbol) : []).map((entry) =>
    [entry.name, entry.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(entry) : entry]))
}

/** all: every prop it takes. own: those a doc must list, so not the standard ones nor what React gives every element. */
function propsOf(checker, component) {
  const signature = checker.getTypeOfSymbol(component).getCallSignatures()[0]
  if (!signature) return
  const [props] = signature.getParameters()
  const type = props && checker.getTypeOfSymbol(props)
  const all = (type?.isUnion() ? type.types : type ? [type] : []).flatMap((member) => checker.getPropertiesOfType(member))
  const own = all.filter((prop) => prop.declarations?.some((declaration) => !declaration.getSourceFile().fileName.includes('/@types/react/')))
  return { all: new Set(all.map((prop) => prop.name)), own: new Set(own.map((prop) => prop.name).filter((name) => !STANDARD_PROPS.has(name))) }
}

/** The keys of the strings of a doc, as "props.variant". */
const keys = (groups) => Object.entries(groups).flatMap(([group, entries]) => Object.keys(entries ?? {}).map((key) => `${group}.${key}`))
const stringKeys = (doc) => [
  ...(doc.description ? ['description'] : []),
  ...keys({ props: doc.props, 'guidelines.do': doc.guidelines?.do, 'guidelines.dont': doc.guidelines?.dont, a11y: doc.a11y, examples: doc.examples }),
]

/** The JSX elements of a snippet, in order. */
function elementsOf(code) {
  const names = []
  const visit = (node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) names.push(node.tagName.getText())
    ts.forEachChild(node, visit)
  }
  visit(ts.createSourceFile('example.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX))
  return names.join(' ')
}

/** At run time, so that a translation or an English doc written without "satisfies" is caught too. */
async function loadDocs(src, folders, report) {
  const load = async (folder, suffix) => {
    const file = join(src, folder, `${folder}.doc${suffix}.ts`)
    if (!existsSync(file)) return
    const { doc } = await import(pathToFileURL(file).href)
    if (!doc) report(file, 'no "export const doc"')
    return doc
  }
  const docs = []
  for (const folder of folders) {
    const doc = await load(folder, '')
    if (!doc) continue
    const previews = []
    docs.push({ folder, doc, previews })
    if (!Object.keys(doc.examples ?? {}).length) report(`src/${folder}`, 'the doc has no example')
    const checkPreviews = (translation, language, where) => {
      for (const [key, code] of Object.entries(translation.previews ?? {})) {
        const example = doc.examples?.[key]
        if (!example) report(where, `preview "${key}" has no example of that name`)
        else if (elementsOf(code) !== elementsOf(example.code)) report(where, `preview "${key}" does not have the elements of the English example`)
        previews.push({ name: `preview--${folder}--${language}--${key}`, code })
      }
    }
    checkPreviews(doc, 'en', `src/${folder}/${folder}.doc.ts`)
    for (const language of ['vi', 'zh']) {
      const translation = await load(folder, `.${language}`)
      if (!translation) continue
      // In a translation an example is its title only, so both sides have the same keys.
      const [english, translated] = [stringKeys(doc), stringKeys(translation)]
      const where = `src/${folder}/${folder}.doc.${language}.ts`
      for (const key of english) if (!translated.includes(key)) report(where, `no "${key}"`)
      for (const key of translated) if (!english.includes(key)) report(where, `"${key}" is not in the English doc`)
      checkPreviews(translation, language, where)
    }
  }
  return docs
}

export async function checkComponents(root) {
  const errors = []
  const report = (where, what) => errors.push(`${where.replace(root, '').replaceAll('\\', '/').replace(/^\//, '')}: ${what}`)
  const src = join(root, 'src')
  const folders = readdirSync(src, { withFileTypes: true }).filter((entry) => entry.isDirectory() && entry.name !== NOT_A_COMPONENT).map((entry) => entry.name)
  checkFiles(root, report)
  checkFolders(root, folders, report)
  const docs = await loadDocs(src, folders, report)

  const sources = createProgram(root)
  const names = [...exportsOf(sources, join(src, 'index.ts'))].filter(([, symbol]) => symbol.flags & ts.SymbolFlags.Value).map(([name]) => name)
  const snippets = docs.flatMap(({ folder, doc, previews }) =>
    [...Object.entries(doc.examples ?? {}).map(([key, { code }]) => ({ name: `example--${folder}--${key}`, code })),
      ...(doc.playground ? [{ name: `playground--${folder}`, code: doc.playground.code }] : []), ...previews])
  const examples = new Map(snippets.map(({ name, code }) =>
    [resolve(src, `${name}.tsx`), `import { ${names.join(', ')} } from './index.ts'\nexport const Example = () => ${code}\n`]))
  const program = createProgram(root, examples)
  const checker = program.getTypeChecker()

  const typed = program.getSourceFiles().filter((file) => examples.has(resolve(file.fileName)) || /\.doc(\.vi|\.zh)?\.ts$/.test(file.fileName))
  for (const file of typed) {
    for (const diagnostic of [...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file)]) {
      report(resolve(file.fileName), ts.flattenDiagnosticMessageText(diagnostic.messageText, ' '))
    }
  }

  for (const { folder, doc } of docs) {
    const symbol = exportsOf(program, join(src, folder, 'index.ts')).get(doc.name)
    const props = symbol && propsOf(checker, symbol)
    if (!props) {
      report(`src/${folder}`, `index.ts does not export a component ${doc.name}, the name in the doc`)
      continue
    }
    const file = `src/${folder}/${folder}.doc.ts`
    for (const name of props.own) if (!(name in (doc.props ?? {}))) report(file, `prop "${name}" is not documented`)
    for (const name of Object.keys(doc.props ?? {})) if (!props.all.has(name)) report(file, `documents "${name}", which ${doc.name} does not have`)
  }
  return errors
}

if (import.meta.main) {
  const errors = await checkComponents(fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, ''))
  for (const error of errors) console.error(error)
  console.log(`components: ${errors.length} errors`)
  if (errors.length) process.exitCode = 1
}

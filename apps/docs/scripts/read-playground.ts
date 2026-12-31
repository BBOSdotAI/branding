import ts from 'typescript'
import type { ComponentDoc } from '../../../packages/core/src/doc-types.ts'
import type { Control, Playground } from '../lib/playground-code.ts'

const unquote = (text = '') => /^'(.*)'$/.exec(text)?.[1] ?? text

function control(doc: ComponentDoc, name: string, written: string | undefined): Control {
  const prop = doc.props[name]
  if (!prop) throw new Error(`${doc.name}: the playground changes "${name}", which is not a documented prop`)
  if (prop.type === 'boolean') {
    const standard = prop.default === 'true'
    return { name, standard, initial: written === undefined ? standard : written !== '{false}' }
  }
  // A function is for code, not for a list to choose from.
  const options = prop.type.split(' | ').filter((option) => !option.includes('=>')).map((option) => /^'([^']*)'$/.exec(option)?.[1])
  if (!options.every((option) => option !== undefined)) throw new Error(`${doc.name}: the playground cannot change "${name}" of type ${prop.type}`)
  const standard = prop.default && unquote(prop.default)
  return { name, options: options as string[], standard, initial: written ? JSON.parse(written) : standard }
}

/** The one element of doc.playground, taken apart, so that the page can write it again with other props. */
export function readPlayground(doc: ComponentDoc): Playground {
  const { code, props } = doc.playground!
  const file = ts.createSourceFile('playground.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const [statement] = file.statements
  const root = statement && ts.isExpressionStatement(statement) ? statement.expression : undefined
  const element = root && ts.isJsxElement(root) ? root.openingElement : root
  if (!element || !(ts.isJsxOpeningElement(element) || ts.isJsxSelfClosingElement(element)) || element.tagName.getText() !== doc.name) {
    throw new Error(`${doc.name}: the playground is not one <${doc.name}>`)
  }
  const attributes = element.attributes.properties.map((attribute): [string, string] => {
    if (!ts.isJsxAttribute(attribute)) throw new Error(`${doc.name}: the playground has a spread`)
    return [attribute.name.getText(), attribute.initializer?.getText() ?? '']
  })
  const written = Object.fromEntries(attributes)
  return {
    tag: doc.name,
    attributes,
    rest: code.slice(element.attributes.end).trimStart(),
    controls: props.map((name) => control(doc, name, written[name])),
  }
}

/** The element as code that takes the chosen props. */
export const playgroundElement = ({ tag, attributes, rest }: Playground) =>
  `<${[tag, ...attributes.map(([name, value]) => (value ? `${name}=${value}` : name)), '{...props}'].join(' ')}${rest.startsWith('/') ? ' ' : ''}${rest}`

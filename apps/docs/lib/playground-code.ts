export type Value = string | boolean | undefined

/** standard: what the component takes when the prop is not set. Without options, the prop is true or false. */
export type Control = { name: string, options?: string[], standard?: Value, initial?: Value }

/** attributes: name and written value, with '' for a prop that is only named. rest: the element from its end or its children on. */
export type Playground = { tag: string, attributes: [string, string][], rest: string, controls: Control[] }

const written = (value: Value) => (value === true ? '' : typeof value === 'string' ? `"${value}"` : `{${value}}`)

/** The code of the element with the chosen values. A prop at its standard value is left out. */
export function playgroundCode({ tag, attributes, rest, controls }: Playground, values: Record<string, Value>) {
  const all = new Map(attributes)
  for (const { name, standard } of controls) {
    if (values[name] === undefined || values[name] === standard) all.delete(name)
    else all.set(name, written(values[name]))
  }
  const props = [...all].map(([name, value]) => ` ${name}${value && `=${value}`}`).join('')
  return `<${tag}${props}${rest.startsWith('/') ? ' ' : ''}${rest}`
}

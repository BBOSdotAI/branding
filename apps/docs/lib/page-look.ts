/** What the script of the page sets on <html>, besides the theme. "style" holds the variables of an own accent. */
export const LOOK = ['data-accent', 'data-style', 'data-status-colours', 'style']

/** Gives another document the style and the colours of this one. */
export function copyLook(root: HTMLElement) {
  for (const name of LOOK) {
    const value = document.documentElement.getAttribute(name)
    if (value === null) root.removeAttribute(name)
    else root.setAttribute(name, value)
  }
}

/** A page as a text, in the look of now from its first frame on. */
export function withLook(html: string) {
  const root = document.documentElement
  const look = ['data-theme', ...LOOK].flatMap((name) => root.hasAttribute(name) ? [`${name}="${root.getAttribute(name)!.replaceAll('"', '&quot;')}"`] : [])
  return html.replace('<html ', () => `<html ${look.join(' ')} `)
}

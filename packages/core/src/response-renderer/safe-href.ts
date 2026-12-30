/** An address from a model can be anything. Only the web and this site are links: not "javascript:", not "data:". */
export function safeHref(href: string | undefined) {
  if (!href) return undefined
  try {
    return ['http:', 'https:'].includes(new URL(href, 'https://site.invalid').protocol) ? href : undefined
  } catch {
    return undefined
  }
}

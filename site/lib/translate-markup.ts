/** In this order: a comment, an element whose content is not text for people, any other tag, text. */
const PART = /<!--[\s\S]*?-->|<(head|script|style|code|pre)\b[\s\S]*?<\/\1>|<[^>]*>|[^<]+/g
const ATTRIBUTE = /(?<=\s(?:aria-label|placeholder|alt|title)=")[^"]+/g

/** Calls translate with each text that people read in the HTML of the kit, on one line. A text without a small letter, such as TASK-031 or 78%, stays. */
export function translateMarkup(html: string, translate: (text: string) => string) {
  const change = (text: string) => /[a-z]/.test(text) ? text.replace(/\S(?:[\s\S]*\S)?/, (words) => translate(words.replace(/\s+/g, ' '))) : text
  return html.replace(PART, (part, skipped) => {
    if (skipped || part.startsWith('<!--')) return part
    return part.startsWith('<') ? part.replace(ATTRIBUTE, change) : change(part)
  })
}

// Finds English that is left on a translated page.

/** Every string a person or a screen reader gets from the element: text, names, hints and values. */
export const strings = (locator) => locator.evaluateAll((elements) => elements.flatMap((element) => {
  const found = []
  const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, (node) => node.parentElement.closest('script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
  while (texts.nextNode()) found.push(texts.currentNode.textContent)
  for (const part of [element, ...element.querySelectorAll('*')]) {
    for (const name of ['aria-label', 'placeholder', 'title', 'alt', 'aria-valuetext']) found.push(part.getAttribute(name) ?? '')
  }
  return found.map((text) => text.trim())
}))

/** The strings of the English page that are still there on the translated one. keep: names that stay English. */
export function untranslated(english, translated, keep) {
  const before = new Set(english)
  // "Đang duyệt" is already in the English example: it is left over only in Chinese.
  return [...new Set(translated)].filter((text) => before.has(text) && /[A-Za-z]{2}/.test(text) && !/[À-ỹ]/.test(text) && !keep.some((name) => name.test(text)))
}

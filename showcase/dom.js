/** el('p', { class: 'os-muted' }, 'text', node) */
export function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag)
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value)
  node.append(...children)
  return node
}

export function copyButton(getText, label = 'Copy') {
  const button = el('button', { class: 'os-btn', type: 'button' }, label)
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getText())
      button.textContent = 'Copied'
    } catch {
      button.textContent = 'Select the text to copy'
    }
    setTimeout(() => { button.textContent = label }, 1600)
  })
  return button
}

export function codeBlock(text, label) {
  return el('figure', { class: 'sc-code' },
    el('figcaption', { class: 'os-row os-row-between' }, el('span', { class: 'os-eyebrow' }, label), copyButton(() => text)),
    el('pre', { tabindex: '0' }, el('code', {}, text)))
}

/** Renders kit markup. Sample links point nowhere, so they must not change the showcase route. */
export function preview(code) {
  const node = el('div', { class: 'sc-preview' })
  node.innerHTML = code
  node.addEventListener('click', (event) => {
    if (event.target.closest('a')) event.preventDefault()
  })
  return node
}

/** A whole page, scaled down to fit. It is a picture: open the file to use it. */
export function pagePreview(src, title, width, height) {
  const frame = el('iframe', { src, title, width, height, loading: 'lazy' })
  const node = el('div', { class: 'sc-frame', inert: '', style: `aspect-ratio: ${width} / ${height}; max-width: ${height > width ? Math.min(width, 480) : width}px` }, frame)
  new ResizeObserver(() => { frame.style.transform = `scale(${node.clientWidth / width})` }).observe(node)
  return node
}

export function pageHeader(title, description) {
  return el('header', { class: 'sc-header' }, el('h1', {}, title), el('p', { class: 'os-muted' }, description))
}

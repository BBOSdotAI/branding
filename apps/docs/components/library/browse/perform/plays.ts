const all = <E extends HTMLElement>(box: HTMLElement, selector: string) => [...box.querySelectorAll<E>(selector)]
const after = <T>(list: T[], now: T) => list[(list.indexOf(now) + 1) % list.length]

/** The end of a play that takes time. */
type Stop = () => void

/** Each a little later than the one before. */
function inTurn(elements: HTMLElement[], act: (element: HTMLElement) => void): Stop {
  const timers = elements.map((element, index) => setTimeout(() => act(element), index * 140))
  return () => timers.forEach(clearTimeout)
}

/** Sets a field as a hand would: React hears about it. */
function setValue(field: HTMLInputElement | HTMLSelectElement, value: string, type = 'input') {
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value')!.set!.call(field, value)
  field.dispatchEvent(new Event(type, { bubbles: true }))
}

/** Types into an empty field and empties it again. React does not hear it: nothing opens or checks itself. */
const typed = (text: string) => (box: HTMLElement): Stop | void => {
  const field = box.querySelector<HTMLInputElement>('input, textarea')!
  if (field.value) return // the person wrote it
  let length = 0
  const timer = setInterval(() => {
    length++
    field.value = text.slice(0, length)
    if (length > text.length + 18) stop()
  }, 55)
  const stop = () => {
    clearInterval(timer)
    field.value = ''
  }
  return stop
}

/** As a thumb under a finger: slow at both ends. */
function slide(box: HTMLElement): Stop {
  const field = box.querySelector<HTMLInputElement>('input[type=range]')!
  const from = Number(field.value)
  const to = from > 50 ? 22 : 82
  const start = performance.now()
  let frame = requestAnimationFrame(function step(now) {
    const part = Math.min(1, (now - start) / 620)
    const eased = part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2
    setValue(field, String(Math.round(from + (to - from) * eased)))
    if (part < 1) frame = requestAnimationFrame(step)
  })
  return () => cancelAnimationFrame(frame)
}

/** Opens a picture of a popup as the real one: from the size of its button to its own. */
function grow(element: HTMLElement | null, from: string) {
  element?.animate({ clipPath: [`inset(${from} round 18px)`, 'inset(-60px round 78px)'], opacity: [0.2, 1, 1] }, { duration: 460, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
}

const press = (element: HTMLElement) => element.click()
const check = (box: HTMLElement) => inTurn(all(box, 'input[type=checkbox]'), press)
const choose = (box: HTMLElement) => after(all<HTMLInputElement>(box, 'input[type=radio]'), box.querySelector<HTMLInputElement>('input:checked')!).click()
/** The highlight goes to the next row. */
function glide(box: HTMLElement) {
  const now = box.querySelector<HTMLElement>('[data-highlighted]')!
  const next = after(all(box, '[data-row]'), now)
  now.removeAttribute('data-highlighted')
  next.setAttribute('data-highlighted', '')
}

/** No play starts for a person who asks for less motion. */
export const mayPlay = () => !matchMedia('(prefers-reduced-motion: reduce)').matches

/** What an example does by itself, in its own elements. */
export const PLAYS: Record<string, (box: HTMLElement) => Stop | void> = {
  accordion: (box) => box.querySelector<HTMLElement>('button[aria-expanded=false]')?.click(),
  'chat-composer': typed('What changed this week?'),
  checkbox: check,
  combobox: typed('Publish Agent'),
  'command-palette': glide,
  dialog: (box) => grow(box.querySelector('[data-popup]'), 'calc(50% - 18px) calc(50% - 52px)'),
  fieldset: check,
  input: typed('Landing page'),
  menu: glide,
  pagination: (box) => {
    const pages = all(box, 'button').filter(({ textContent }) => /^\d+$/.test(textContent))
    after(pages, pages.find((page) => page.ariaCurrent)!).click()
  },
  popover: (box) => grow(box.querySelector('[data-popup]'), '0 calc(100% - 84px) calc(100% - 36px) 0'),
  radio: choose,
  'segmented-control': choose,
  select: (box) => {
    const field = box.querySelector('select')!
    setValue(field, after([...field.options], field.selectedOptions[0]).value, 'change')
    field.animate({ color: ['transparent', 'transparent', getComputedStyle(field).color] }, { duration: 320 })
  },
  slider: slide,
  switch: check,
  tabs: (box) => after(all(box, '[role=tab]'), box.querySelector<HTMLElement>('[role=tab][aria-selected=true]')!).click(),
  textarea: typed('The report is ready.'),
  toaster: (box) => {
    for (const [index, toast] of all(box, '[data-popup]').entries()) {
      toast.animate({ translate: ['0 40px', '0 0'], scale: [0.9, 1], opacity: [0, 1] }, { duration: 460, delay: index * 120, fill: 'backwards', easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
    }
  },
  'tool-call': (box) => box.querySelector('summary')!.click(),
  tooltip: (box) => { box.querySelector('[data-popup]')!.animate({ scale: [0.7, 1], opacity: [0, 1], translate: ['0 10px', '0 0'] }, { duration: 340, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }) },
}

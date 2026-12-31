'use client'

import { Autocomplete } from '@base-ui/react/autocomplete'
import { Dialog as Base } from '@base-ui/react/dialog'
import * as stylex from '@stylexjs/stylex'
import { type ComponentProps, type MouseEvent, type ReactElement, type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { classNames } from '../class-names.ts'
import { paletteStyles as styles } from '../command-palette-styles.ts'
import { popupStyles } from '../popup-styles.ts'
import { useGlide } from '../use-glide.ts'

/** keywords: words that also find the command. They are not shown. */
export type Command = { id: string; label: string; detail?: string; keywords?: string; shortcut?: string }
type Group = { label: string; items: Command[] }
type Words = { label: string; placeholder: string; emptyLabel: string; closeLabel: string }

export type CommandPaletteProps = Omit<ComponentProps<typeof Base.Popup>, 'className' | 'children' | 'render' | 'onSelect' | 'initialFocus' | 'finalFocus'> & Partial<Words> & {
  /** The commands, under headings. Each id is used once. */
  groups: Group[]
  /** Runs a command, by its id. The palette is already closed, so what the command opens keeps the focus. */
  onSelect: (id: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** A button that opens the palette, for those who do not know the keys. */
  trigger?: ReactElement
  /** Ctrl K or ⌘K opens and closes it. One palette on a page can have it. */
  hotkey?: boolean
  className?: string
  /** Where the palette is added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current. */
  container?: Base.Portal.Props['container']
}

// A held Enter repeats, and would press what the command has just opened.
function dropEnterRepeats(event: KeyboardEvent) {
  if (event.key !== 'Enter') return
  if (event.type === 'keyup') {
    for (const type of ['keydown', 'keyup'] as const) window.removeEventListener(type, dropEnterRepeats, true)
  } else if (event.repeat) {
    event.preventDefault()
    event.stopPropagation()
  }
}

const nameOf = (command: Command) => `${command.label} ${command.detail ?? ''}`.normalize('NFC')

/** The commands that match, those found by name before those found by keywords. */
function useFound(groups: Group[], query: string) {
  const { contains } = Autocomplete.useFilter()
  return groups
    .map((group) => {
      const named = group.items.filter((command) => contains(nameOf(command), query))
      const others = group.items.filter((command) => !named.includes(command) && contains(command.keywords?.normalize('NFC') ?? '', query))
      return { ...group, items: [...named, ...others], first: named.length > 0 }
    })
    .filter(({ items }) => items.length)
    .sort((a, b) => Number(b.first) - Number(a.first))
}

function Search({ groups, onRun, input, label, placeholder, emptyLabel, closeLabel }: Words & {
  groups: Group[]
  onRun: (id: string, byKeys: boolean) => void
  input: RefObject<HTMLInputElement | null>
}) {
  const [query, setQuery] = useState('')
  const found = useFound(groups, query.trim())
  const glide = useGlide()
  return (
    <Autocomplete.Root inline open items={groups} filteredItems={found} value={query} onValueChange={setQuery} autoHighlight="always" keepHighlight itemToStringValue={nameOf}>
      <div {...stylex.props(styles.search)}>
        <svg {...stylex.props(styles.icon)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />
        </svg>
        <Autocomplete.Input
          ref={input}
          aria-label={label}
          placeholder={placeholder}
          spellCheck={false}
          onKeyDown={(event) => {
            // Base UI runs the highlighted command on Space in an empty field.
            const space = event.key === ' ' && !event.currentTarget.value
            const held = event.key === 'Enter' && event.repeat
            if (space || held) event.preventBaseUIHandler()
            if (held) event.preventDefault()
          }}
          {...stylex.props(styles.input)}
        />
        <Base.Close render={<kbd />} nativeButton={false} aria-label={`${closeLabel} (Esc)`} {...stylex.props(styles.key, styles.close)}>Esc</Base.Close>
      </div>
      <Autocomplete.Empty {...stylex.props(styles.empty)}>{emptyLabel}</Autocomplete.Empty>
      <Autocomplete.List ref={glide} aria-label={label} {...stylex.props(popupStyles.glide, styles.list)}>
        {(group: Group) => (
          <Autocomplete.Group key={group.label} items={group.items}>
            <Autocomplete.GroupLabel {...stylex.props(styles.heading)}>{group.label}</Autocomplete.GroupLabel>
            <Autocomplete.Collection>
              {(command: Command) => (
                <Autocomplete.Item
                  key={command.id}
                  value={command}
                  onClick={(event) => {
                    // The second click of a double click, for one on the button that opened the palette.
                    if (event.detail > 1) event.preventBaseUIHandler()
                    else onRun(command.id, event.detail === 0)
                  }}
                  {...stylex.props(styles.option)}
                >
                  <span>{command.label}</span>
                  {command.detail && <span {...stylex.props(styles.trailing, styles.detail)}>{command.detail}</span>}
                  {command.shortcut && <kbd {...stylex.props(styles.key, !command.detail && styles.trailing)}>{command.shortcut}</kbd>}
                </Autocomplete.Item>
              )}
            </Autocomplete.Collection>
          </Autocomplete.Group>
        )}
      </Autocomplete.List>
    </Autocomplete.Root>
  )
}

export function CommandPalette({
  groups, onSelect, open, defaultOpen = false, onOpenChange, trigger, hotkey = true, container, className, onMouseDown,
  label = 'Commands', placeholder = 'Search commands', emptyLabel = 'No results', closeLabel = 'Close', ...props
}: CommandPaletteProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen)
  const shown = open ?? ownOpen
  const input = useRef<HTMLInputElement>(null)
  const actions = useRef<Base.Root.Actions>(null)
  const before = useRef<Element | null>(null)
  const stillShown = useRef(shown)
  const focusGivenBack = useRef(false)
  useLayoutEffect(() => { stillShown.current = shown })
  // A press beside the rows would take the focus out of the search, and Enter would run what nobody sees.
  const keepFocus = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    // A press on the scrollbar of the list is left alone, so that it can be dragged.
    const scrollbar = target.getAttribute('role') === 'listbox' && target.offsetWidth > target.clientWidth && event.nativeEvent.offsetX >= target.clientWidth
    if (target !== input.current && !scrollbar) event.preventDefault()
  }
  const setOpen = (next: boolean) => {
    setOwnOpen(next)
    onOpenChange?.(next)
  }
  const run = (id: string, byKeys: boolean) => {
    if (!stillShown.current) return // it is on its way out
    if (byKeys) for (const type of ['keydown', 'keyup'] as const) window.addEventListener(type, dropEnterRepeats, true)
    flushSync(() => setOpen(false))
    // Taken off the page before the command runs: nothing more can be pressed in it, and the command finds the focus where it was.
    if (!stillShown.current) {
      focusGivenBack.current = true // Base UI would put it back after the command has moved it.
      flushSync(() => actions.current?.unmount())
      if (before.current instanceof HTMLElement) before.current.focus({ preventScroll: true })
    }
    onSelect(id)
  }
  const focusSearch = () => {
    focusGivenBack.current = false
    if (document.activeElement !== input.current) before.current = document.activeElement
    return input.current
  }
  useEffect(() => {
    if (!hotkey) return
    const toggle = (event: KeyboardEvent) => {
      // Autofill sends a keydown without a key.
      if (event.defaultPrevented || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key?.toLowerCase() !== 'k') return
      event.preventDefault()
      if (!event.repeat) setOpen(!shown)
    }
    window.addEventListener('keydown', toggle)
    return () => window.removeEventListener('keydown', toggle)
  })
  return (
    <Base.Root open={shown} onOpenChange={setOpen} actionsRef={actions}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal container={container ?? undefined}>
        <Base.Backdrop onMouseDown={keepFocus} {...stylex.props(styles.layer, popupStyles.backdrop)} />
        <Base.Popup
          {...props}
          aria-label={label}
          initialFocus={focusSearch}
          finalFocus={() => !focusGivenBack.current}
          onMouseDown={(event) => {
            onMouseDown?.(event)
            keepFocus(event)
          }}
          className={classNames(stylex.props(styles.layer, popupStyles.modal, styles.popup).className, className)}
        >
          <Search groups={groups} onRun={run} input={input} label={label} placeholder={placeholder} emptyLabel={emptyLabel} closeLabel={closeLabel} />
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  )
}

import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'CommandPalette',
  kind: 'component',
  group: 'overlays',
  status: 'stable',
  delivery: 'package',
  description: 'Search and run a command from the keyboard, opened with Ctrl K or ⌘K.',
  keywords: 'search, spotlight, cmdk, combobox',
  related: ['primitive/dialog', 'component/top-bar'],
  props: {
    groups: { type: '{ label, items: { id, label, detail?, keywords?, shortcut? }[] }[]', description: 'The commands, under headings. Each id is used once. Keywords find a command and are not shown. A shortcut is shown only: the palette does not bind it.' },
    onSelect: { type: '(id: string) => void', description: 'Runs a command. The palette is already closed, so what the command opens keeps the focus.' },
    open: { type: 'boolean', description: 'Whether the palette is open, when the project keeps it.' },
    defaultOpen: { type: 'boolean', default: 'false', description: 'Open on the first render.' },
    onOpenChange: { type: '(open: boolean) => void', description: 'Called when the palette asks to open or close.' },
    trigger: { type: 'ReactElement', description: 'A button that opens the palette, for those who do not know the keys.' },
    hotkey: { type: 'boolean', default: 'true', description: 'Ctrl K or ⌘K opens and closes it. It takes the shortcut of the browser.' },
    label: { type: 'string', default: "'Commands'", description: 'Your own word that names the palette, its search field and its list.' },
    placeholder: { type: 'string', default: "'Search commands'", description: 'Your own words in the empty search field.' },
    emptyLabel: { type: 'string', default: "'No results'", description: 'Your own words when nothing is found.' },
    closeLabel: { type: 'string', default: "'Close'", description: 'Your own word that names the Esc key on screen, which closes the palette.' },
    container: { type: 'HTMLElement | RefObject', default: '<body>', description: 'Where the palette is added, for a theme on a part of the page. Pass the ref, not ref.current.' },
  },
  guidelines: {
    do: {
      verbs: 'Name a command after what it does: "Create task".',
      button: 'Give a trigger too: a phone has no Ctrl K.',
    },
    dont: {
      only: 'Do not make the palette the only way to do something.',
      twice: 'Do not put two palettes with the hotkey on one page: which one the keys open is not fixed.',
    },
  },
  a11y: {
    keyboard: 'Ctrl K or ⌘K opens it, the arrow keys move, Enter runs the highlighted command, and Escape closes it. The focus goes back where it was.',
    search: 'Typing finds a command by its name and detail, then by its keywords, without regard to case or accents.',
    once: 'A command runs once: a held Enter, Space in an empty field and the Enter of an input method run nothing more.',
  },
  examples: {
    commands: {
      title: 'Commands and tasks',
      code: '<CommandPalette trigger={<Button>Search</Button>} groups={[{ label: \'Actions\', items: [{ id: \'create\', label: \'Create task\', shortcut: \'C\' }] }, { label: \'Tasks\', items: [{ id: \'task-031\', label: \'MCP Sync Server\', detail: \'TASK-031\' }] }]} onSelect={(id) => console.log(id)} />',
    },
  },
  // A page with several previews keeps the shortcut of the browser.
  previews: {
    commands: '<CommandPalette hotkey={false} trigger={<Button>Search</Button>} groups={[{ label: \'Actions\', items: [{ id: \'create\', label: \'Create task\', shortcut: \'C\' }] }, { label: \'Tasks\', items: [{ id: \'task-031\', label: \'MCP Sync Server\', detail: \'TASK-031\' }] }]} onSelect={(id) => console.log(id)} />',
  },
} satisfies ComponentDoc

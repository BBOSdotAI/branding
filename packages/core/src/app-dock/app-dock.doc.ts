import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'AppDock',
  kind: 'primitive',
  group: 'navigation',
  status: 'stable',
  delivery: 'package',
  description: 'Links to the 3 to 5 main areas, each an icon and a word. The project places it, usually fixed to the bottom of the screen.',
  keywords: 'bottom navigation, tab bar',
  related: ['primitive/top-bar', 'primitive/tabs'],
  props: {
    items: { type: '{ label, href, icon, current?, render? }[]', description: 'The places. icon is an svg with its own size, 20px as a rule, hidden from screen readers. current marks the page you are on. render takes the link of a router.' },
    label: { type: 'string', default: "'Apps'", description: 'Your own word that names the navigation.' },
  },
  guidelines: {
    do: { few: 'Keep 3 to 5 places, with one short word each.' },
    dont: { actions: 'Do not put an action such as "Create" in the dock: its items go to places.' },
  },
  a11y: {
    current: 'The current place is marked for screen readers, and underlined with forced colours.',
    target: 'Each item is at least 72px wide and 56px high.',
  },
  examples: {
    dock: {
      title: 'App dock',
      code: '<AppDock items={[{ label: \'Home\', href: \'#home\', current: true, icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="9" /></svg> }, { label: \'Tasks\', href: \'#tasks\', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5h14v14H5z" /></svg> }, { label: \'Team\', href: \'#team\', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4l8 16H4z" /></svg> }]} />',
    },
  },
} satisfies ComponentDoc

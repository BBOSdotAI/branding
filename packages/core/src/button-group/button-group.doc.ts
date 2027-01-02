import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'ButtonGroup',
  kind: 'primitive',
  group: 'actions',
  status: 'experimental',
  delivery: 'package',
  description: 'Buttons that belong together, as one button with parts. Put Button elements in it, or a Menu with a Button as its trigger.',
  keywords: 'split button, toolbar, joined buttons',
  related: ['primitive/button', 'primitive/menu', 'primitive/segmented-control'],
  props: {
    label: { type: 'string', description: 'The name of the group for screen readers.' },
    variant: { type: "'primary' | 'secondary'", default: "'secondary'", description: 'The look of every button in it. Their own variant does not count.' },
    size: { type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The size of every button in it: 28, 36 or 44px high. On a touch screen each is at least 44px.' },
  },
  guidelines: {
    do: {
      together: 'Use it for actions on the same thing, such as copy, move and archive.',
      split: 'For a split button, put the usual action first and the other ways in a menu.',
    },
    dont: {
      choice: 'Do not use it to choose one of several views: use SegmentedControl.',
      danger: 'Do not put a deletion next to a harmless action without a question after it.',
      link: 'Do not put a ButtonLink in it: it keeps a look of its own.',
    },
  },
  a11y: {
    name: 'It is a group with a name, and every button in it keeps its own. An icon button needs aria-label.',
    keyboard: 'Tab goes to each button in turn.',
    motion: 'A patch slides under the pointer. With reduced motion it is there at once.',
  },
  examples: {
    words: { title: 'Actions on the same thing', code: '<ButtonGroup label="Files"><Button>Copy</Button><Button>Move</Button><Button>Archive</Button></ButtonGroup>' },
    split: { title: 'Split button', code: '<ButtonGroup label="Merge" variant="primary"><Button>Squash and merge</Button><Menu trigger={<Button iconOnly aria-label="Other ways to merge"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></Button>} align="end" groups={[{ items: [{ id: \'rebase\', label: \'Rebase and merge\' }, { id: \'merge\', label: \'Merge commit\' }] }]} /></ButtonGroup>' },
    sizes: { title: 'Sizes', code: '<><ButtonGroup label="Small" size="sm"><Button>Copy</Button><Button>Move</Button></ButtonGroup><ButtonGroup label="Medium"><Button>Copy</Button><Button>Move</Button></ButtonGroup><ButtonGroup label="Large" size="lg"><Button>Copy</Button><Button>Move</Button></ButtonGroup></>' },
  },
  playground: { code: '<ButtonGroup label="Files"><Button>Copy</Button><Button>Move</Button><Button>Archive</Button></ButtonGroup>', props: ['variant', 'size'] },
} satisfies ComponentDoc

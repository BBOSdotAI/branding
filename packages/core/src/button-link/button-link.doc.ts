import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'ButtonLink',
  kind: 'primitive',
  group: 'actions',
  status: 'stable',
  delivery: 'package',
  description: 'A link with the look of a button, for going to another page.',
  related: ['primitive/button'],
  props: {
    variant: { type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'danger-solid'", default: "'secondary'", description: 'How much the link stands out.' },
    size: { type: "'sm' | 'md' | 'lg'", default: "'md'", description: '28, 36 or 44px high. On a touch screen each is at least 44px.' },
    href: { type: 'string', description: 'Where the link goes. Needed unless render is given.' },
    render: { type: 'ReactElement', description: 'The link of a router, such as <Link href="/tasks" />. It gets the look, the text and the other props. Its own className is kept; any other prop given to both comes from ButtonLink.' },
  },
  guidelines: {
    do: {
      router: 'Pass the link of your router in render, so that the page does not load again.',
    },
    dont: {
      action: 'Do not use it for an action on the page: use Button.',
      disabled: 'Do not disable a link. Leave it out while there is nowhere to go.',
    },
  },
  a11y: {
    link: 'It is read and works as a link: Enter follows it, and it can be opened in a new tab.',
    touch: 'On a touch screen the link is at least --os-touch (44px) high, even when the theme sets a smaller control.',
  },
  examples: {
    link: { title: 'Link as a button', code: '<ButtonLink href="#tasks">View tasks</ButtonLink>' },
    render: { title: 'With the link of a router', code: '<ButtonLink variant="primary" render={<a href="#new" />}>Create task</ButtonLink>' },
  },
  playground: { code: '<ButtonLink href="#tasks">View tasks</ButtonLink>', props: ['variant'] },
} satisfies ComponentDoc

Build your own component around the ones of the package. Do not copy one to change it: a copy gets no fixes, no accessibility work and no new theme.

## Wrap for a meaning

A wrapper is worth it when it holds a decision of your product. This one turns the states of a server into the states of the system, in one place:

```tsx components/run-state.tsx
import { AgentStatus } from '@88os/core'

const STATES = {
  PENDING: 'queued',
  ACTIVE: 'running',
  NEEDS_REVIEW: 'approval',
  SUCCEEDED: 'done',
  ERROR: 'failed',
} as const

export function RunState({ state }: { state: keyof typeof STATES }) {
  return <AgentStatus state={STATES[state]} />
}
```

A new state on the server is then a type error, and not a missing dot on some page.

## Wrap for a behaviour

This button knows when its form is being sent:

```tsx components/submit-button.tsx
'use client'

import { Button, type ButtonProps } from '@88os/core'
import { useFormStatus } from 'react-dom'

export function SubmitButton(props: ButtonProps) {
  const { pending } = useFormStatus()
  return <Button {...props} type="submit" variant="primary" loading={pending} />
}
```

Take the props of the component and pass them on, so that the wrapper can do what the button can.

## Build a new one

When nothing fits, build it from the variables. It belongs to the system when:

- every colour, corner, font and duration is a variable;
- it works with the keyboard, and the focus is visible;
- it says its state in words;
- it has its loading, empty and error states;
- it fits at 320px wide, and in both themes.

An agent should ask before it does this: [Agent instructions](/docs/ai/agent-instructions) tells it so.

## Give it back

Something that several products need belongs in the package. [CONTRIBUTING.md](https://github.com/BBOSdotAI/branding/blob/main/CONTRIBUTING.md) says how to propose it, and [packages/README.md](https://github.com/BBOSdotAI/branding/blob/main/packages/README.md) lists the files that a component needs.

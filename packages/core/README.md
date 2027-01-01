# @88os/core

The React components of the 88OS design system, for people and AI agents. Black, white and grey, with one accent that you choose.

Every component with live examples: <https://branding.88os.ai>. All rules and components in one file for an AI: <https://branding.88os.ai/DESIGN.md>.

## Install

```sh
npm install @88os/core
```

It needs React 19 or newer.

## Use

Once, in the root layout:

```ts
import '@88os/core/base.css' // optional: the background, text and focus of the page
import '@88os/core/styles.css'
```

Then:

```tsx
import { Button } from '@88os/core'

export default function Page() {
  return <Button variant="primary">Create task</Button>
}
```

Each component also has a path of its own, such as `@88os/core/button`.

## Fonts and theme

The type is Inter and IBM Plex Mono. Your project loads them, under those names or in the variables `--font-inter` and `--font-plex-mono`.

Every value is an `--os-*` CSS variable: set one on `:root` to change it. `--os-accent` and `--os-on-accent` are the one colour of your project. `@88os/core/tokens.css` holds the variables alone.

## For an agent

[`@88os/cli`](https://www.npmjs.com/package/@88os/cli) gives an agent the docs, the rules and whole screens to start from.

## License

Apache-2.0. The license does not cover the 88OS name and logo: they may not be used to name or brand another product. Icons from Lucide: see `THIRD-PARTY-NOTICES.md`.

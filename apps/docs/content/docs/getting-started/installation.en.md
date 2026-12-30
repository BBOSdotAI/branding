## What you need

- React 19 or newer.
- A bundler that takes a CSS import from a package, such as Next.js or Vite.
- Node 22.18 or newer, only for the command line `@88os/cli`.

## Install the package

```sh
npm install @88os/core
```

## Load the styles and the fonts

Import the styles once, in the root of the application, and load the three typefaces. In Next.js this is the root layout:

<!-- include: layout -->

`styles.css` is needed. `base.css` is optional: it sets the background, the text and the focus ring of the page.

A project from `create-next-app` has a `globals.css` with colours and fonts of its own. They win over `base.css`, so remove them. With Tailwind, this is all that stays in the file:

```css app/globals.css
@import "tailwindcss";
```

## Without Next.js

Import the same two files where the application starts:

```tsx src/main.tsx
import '@88os/core/base.css'
import '@88os/core/styles.css'
import { Button } from '@88os/core'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(<Button variant="primary">Create task</Button>)
```

Then load the fonts in the `<head>` of the page:

```html index.html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Inter:wght@400..600&family=Plus+Jakarta+Sans:wght@500..700&display=swap">
```

## Check that it works

Put a button on a page:

```tsx app/page.tsx
import { Button } from '@88os/core'

export default function Page() {
  return <Button variant="primary">Create task</Button>
}
```

You see a white button on a dark page. If the button looks like plain text, `styles.css` is not loaded. If the letters look like the font of your system, the fonts are not.

Next: [build a first page](/docs/getting-started/quick-start).

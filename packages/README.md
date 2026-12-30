# Packages

`core` is the React and StyleX package, `tokens` the source of its `--os-*` variables. Run everything with pnpm.

| Command | In | Does |
|---|---|---|
| `pnpm check` | `core` (root: `npm run check:packages`) | types, component contract, unit and token tests |
| `pnpm build` | `core` | writes `dist/` |
| `pnpm check:consumer` | `core` | installs the packed package in a new Next app and looks at it in Chrome |
| `pnpm generate` | `tokens` | rewrites `tokens.stylex.ts` after a change in `tokens.json` |

## Add a component

One component per folder. Only its parts, such as `DialogClose`, sit beside it, and the doc of the component covers them; the check does not look at their props. A folder in `src/` is always a component: code that components share is a flat file in `src/`, such as `choice.tsx`.

A form control has an element around it for layout. `className`, `style` and `hidden` go there, `ref` and the other props to the control. A component that sets `display` on its outer element writes it as `{ default: …, '[hidden]': 'none' }`, or the `hidden` attribute does nothing.

1. Make `core/src/<name>/`, kebab-case, with these files (copy `button/` as a start):
   - `<name>.tsx`: the component. `'use client'` if it has state, handlers or `useId`: ids made in a Server Component repeat after a client navigation. Values come from the token variables. Code files stay under 200 lines.
   - `index.ts`: `export { Name, type NameProps } from './<name>.tsx'`
   - `<name>.test.tsx`: what the person and the screen reader get, not class names.
   - `<name>.doc.ts`: `satisfies ComponentDoc`. List every prop of the component's own. `kind` is its place in the library: a primitive is a basic control or container, a component is made for work with agents and tasks.
     `whenToUse` and `whenNotToUse` help a person and an AI to choose; `keywords` are other names that people search for, such as "modal". `related` names other items as `kind/slug`. `playground` is one element of the component and the props that the reader can change on its page.
   - `<name>.doc.vi.ts` and `<name>.doc.zh.ts`, optional: without them the site shows the English docs. `satisfies Translation<typeof english>`. Words of the site are in `../apps/docs/messages/`. For an example that shows words, add `previews`: the same code with them translated, also the words the component writes by itself. The docs site shows it next to the English code.
2. Add `export * from './<name>/index.ts'` to `core/src/index.ts`.
3. Add `"./<name>": { "types": "./dist/<name>/index.d.ts", "default": "./dist/<name>/index.js" }` to `exports` in `core/package.json`.
4. Run `pnpm check`.

A control guards what a theme must not take away, as `Button` does: at least `--os-touch` on a touch screen, and no motion when the person asks for none.

## Theme

A theme is a CSS file that sets `--os-*` (names in `tokens/tokens.json`), unlayered or in the `theme` or `base` layer. `base.css` is optional page styling.

- On `:root` it changes the whole page.
- On a part of the page, a `Dialog` opens in `<body>` and does not get it: pass `container`. A transform or z-index on the container, or above it, also traps the dialog there.
- A part that changes `--os-font-sans` must set `--os-font-display` too: headings read it from `:root`.
- In the same way, a part that changes `--os-priority-p0` must set `--os-danger` too.
- `data-theme="light"` takes the values of `tokens/themes/light.json`, on `<html>` or on a part of the page; `data-theme="dark"` takes the default ones back. A part also needs its own `background` and `color`.

`tokens/tokens.json` is the default theme and names every token; a file in `tokens/themes/` holds only what differs. Both are marked `temporary`: the visual foundation is not final. So a component takes every colour, corner, shadow, font and duration from a token, and `core/scripts/stress-theme.css`, a theme as far from the default as it goes, is checked on every page. `$extensions.rules` in `tokens.json` says whether the look may use gradients and shadows: `88os check` reads it.

## CLI

`cli/` is `@88os/cli` (`88os list|docs|add|init|check`). `pnpm --filter @88os/cli check` builds `data/docs.json` from the `*.doc.ts` files and the design text of the site, then tests the commands. `scripts/` may read `apps/docs`; `bin/` and `src/` ship and may not. A brand rule is a line in `cli/src/check-rules.mjs` with a case that is flagged and one that is accepted in `cli/tests/`.

`cli/resources/<kind>s/<name>/` holds what `88os add` copies, such as a whole screen: `<name>.tsx` and `<name>.css`. Its `<name>.doc.ts` (`satisfies ResourceDoc`), `text.vi.ts` and `text.zh.ts`, typed against its English words, do not ship. It is listed in `cli/resources/index.ts`, and the docs site shows every listed one in the library (its name and description in the other languages are in `cli/resources/translations.ts`, optional). `cli/src/mcp.mjs` is `88os mcp`: the same answers over the Model Context Protocol, and the only file that uses the MCP SDK. `pnpm --filter @88os/cli check:consumer` installs the packed core and CLI in a new Next app, adds every template and checks it in Chrome.

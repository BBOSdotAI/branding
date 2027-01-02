Four steps that make a project keep to the system, also when somebody new or an agent works on it.

## Install the command line

```sh
npm install -D @88os/cli
```

As a dev dependency, `npx @88os/cli` runs the version of the project. Keep it at the version of `@88os/core`: the two are released together.

## Tell the agents

```sh
npx @88os/cli init
```

This adds a section with the rules to `AGENTS.md`, or to `CLAUDE.md` when only that file exists. It changes no other file, and does nothing when the section is already there. Commit the file. [Agent instructions](/docs/ai/agent-instructions) shows what to do for a tool that does not read it.

## Clear what the starter brought

Colours and fonts of a starter project fight with the variables. On a new project from `create-next-app`, `npx @88os/cli check` finds them in `app/globals.css` and `app/page.tsx`: remove them, or replace the page.

In a project that already has CSS, load it inside a layer, or it overrides the components:

```css
@import "legacy.css" layer(base);
```

## Check in CI

Add a script to `package.json`, and run it where you run the tests:

```json package.json
{
  "scripts": {
    "check:brand": "88os check"
  }
}
```

It exits with code 1 when it finds an error. Warnings alone pass. A comment with `os-allow: <reason>` on the same line accepts one finding, such as the colour of a partner's logo.

## Set the language and the theme

Both go on `<html>`:

```tsx
<html lang="vi" data-theme="light">
```

- `lang` is the language of your copy. The words that a component writes by itself are English: pass your own as `labels`, or as the prop that its page names.
- `data-theme` is `light` or `dark`. Without it the theme is dark. [Dark and light mode](/docs/theming/dark-and-light) shows how to follow the setting of the reader.

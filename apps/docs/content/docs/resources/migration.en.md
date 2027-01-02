The packages are at version 0.x. A minor version, such as 0.3 to 0.4, can change something you use. A patch version does not.

## Move to a new version

1. Read the [changelog](/changelog) from your version on.
2. Update both packages together. They always have the same version:

```sh
npm install @88os/core@latest
npm install -D @88os/cli@latest
```

3. Run `npx @88os/cli check`. A new version can find more than the old one did.
4. Look at your pages in the theme that you use.

A screen that you copied does not change. If it uses something that has changed, the type check of your project says so.

## From 0.3

The version after 0.3.2 has a new look, a light theme and a Library that is sorted by kind. No component, prop or variable was renamed or removed: your code still works, and your pages look different.

- **Fonts.** Headings are Inter now. Take Plus Jakarta Sans out of your layout: `--font-jakarta` is no longer read. To keep another font for headings, set `--os-font-display`.
- **Grey blocks.** `--os-surface` is now the fill of a card, almost the same as the page. A grey block of your own takes `--os-tile`.
- **Corners.** Buttons, badges and tags are pills, from `--os-radius-full`. A dialog takes `--os-radius-lg`: a theme that sets `--os-radius` sets that one too.
- **Shadows.** Cards and popups have a light shadow in place of a border. A flat theme sets `--os-shadow-card` and `--os-shadow-overlay` to `0 0 0 1px var(--os-border)`.
- **Accent.** The primary button and what is chosen take `--os-accent`, which follows `--os-text` on `:root`. A part of the page that changes `--os-text` sets `--os-accent` too. [Custom themes](/docs/theming/custom-themes#choose-an-accent) shows how to choose a colour.
- **Particles.** The five values of `mode` work as before, in the colour of the accent. `shape` is new.
- **Check.** `88os check` accepts pills and larger corners, and warns about Plus Jakarta Sans.
- **Theme.** `data-theme="light"` now turns the page light. If your project already uses that attribute for something else and sets no `--os-*` colours, rename yours.
- **Errors.** Errors and destructive actions use `--os-danger`. It follows `--os-priority-p0` on `:root`. A part of the page that changes `--os-priority-p0` now sets `--os-danger` too.
- **List as data.** In `88os list --json`, `kind` is now `primitive`, `component`, `motion`, `illustration` or `screen`, and no longer `component` or `template`. A script that looked for templates now looks for `"delivery": "copy"`.
- **Screens.** A screen copied with the new command line needs the new `@88os/core`. A screen that you copied before works with it, and takes the new colours and corners.

## Addresses of this site

The pages of components and templates are now under [Library](/library), and the docs have groups. The old addresses still work and lead to the new ones.

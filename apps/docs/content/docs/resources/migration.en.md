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

The version after 0.3.2 adds a light theme and sorts the Library by kind.

- **Theme.** `data-theme="light"` now turns the page light. If your project already uses that attribute for something else and sets no `--os-*` colours, rename yours.
- **Errors.** Errors and destructive actions use `--os-danger`. It follows `--os-priority-p0` on `:root`. A part of the page that changes `--os-priority-p0` now sets `--os-danger` too.
- **List as data.** In `88os list --json`, `kind` is now `primitive`, `component`, `motion`, `illustration` or `screen`, and no longer `component` or `template`. A script that looked for templates now looks for `"delivery": "copy"`.
- **Screens.** A screen copied with the new command line needs the new `@88os/core`.

## Addresses of this site

The pages of components and templates are now under [Library](/library), and the docs have groups. The old addresses still work and lead to the new ones.

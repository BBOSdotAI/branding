# Contributing

## Setup

You need:

- Node 22.18 or newer
- pnpm, at the version that `packageManager` in `package.json` names
- Chrome, for the checks that look at pages

```sh
pnpm install
pnpm docs:dev
```

## Before you open a pull request

```sh
pnpm test
pnpm run check
```

When you change what a component or a template looks like, or how it behaves in a browser, also run:

```sh
pnpm --filter @88os/core check:consumer
pnpm --filter @88os/cli check:consumer
pnpm --filter @88os/docs check:browser
```

## Add a component or a template

[packages/README.md](packages/README.md) lists the files a component needs, how a theme works and how a template is added.

## Rules of the code

- Code, comments and file names are in English. File names are kebab-case and say what the file does.
- Keep a code file under 200 lines.
- Every colour, size, radius and font comes from an `--os-*` variable. Colour is only for status, agent state and priority.
- A screen works with the keyboard alone and at 320px wide.
- New behaviour comes with a test.

## Translations

The website is in English, Vietnamese and Chinese.

- A component has its docs in `<name>.doc.ts`. `<name>.doc.vi.ts` and `<name>.doc.zh.ts` are optional: without them the site shows the English docs. When you change a doc that has them, change them too.
- When you change a section of `apps/docs/content/design.en.md`, change it in `design.vi.md` and `design.zh.md` too. A test fails until you do.
- The same is true for a page in `apps/docs/content/docs/`. A new page also gets a line in `apps/docs/lib/docs-pages.ts` and a title in `apps/docs/messages/`.

If you cannot write Vietnamese or Chinese, open the pull request anyway and ask for the translation.

## Commits and versions

- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org).
- A change that a user of a package can see needs a changeset: run `pnpm changeset`. `@88os/core` and `@88os/cli` always have the same version.

## Releases

Maintainers only:

1. `pnpm changeset version`, then commit.
2. Publish `@88os/core` first, then `@88os/cli`.

## License

What you contribute is under the [Apache License 2.0](LICENSE), as section 5 of the license says.

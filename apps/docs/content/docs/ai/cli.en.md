`@88os/cli` answers questions about the system, copies screens and checks code. People and agents use the same commands. It needs Node 22.18 or newer.

```sh
npm install -D @88os/cli
```

In a project where it is installed, `npx @88os/cli` runs that version, and `88os` alone works in the scripts of `package.json`. Without a project, `npx @88os/cli` loads the newest one.

## Find something

```sh
npx @88os/cli list
```

It prints the components by topic, the screens and the sections of the design text. With `--json` it gives the same as data, with the kind and the status of each item, and `delivery`: `package` for what you import, `copy` for what `add` copies.

## Read about it

```sh
npx @88os/cli docs ApprovalCard
npx @88os/cli docs dos-and-donts
```

One component, screen or section, as Markdown. Upper case and hyphens make no difference.

## Copy a screen

```sh
npx @88os/cli add run-history
npx @88os/cli add login src/screens
npx @88os/cli add login --print
```

It writes a `.tsx` and a `.css` file, by default into `src/components`, or into `components` when there is no `src` folder. It never overwrites a file. `--print` shows both and writes nothing.

## Prepare a project

```sh
npx @88os/cli init
```

It adds the rules to `AGENTS.md`, or to `CLAUDE.md` when only that exists: see [Agent instructions](/docs/ai/agent-instructions).

## Check the code

```sh
npx @88os/cli check
npx @88os/cli check src/billing
```

It reads the files under the paths, or the current folder, one line at a time. It finds colours, token names, fonts, type sizes, spacing, corners, shadows, gradients and motion that are not part of the brand, and a missing import of the styles.

- An error means exit code 1. Warnings alone mean 0.
- A comment with `os-allow: <reason>` on the same line accepts a finding.
- It does not see layout, contrast, keyboard use or wording. No errors does not mean that the screen is right.

## Serve an agent

```sh
npx @88os/cli mcp
```

It starts the [MCP server](/docs/ai/mcp). You do not run this by hand: the tool of the agent does.

Every command explains itself with `--help`.

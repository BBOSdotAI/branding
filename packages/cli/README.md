# @88os/cli

The 88OS design system on the command line, for people and AI agents: the docs of [`@88os/core`](https://www.npmjs.com/package/@88os/core), the brand rules, whole screens to start from and a brand check.

It needs Node 22.18 or newer.

## Start

```sh
npx @88os/cli init
```

This adds the 88OS rules to `AGENTS.md`, or to `CLAUDE.md` when only that exists, and says how to install the components.

In a project, install the CLI as a dev dependency (`npm install -D @88os/cli`), so that `npx @88os/cli` runs the version of that project.

## Commands

| Command | What it does |
|---|---|
| `npx @88os/cli list [--json]` | The components, templates and design text sections |
| `npx @88os/cli docs <name>` | One component, template or section, as Markdown |
| `npx @88os/cli add <name> [dir]` | Copy a template, a whole screen, into a project |
| `npx @88os/cli init` | Add the 88OS rules for an agent |
| `npx @88os/cli check [path...]` | Find brand mistakes in a project |
| `npx @88os/cli mcp` | Serve the same answers over the Model Context Protocol |

`npx @88os/cli <command> --help` says what one command writes and when it fails.

## MCP server

`npx @88os/cli mcp` runs on stdio. Its tools are `list`, `get_docs`, `get_template` and `check_source`. All of them only read what ships with this package: none reads or writes a file of your machine.

```json
{
  "mcpServers": {
    "88os": { "command": "npx", "args": ["-y", "@88os/cli", "mcp"] }
  }
}
```

## License

Apache-2.0. A template that you add is yours to change. The license does not cover the 88OS name and logo: they may not be used to name or brand another product. Icons from Lucide: see `THIRD-PARTY-NOTICES.md`.

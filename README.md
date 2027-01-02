<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/docs/public/logo-mark.svg">
    <img src="apps/docs/public/logo-mark-inverse.svg" alt="" width="96">
  </picture>
</p>

<h1 align="center">88OS Design System</h1>

<p align="center"><strong>Intelligence in Motion</strong></p>

<p align="center">
  <a href="https://www.npmjs.com/package/@88os/core"><img src="https://img.shields.io/npm/v/%4088os%2Fcore?label=%4088os%2Fcore&color=black" alt="Version of @88os/core on npm"></a>
  <a href="https://www.npmjs.com/package/@88os/cli"><img src="https://img.shields.io/npm/v/%4088os%2Fcli?label=%4088os%2Fcli&color=black" alt="Version of @88os/cli on npm"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-black" alt="License: Apache-2.0"></a>
</p>

<p align="center">
  <a href="https://branding.88os.ai">Website</a> ·
  <a href="https://branding.88os.ai/library">Library</a> ·
  <a href="https://branding.88os.ai/library/screen">Screens</a> ·
  <a href="https://branding.88os.ai/DESIGN.md">DESIGN.md</a> ·
  <a href="https://branding.88os.ai/llms.txt">llms.txt</a>
</p>

88OS is an operating system for work run by people and AI agents. This repository holds its design system: React components, design tokens, whole screens to start from, and the rules that keep them consistent. It is written for people and for AI agents.

- **Black, white and grey, with one accent.** You choose it with one variable. Status, agent state and priority have colours of their own.
- **Built for agent products.** Agent state, approval, run progress and artifacts are components of their own.
- **One source.** The website, `DESIGN.md`, `llms.txt`, the command line and the MCP server are generated from the same files.
- **Accessible.** Each component is tested for what a keyboard and a screen reader get.
- **React 19**, styled with [StyleX](https://stylexjs.com) and built on [Base UI](https://base-ui.com).

## Packages

| Package | What it is |
|---|---|
| [`@88os/core`](packages/core) | The React components, their styles and the `--os-*` variables |
| [`@88os/cli`](packages/cli) | The docs, rules and templates on the command line, a brand check and an MCP server |

## Quick start

```sh
npm install @88os/core
```

Import the styles once, in the root layout:

```ts
import '@88os/core/base.css' // optional: the background, text and focus of the page
import '@88os/core/styles.css'
```

Then use a component:

```tsx
import { Button } from '@88os/core'

export default function Page() {
  return <Button variant="primary">Create task</Button>
}
```

The type is Inter and IBM Plex Mono. Your project loads them, under those names or in the variables `--font-inter` and `--font-plex-mono`. To change the look, set `--os-*` variables on `:root`: `--os-accent` is the colour of the buttons and of what is chosen. [Theming](https://branding.88os.ai/docs/theming/custom-themes) has the rest.

## For AI agents

The command line needs Node 22.18 or newer. This adds the 88OS rules to the `AGENTS.md` or `CLAUDE.md` of a project:

```sh
npx @88os/cli init
```

| Command | What it does |
|---|---|
| `npx @88os/cli list` | The components, templates and design text sections |
| `npx @88os/cli docs <name>` | One component, template or section, as Markdown |
| `npx @88os/cli add <name> [dir]` | Copy a template, a whole screen, into a project |
| `npx @88os/cli check [path...]` | Find brand mistakes in a project |
| `npx @88os/cli mcp` | Serve the same answers over the Model Context Protocol |

To add the MCP server to a client:

```json
{
  "mcpServers": {
    "88os": { "command": "npx", "args": ["-y", "@88os/cli", "mcp"] }
  }
}
```

## Components

| Topic | Components |
|---|---|
| Actions | `Button`, `ButtonLink` |
| Forms | `Checkbox`, `Field`, `Fieldset`, `Input`, `Radio`, `Select`, `Switch`, `Textarea` |
| Navigation | `AppDock`, `PageHeader`, `Tabs`, `TopBar` |
| Overlays | `CommandPalette`, `Dialog`, `Menu`, `Popover`, `Tooltip` |
| Data | `Card`, `DenseList`, `KanbanBoard`, `KpiTile`, `LineChart`, `Table`, `TaskCard`, `TaskProgress` |
| Feedback | `Avatar`, `EmptyState`, `PriorityTag`, `Skeleton`, `StatusBadge`, `Tag`, `Toaster` |
| AI | `AgentCard`, `AgentNode`, `AgentStatus`, `ApprovalCard`, `ArtifactRow`, `ChatComposer`, `CloudComputerCard`, `ResponseRenderer`, `ReviewTrail`, `RunTimeline`, `ToolCall`, `UsageMeter`, `Workflow` |
| Brand | `Logo`, `ParticleCanvas`, `Pattern`, `Reveal`, `SectionTitle` |

## Templates

Whole screens that you copy into your project and change.

| Template | Screen |
|---|---|
| `login` | Sign in with email and password, or with Google |
| `settings-form` | Workspace settings: checked fields, a save bar and a delete dialog |
| `task-dashboard` | System overview: numbers, a chart and the tasks that need attention |
| `kanban-board` | Sprint board with a "Create task" dialog |
| `ai-chat` | Chat with an agent: a file, a task, a progress bar and a message box |
| `agent-approval` | Approve or reject what an agent wants to do, with the queue beside it |
| `run-history` | The runs of your agents, filtered by status, with loading, error and empty states |
| `telegram-mini-app` | Telegram Mini App: the tasks of one person |
| `landing-hero` | Landing page: a hero with particles, the path of a request and three cards |
| `social-cover` | Cover for a social post, 1080 × 1350 |
| `pitch-slide` | One slide, 1920 × 1080 |

```sh
npx @88os/cli add run-history
```

## Repository

```
apps/docs        the website, in English, Vietnamese and Chinese (Next.js)
packages/core    @88os/core
packages/cli     @88os/cli
packages/tokens  the source of the --os-* variables
docs             the roadmap, in Vietnamese
```

## Development

You need Node 22.18 or newer, the version of pnpm that `package.json` names, and Chrome for the browser checks.

```sh
pnpm install
pnpm docs:dev
```

The site is then at `http://localhost:3000`.

| Command | What it does |
|---|---|
| `pnpm test` | Types, component contract, unit, token, CLI and docs tests |
| `pnpm run check` | The brand check on the site and the templates |
| `pnpm docs:build` | Build the site |
| `pnpm --filter @88os/core check:consumer` | Install the packed `core` in a new app and look at it in Chrome |
| `pnpm --filter @88os/cli check:consumer` | Do the same with every template |
| `pnpm --filter @88os/docs check:browser` | Check the built site in Chrome |

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) to work on the code. Report a security problem in private, as [SECURITY.md](SECURITY.md) says.

## License and brand

The code is under the [Apache License 2.0](LICENSE). A template that you add to your project is yours to change.

The license does not cover the 88OS name and logo: they may not be used to name or brand another product. See [NOTICE](NOTICE).

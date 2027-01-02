88OS is an operating system for work run by people and AI agents. This site is its design system: the parts that every 88OS product is built from, and the rules that keep them consistent.

It is written for two readers. A person reads these pages. An agent reads the same text on the command line, over MCP or in one file.

## What is here

| Part | What it is |
|---|---|
| [Library](/library) | Every item, live, with its code, props and rules |
| `@88os/core` | The React components, their styles and the `--os-*` variables, on npm |
| `@88os/cli` | The docs, whole screens to copy, a brand check and an MCP server, on npm |
| [DESIGN.md](/DESIGN.md) | All the rules and components in one file, for an AI |

The Library answers "what does this item do, and how do I use it?". These docs answer "how does the system work?".

## What is not final

The visual foundation is temporary: colours, typefaces, spacing, corners and motion can still change. The names of the variables and the way components take them are meant to stay. Build with the components and the variables, and a new foundation needs no change in your code.

Both packages are at version 0.x, so a minor version can change something you use. The [changelog](/changelog) says what.

## Where to start

- To build a page: [Installation](/docs/getting-started/installation), then [Quick start](/docs/getting-started/quick-start).
- To prepare a project for a team and its agents: [Project setup](/docs/getting-started/project-setup).
- To change the look: [Custom themes](/docs/theming/custom-themes).
- To give the rules to an AI: [Agent instructions](/docs/ai/agent-instructions).

An agent does not follow the brand when nobody tells it to. Three ways to tell it, from the most to the least complete.

## In the project

```sh
npx @88os/cli init
```

It adds a section to `AGENTS.md`, the file that most coding agents read by themselves. When a project has only a `CLAUDE.md`, the section goes there. The rules say which commands to run before the work, what to do when something is missing, and what to check before it is reported as done.

An agent that also has the [MCP server](/docs/ai/mcp) uses its tools for the same answers.

## In a tool without a command line

Paste this into the instructions of the project or of the chat:

<!-- include: agent-rules -->

A tool that cannot open an address needs the file itself: copy [DESIGN.md](/DESIGN.md) into the chat, with the button at the end of this page.

## In one request

Sample prompts. Change the content to fit your project.

```text Dashboard
Read https://branding.88os.ai/DESIGN.md, then build a dashboard page for this project: 4 KPIs, a line chart and a table of tasks. Use only the components of @88os/core and the --os-* variables. Check it with the keyboard and at 320px before you report it as done.
```

```text Restyle a page
Read https://branding.88os.ai/DESIGN.md, then change this page to the 88OS brand. Keep its content and behaviour. Report what you could not do with the components of @88os/core.
```

```text Telegram message
Read the section Voice & Content Strategy of https://branding.88os.ai/DESIGN.md, then write a function that makes the bot message for a task that changes its status: emoji, label, task ID and one main action. Escape HTML in every dynamic value.
```

## Check the result

Ask for the output of `npx @88os/cli check`, then look at the page yourself. The check does not see whether the screen is clear, whether its data is real, or whether it works with a keyboard.

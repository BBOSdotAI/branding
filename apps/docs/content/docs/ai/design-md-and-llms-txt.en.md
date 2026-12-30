Two files on this site are made for an AI. Both are plain text, and in English only.

## `DESIGN.md`

[DESIGN.md](/DESIGN.md) is the whole system in one file: the rules, the variables with their values, the screens, and every component with its props, examples and accessibility notes. Use it when the tool cannot run commands.

It is long. An agent with the [command line](/docs/ai/cli) or the [MCP server](/docs/ai/mcp) reads one section at a time and needs less.

## `llms.txt`

[llms.txt](/llms.txt) is an index: every page of these docs and every item of the Library, each with its address and one line about it. It follows the format of [llmstxt.org](https://llmstxt.org). Use it when the AI can open addresses and should find its own way.

## Always up to date

Both files are written when the site is built, from the same sources as the pages. Do not keep a copy in your project: it gets old. Link to the address, or use `npx @88os/cli docs`, which has the text of your version.

## How `DESIGN.md` starts

Its first section tells an agent how to work:

<!-- include: design overview -->

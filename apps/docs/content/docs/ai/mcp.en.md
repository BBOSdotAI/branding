The command line has a server for the [Model Context Protocol](https://modelcontextprotocol.io). With it, an agent looks up a component while it works, instead of guessing.

## Add it

Most tools take this in their MCP settings:

```json
{
  "mcpServers": {
    "88os": { "command": "npx", "args": ["-y", "@88os/cli", "mcp"] }
  }
}
```

Where the settings are depends on the tool. Claude Code reads `.mcp.json` in the root of a project, or takes it as a command:

```sh
claude mcp add 88os --scope project -- npx -y @88os/cli mcp
```

It runs on stdio, and needs Node 22.18 or newer. In a project that has `@88os/cli` installed, `npx` starts that version.

## Tools

| Tool | Takes | Gives |
|---|---|---|
| `list` | nothing | The components, screens and sections of the design text |
| `get_docs` | `name` | One of them, as Markdown |
| `get_template` | `name` | The two files of a screen |
| `check_source` | `filename`, `content` | The brand mistakes in the content of one file |

The server also tells the agent in which order to use them: list, read the overview and the rules, read each component, and check every file before it reports the work as done.

## What it can reach

All four tools only read what ships with the package. None reads or writes a file of your machine: `check_source` gets the text from the agent. The server sends nothing anywhere. Only `npx` uses the network, to load the package.

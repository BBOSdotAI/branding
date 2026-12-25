## UI and brand (88OS)

- Before any UI, page, slide, image or Telegram message work, run `npx @88os/cli list`, then read `npx @88os/cli docs overview` and `npx @88os/cli docs dos-and-donts`.
- For a whole screen, look at the templates in `list` first and start from one with `npx @88os/cli add <template>`.
- Before using a component, read `npx @88os/cli docs <Name>`. Use the components of `@88os/core` and the `--os-*` variables. If something is missing, ask before you invent it. Do not copy a component out of the package to change it.
- If your tools include the `88os` MCP server (`npx -y @88os/cli mcp`), its `list`, `get_docs`, `get_template` and `check_source` tools give the same answers as these commands.
- Before you report UI work as done, run `npx @88os/cli check` and fix every error and every warning, or ask; then check the page with the keyboard alone and at 320px wide.
- Do not add an `os-allow` comment without asking first.

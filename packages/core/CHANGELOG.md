# @88os/core

## 0.2.1

### Patch Changes

- `88os check .` now reports a missing import of the styles, as `88os check` does. A project that runs it and never imports `@88os/core/styles.css` now fails.
- The money rule writes its example as `en-GB` does: `< US$0.01`.

## 0.2.0

### Minor Changes

- Two new agent states for runs, `queued` and `cancelled`, in `AgentStatus`, `AgentCard` and `AgentNode`.
- New template `run-history`: a list of agent runs with a status filter and its loading, error and empty states.
- New rules: the page shell, a filtered list, what a failed run shows, and how to write dates, times and money.
- `88os <command> --help` explains that command, and `88os init` says to install the CLI in the project.

## 0.1.2

### Patch Changes

- `88os check` now reports pill radii, drop shadows and glow, fonts outside the brand and named colours in border and outline shorthands.

## 0.1.1

### Patch Changes

- The docs that the CLI prints no longer say that `@88os/core` is not on npm.

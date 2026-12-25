# @88os/core

## 0.3.2

### Patch Changes

- The `run-history` template tells a screen reader how many runs the chosen status shows. The `empty` content of a `Table` has room above and below when it wraps.

## 0.3.1

### Patch Changes

- The `empty` content of a `Table` wider than the screen stays in view and wraps, so its button is no longer cut off on a phone.
- The `PageHeader` docs said the opposite in "Don't": do not put two on a page.
- The font rule says what the components do: Mono for ids, codes, small labels and small meta; dates, times and amounts in a table or a sentence are Inter.

## 0.3.0

### Minor Changes

- New component `PageHeader`: the title of a page, a small note or the actions, and a row of filters.
- `Table pinFirst` keeps the first column in view while the others scroll sideways.
- The templates use `PageHeader`, so a template from this version needs `@88os/core` 0.3.0 or later.
- `88os add <name> --print` shows a template without writing it.
- `88os check` warns about spacing off the 4px grid and type sizes that no token has.
- New rules: a date without a time, relative time, "Never", and an empty list that cannot create its first item. `run-history` names the time zone and says "Not started".
- The docs of `TopBar` and `EmptyState` say what `brand` takes and when the title is an `h2`.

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

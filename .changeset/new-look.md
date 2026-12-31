---
'@88os/core': minor
'@88os/cli': minor
---

- A new look. The colours, corners, sizes, shadows and times of the tokens have other values, in both themes. No name was removed or changed.
- New variables: `--os-accent` and `--os-on-accent` for the one colour of a project, `--os-tile`, `--os-selected`, `--os-radius-lg`, `--os-radius-full`, `--os-size-display`, `--os-shadow-card`, `--os-ease-out` and `--os-ease-bounce`.
- `--os-accent` follows `--os-text` on `:root`, so a theme that sets only `--os-text` and `--os-bg` keeps its colours. A part of the page that changes `--os-text` sets `--os-accent` too.
- In the light theme `--os-surface` is now white, like the page. A grey block of your own that used it takes `--os-tile`.
- `--os-font-display` is now the text font. A project that wants its own font for headings sets `--os-font-display`; `--font-jakarta` is no longer read.
- `--os-shadow-overlay` is no longer `none`.
- Dialog and CommandPalette take their corners from `--os-radius-lg`. A theme that sets `--os-radius` sets that one too.
- `88os check` accepts a pill, `999px` or more, and the new corners up to 20px. It warns about "Plus Jakarta Sans".

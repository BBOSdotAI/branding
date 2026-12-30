---
'@88os/core': minor
'@88os/cli': minor
---

- A light theme, for now a temporary one: `data-theme="light"` on `<html>`, or on a part of the page. The default stays dark. A project that already sets `data-theme="light"` for its own use, and no `--os-*` colours, turns light with this version.
- New variables: `--os-danger` for errors and destructive actions, `--os-shadow-overlay`, `--os-z-overlay`, `--os-z-toast`, `--os-duration-spin`, `--os-duration-loop`, `--os-duration-reveal` and `--os-ease-reveal`. Their defaults look the same as before.
- `--os-danger` follows `--os-priority-p0` on `:root`. A part of the page that changes `--os-priority-p0` sets `--os-danger` too.
- `88os check` reads its limits for corners, fonts, spacing, gradients and shadows from the tokens.
- The templates use `--os-danger`, so a template from this version needs `@88os/core` of the same version or later.

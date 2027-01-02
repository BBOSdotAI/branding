---
'@88os/core': minor
'@88os/cli': minor
---

- Three styles for the same components, chosen with `data-style` on `<html>` or on a part of the page: `signal`, which is the default, `orbit` and `precision`. Orbit is closest to the look so far: set `data-style="orbit"` to keep it.
- New variables: `--os-radius-control`, `--os-radius-field`, `--os-radius-row`, `--os-control-step`, `--os-duration-slide`, `--os-duration-hover`, `--os-lead`, `--os-press`, `--os-ease-press`, `--os-orbit` and `--os-precision`. No name was removed or changed. Like the others, their values are temporary.
- Everything moves about a third faster, and the highlight of a menu keeps up with the pointer. `--os-duration-fast`, `-base`, `-slow` and `-morph` have shorter values.
- A button gives way more clearly, also under a quick tap, and its label no longer jumps by a pixel. `--os-press: 0` turns it off.

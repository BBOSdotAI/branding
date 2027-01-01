---
'@88os/cli': minor
---

- `88os list --json` says what each item is. `kind` is now `primitive`, `component`, `motion`, `illustration` or `screen`, where it was `component` or `template`; the design text stays `section`. New fields: `status`, and `delivery`, which is `package` for what you import and `copy` for what `88os add` copies. A script that filters on `kind` now filters on `delivery`. The commands and the names are the same.
- `group` now has eight topics in place of thirteen: `actions`, `forms`, `navigation`, `overlays`, `data`, `feedback`, `ai` and `brand`. `88os list` prints the components under these names.

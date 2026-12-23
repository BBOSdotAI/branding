# 88OS site

`npm run dev` and `npm run build` first copy the brand kit from the repository root (`scripts/sync-kit.mjs`). `next build` alone skips that. Change the kit in `../kit` and `../registry`, never in the copies.

The site shows the kit in English, Vietnamese and Chinese. After you change a text in `../kit`, update `content/design.{vi,zh}.md`, `messages/kit.{vi,zh}.json` and `messages/examples.{vi,zh}.json` too. `npm test` in the repository root says what is missing, and the deploy fails without it.

## UI and brand (88OS)

- Before any UI, page, slide, image or Telegram message work, read `88os/DESIGN.md` and follow it.
- Use only the tokens, classes and components in `88os/`, and in React those in `components/88os/`. If something is missing, ask before inventing it. Do not edit files in either folder.
- Before you report UI work as done, run `npm run check` in the repository root and fix every error. Not `node 88os/check-brand.mjs`: here it also reads the copies.
- Do not add an `os-allow` comment without asking first.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

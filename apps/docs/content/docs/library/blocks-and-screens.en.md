A component is imported and stays in the package. A screen is copied into your project and is yours: you change its words, its data and its layout.

## Copy a screen

Choose one from [Screens](/library/screen), where each is live and can be tried in both themes and at the width of a phone. Then:

```sh
npx @88os/cli add agent-approval
```

It writes two files, `agent-approval.tsx` and `agent-approval.css`. To look at them first, add `--print`. To choose the folder, name it after the screen:

```sh
npx @88os/cli add agent-approval src/screens
```

A file that is already there is never overwritten.

## Make it yours

1. Replace the example data. A screen with sample numbers says "Example data" on the page: take that note out together with them.
2. Replace the function that stands for your server, if there is one.
3. Change the words. They are together in `english` at the top of the file. For another language, pass the same keys as `text`.
4. Remove what you do not need. The screen uses only `@88os/core` and its own CSS file.

## Put it in a layout

A screen brings its own top bar, so that it can stand alone. When your application already has one, take the `TopBar` out of the copy. Keep one `h1` and one `main` on the page.

## Updates

A copy does not change when the package does. The components in it do, because they are imported. To see what a newer version of the screen looks like, print it and compare:

```sh
npx @88os/cli add agent-approval --print
```

## Blocks

The Library also has a place for blocks, which are parts of a page, and for templates, which are whole applications. None is published yet.

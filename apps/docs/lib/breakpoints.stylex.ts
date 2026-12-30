import * as stylex from '@stylexjs/stylex'

/** Not CSS variables: a media query cannot read one. Import it by its relative path: StyleX does not know the alias "@/". */
export const media = stylex.defineConsts({
  tablet: '@media (min-width: 640px)',
  desktop: '@media (min-width: 1024px)',
  wide: '@media (min-width: 1280px)',
})

// Turbopack and this plugin read the same babel.config.json, so class names and CSS agree. JSON, because Next cannot load an ES module as Babel config.
// Its class prefix is "site-", not "os-" as in @88os/core: the same class for the same declaration, outside a layer, would restyle components.
import babel from './babel.config.json' with { type: 'json' }

export default {
  plugins: {
    '@stylexjs/postcss-plugin': {
      include: ['app/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}', 'lib/*.stylex.ts'],
      babelConfig: { babelrc: false, parserOpts: { plugins: ['typescript', 'jsx'] }, plugins: babel.plugins },
      // Unlayered, so a style of the site wins over the layered styles of the package.
      useCSSLayers: false,
    },
  },
}

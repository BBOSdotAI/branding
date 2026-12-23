import { transformAsync } from '@babel/core'
import stylexPlugin from '@stylexjs/babel-plugin'

/** One module from src/, for the build and for the tests. The rules are in result.metadata.stylex. */
export const compile = (code, filename, { rewriteImportExtensions = false } = {}) => transformAsync(code, {
  filename,
  babelrc: false,
  configFile: false,
  sourceMaps: false,
  presets: [
    ['@babel/preset-react', { runtime: 'automatic' }],
    ['@babel/preset-typescript', { rewriteImportExtensions }],
  ],
  plugins: [[stylexPlugin, { classNamePrefix: 'os-', propertyValidationMode: 'throw', unstable_moduleResolution: { type: 'commonJS' } }]],
})

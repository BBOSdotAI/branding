import { defineConfig } from 'vitest/config'
import { compile } from './scripts/compile.mjs'

export default defineConfig({
  plugins: [{
    name: 'compile-stylex',
    enforce: 'pre',
    transform: (code, id) => (/[\\/]src[\\/].*\.tsx?$/.test(id) ? compile(code, id).then((result) => result.code) : null),
  }],
  test: { environment: 'jsdom', globals: true, include: ['src/**/*.test.tsx'] },
})

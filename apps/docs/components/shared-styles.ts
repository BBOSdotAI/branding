import * as stylex from '@stylexjs/stylex'
import { media } from '../lib/breakpoints.stylex.ts'

export const shared = stylex.create({
  container: {
    width: '100%',
    maxWidth: '1280px',
    marginInline: 'auto',
    paddingInline: { default: 'var(--os-space-4)', [media.tablet]: 'var(--os-space-8)' },
  },
  muted: { color: 'var(--os-muted)' },
  // Read by screen readers only.
  hidden: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' },
  eyebrow: {
    color: 'var(--os-muted)',
    fontFamily: 'var(--os-font-mono)',
    fontSize: 'var(--os-size-small)',
    fontWeight: 400,
    textTransform: 'uppercase',
  },
})

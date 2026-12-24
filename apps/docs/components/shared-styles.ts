import * as stylex from '@stylexjs/stylex'

export const shared = stylex.create({
  container: {
    width: '100%',
    maxWidth: '1280px',
    marginInline: 'auto',
    paddingInline: { default: 'var(--os-space-4)', '@media (min-width: 640px)': 'var(--os-space-8)' },
  },
  muted: { color: 'var(--os-muted)' },
  eyebrow: {
    color: 'var(--os-muted)',
    fontFamily: 'var(--os-font-mono)',
    fontSize: 'var(--os-size-small)',
    fontWeight: 400,
    textTransform: 'uppercase',
  },
})

'use client'

import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { type StyleChoice as Style, STYLES } from '@/lib/theme'
import { chooseStyle, useStyle } from '@/lib/use-theme'

const styles = stylex.create({
  list: { display: 'grid', gap: '2px' },
  button: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    margin: 0,
    padding: '6px',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: { default: 'transparent', '@media (forced-colors: active)': { default: 'Canvas', '[aria-pressed="true"]': 'Highlight' } },
    borderRadius: 'var(--os-radius-field)',
    backgroundColor: { default: 'transparent', ':hover': 'var(--os-field)', '[aria-pressed="true"]': 'var(--os-field-hover)' },
    color: 'var(--os-text)',
    fontFamily: 'inherit',
    fontSize: 'var(--os-size-ui)',
    fontWeight: 500,
    lineHeight: 1.4,
    textAlign: 'start',
    cursor: 'pointer',
    outlineOffset: '-2px',
    transitionProperty: 'background-color',
    transitionDuration: { default: 'var(--os-duration-fast)', '@media (prefers-reduced-motion: reduce)': '0s' },
  },
  text: { display: 'block', color: 'var(--os-muted)', fontSize: 'var(--os-size-small)', fontWeight: 400 },
  // A button and a running state, as the style draws them.
  picture: { position: 'relative', flex: 'none', width: '52px', height: '38px', borderRadius: 'var(--os-radius-sm)', backgroundColor: 'var(--os-bg)', boxShadow: 'inset 0 0 0 1px var(--os-border)' },
  bar: { position: 'absolute', left: '9px', top: '8px', width: '26px', height: '10px', borderRadius: 'calc(min(var(--os-radius-control), 10px) / 2)', backgroundColor: 'var(--os-accent)' },
  mark: { position: 'absolute', left: '9px', bottom: '8px', height: '6px', backgroundColor: 'var(--os-muted)' },
})

const marks = stylex.create({
  signal: { width: '18px', borderRadius: '3px' },
  orbit: { bottom: '6px', width: '10px', height: '10px', boxSizing: 'border-box', borderWidth: '2px', borderStyle: 'solid', borderColor: 'var(--os-muted)', borderRightColor: 'transparent', borderRadius: '50%', backgroundColor: 'transparent' },
  precision: { width: '6px', boxShadow: '8px 0 0 var(--os-muted), 16px 0 0 var(--os-muted)' },
})

const Picture = ({ name }: { name: Style }) => (
  <span aria-hidden data-style={name} {...stylex.props(styles.picture)}>
    <span {...stylex.props(styles.bar)} />
    <span {...stylex.props(styles.mark, marks[name])} />
  </span>
)

/** One set of components in three looks. */
export function StyleChoice() {
  const t = useTranslations('theme')
  const style = useStyle()
  return (
    <div role="group" aria-label={t('style')} {...stylex.props(styles.list)}>
      {STYLES.map((name) => (
        <button key={name} type="button" aria-pressed={name === style} onClick={() => chooseStyle(name)} {...stylex.props(styles.button)}>
          <Picture name={name} />
          <span>
            {t(`styles.${name}.name`)}{' '}
            <span {...stylex.props(styles.text)}>{t(`styles.${name}.text`)}</span>
          </span>
        </button>
      ))}
    </div>
  )
}

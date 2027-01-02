'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { ChoiceButtons } from '@/components/library/choice-buttons'
import { shared } from '@/components/shared-styles'
import { STATUS_COLOURS, themeCode } from '@/lib/theme'
import { useCopy } from '@/lib/use-copy'
import { chooseStatusColours, useAccent, useOwnColour, useStatusColours, useStyle } from '@/lib/use-theme'

const styles = stylex.create({
  row: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--os-space-2)' },
  title: { margin: 0, fontSize: 'var(--os-size-small)', fontWeight: 500 },
  copy: { width: '100%' },
})

/** The colours of the states, and the CSS that gives a project the whole look. */
export function LookActions() {
  const t = useTranslations('theme')
  const status = useStatusColours()
  const look = { accent: useAccent(), hex: useOwnColour(), status, style: useStyle() }
  const { result, copy } = useCopy()
  return (
    <>
      <div {...stylex.props(styles.row)}>
        <p aria-hidden {...stylex.props(styles.title)}>{t('statusColours')}</p>
        <ChoiceButtons label={t('statusColours')} value={status} onChange={chooseStatusColours} options={STATUS_COLOURS.map((value) => ({ value, label: t(`statusSets.${value}`) }))} />
      </div>
      <Button variant="primary" onClick={() => copy(themeCode(look))} {...stylex.props(styles.copy)}>{result || t('copy')}</Button>
      <span role="status" {...stylex.props(shared.hidden)}>{result}</span>
    </>
  )
}

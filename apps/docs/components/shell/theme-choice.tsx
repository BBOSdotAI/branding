'use client'

import { useTranslations } from 'next-intl'
import { ChoiceButtons } from '@/components/library/choice-buttons'
import { THEMES } from '@/lib/theme'
import { chooseTheme, useThemeChoice } from '@/lib/use-theme'

export function ThemeChoice() {
  const t = useTranslations('theme')
  return <ChoiceButtons label={t('label')} value={useThemeChoice()} onChange={chooseTheme} options={THEMES.map((value) => ({ value, label: t(value) }))} />
}

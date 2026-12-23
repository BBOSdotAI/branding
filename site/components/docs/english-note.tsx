import { useLocale, useTranslations } from 'next-intl'

/** Goes above text of DESIGN.md, which is not translated. */
export function EnglishNote() {
  const t = useTranslations('docs')
  return useLocale() === 'en' ? null : <p className="os-muted os-text-ui">{t('englishNote')}</p>
}

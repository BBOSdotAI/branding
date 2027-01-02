import { useLocale, useTranslations } from 'next-intl'
import { CopyButton } from '@/components/copy-button'
import { getPathname } from '@/i18n/navigation'
import { markdownPath } from '@/lib/markdown-path'

/** Copies a page as Markdown, for an AI. path: the address of the page, without the language. */
export function CopyPage({ path }: { path: string }) {
  return <CopyButton src={getPathname({ locale: useLocale(), href: markdownPath(path) })} label={useTranslations('docs')('copyPage')} look="quiet" />
}

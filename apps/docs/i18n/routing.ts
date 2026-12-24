import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'vi', 'zh'],
  defaultLocale: 'en',
})

export const LANGUAGE_NAMES = { en: 'English', vi: 'Tiếng Việt', zh: '中文' }

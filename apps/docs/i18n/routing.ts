import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'vi', 'zh'],
  defaultLocale: 'en',
  // The pages name their other languages themselves, with the address of the site and not of the request.
  alternateLinks: false,
})

export const LANGUAGE_NAMES = { en: 'English', vi: 'Tiếng Việt', zh: '中文' }

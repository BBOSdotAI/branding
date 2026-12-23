import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'vi', 'zh'],
  defaultLocale: 'en',
  localeCookie: { maxAge: 31536000 }, // one year; without it, the choice is lost when the browser closes
})

export const LANGUAGE_NAMES = { en: 'English', vi: 'Tiếng Việt', zh: '中文' }

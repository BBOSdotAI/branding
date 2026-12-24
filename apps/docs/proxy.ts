import createMiddleware from 'next-intl/middleware'
import type { NextRequest } from 'next/server'
import { routing } from './i18n/routing'

const handleLocale = createMiddleware(routing)

export default function proxy(request: NextRequest) {
  const response = handleLocale(request)
  response.headers.delete('set-cookie') // only the language menu saves a choice: opening a shared /en link is not one
  return response
}

export const config = { matcher: ['/((?!_next/|.*\\..*).*)'] }

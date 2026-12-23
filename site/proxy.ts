import createMiddleware from 'next-intl/middleware'
import type { NextRequest } from 'next/server'
import { routing } from './i18n/routing'

const handleLocale = createMiddleware(routing)

export default function proxy(request: NextRequest) {
  const response = handleLocale(request)
  response.headers.delete('set-cookie') // only the language menu saves a choice: opening a shared /en link is not one
  return response
}

// Not /kit and /r: projects install from these addresses, and the health check of the server asks for /kit/tokens.css.
export const config = { matcher: ['/((?!kit/|r/|_next/|.*\\..*).*)'] }

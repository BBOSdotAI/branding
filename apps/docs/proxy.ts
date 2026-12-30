import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './i18n/routing'

const handleLocale = createMiddleware(routing)

// Glass UI is the front page: one built file in public/, shown at "/". The docs stay under /<language>/.
const OLD_FRONT = new RegExp(`^/(${routing.locales.join('|')})(/v2)?/?$`)

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/' || OLD_FRONT.test(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname === '/' ? '/v2/glass.html' : '/'
    return pathname === '/' ? NextResponse.rewrite(url) : NextResponse.redirect(url)
  }
  const response = handleLocale(request)
  response.headers.delete('set-cookie') // only the language menu saves a choice: opening a shared /en link is not one
  return response
}

export const config = { matcher: ['/((?!_next/|.*\\..*).*)'] }

import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

// Not /kit and /r: projects install from these addresses, and the health check of the server asks for /kit/tokens.css.
export const config = { matcher: ['/((?!kit/|r/|_next/|.*\\..*).*)'] }

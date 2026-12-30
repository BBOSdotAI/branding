import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

/** In place of next/link and next/navigation: these know the locale in the address. Files in public/ need a plain <a>. */
export const { Link, usePathname, useRouter, getPathname } = createNavigation(routing)

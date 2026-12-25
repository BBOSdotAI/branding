import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import type { Metadata, Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { pageLocale } from '@/i18n/page-locale'
import { routing } from '@/i18n/routing'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import '@88os/core/base.css'
import '@88os/core/styles.css'
import '../globals.css'

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const display = Plus_Jakarta_Sans({ subsets: ['latin', 'vietnamese'], variable: '--font-jakarta' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })

const styles = stylex.create({
  body: { display: 'flex', flexDirection: 'column', minHeight: '100svh' },
  main: { flexGrow: 1 },
  // Above the screen until the keyboard reaches it.
  skip: {
    position: 'fixed',
    top: 'var(--os-space-2)',
    left: 'var(--os-space-2)',
    zIndex: 20,
    transform: { default: 'translateY(-200%)', ':focus': 'none' },
  },
})

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }))

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const t = await getTranslations({ locale: await pageLocale(params), namespace: 'site' })
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${SITE_NAME} · Intelligence in Motion`, template: `%s · ${SITE_NAME}` },
    description: t('description'),
    openGraph: { siteName: SITE_NAME, locale: t('openGraphLocale'), type: 'website' },
    twitter: { card: 'summary_large_image' },
    icons: {
      icon: [
        { url: '/logo-mark.svg', media: '(prefers-color-scheme: dark)' },
        { url: '/logo-mark-inverse.svg', media: '(prefers-color-scheme: light)' },
      ],
    },
  }
}

export const viewport: Viewport = { themeColor: '#080808', colorScheme: 'dark' }

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('site')
  return (
    <html lang={locale} className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body {...stylex.props(styles.body)}>
        <NextIntlClientProvider>
          <ButtonLink variant="primary" href="#main" {...stylex.props(styles.skip)}>{t('skip')}</ButtonLink>
          <SiteHeader />
          <main id="main" tabIndex={-1} {...stylex.props(styles.main)}>{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

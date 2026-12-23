import type { Metadata, Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { pageLocale } from '@/i18n/page-locale'
import { routing } from '@/i18n/routing'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import '../globals.css'

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const display = Plus_Jakarta_Sans({ subsets: ['latin', 'vietnamese'], variable: '--font-jakarta' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })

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
        { url: '/kit/logo-mark.svg', media: '(prefers-color-scheme: dark)' },
        { url: '/kit/logo-mark-inverse.svg', media: '(prefers-color-scheme: light)' },
      ],
    },
  }
}

export const viewport: Viewport = { themeColor: '#080808', colorScheme: 'dark' }

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const locale = await pageLocale(params)
  const t = await getTranslations('site')
  return (
    <html lang={locale} className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="flex min-h-svh flex-col">
        <NextIntlClientProvider>
          <a className="os-btn os-btn-primary sr-only focus:not-sr-only focus:fixed focus:px-4 focus:top-2 focus:left-2 focus:z-20" href="#main">{t('skip')}</a>
          <SiteHeader />
          <main className="flex-1" id="main" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

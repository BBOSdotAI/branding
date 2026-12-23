import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import './globals.css'

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const display = Plus_Jakarta_Sans({ subsets: ['latin', 'vietnamese'], variable: '--font-jakarta' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} · Intelligence in Motion`, template: `%s · ${SITE_NAME}` },
  description: 'Token, component, template và luật thương hiệu 88OS trong một thư mục. Người và AI cùng đọc một file là làm ra giao diện đúng.',
  openGraph: { siteName: SITE_NAME, locale: 'vi_VN', type: 'website' },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      { url: '/kit/logo-mark.svg', media: '(prefers-color-scheme: dark)' },
      { url: '/kit/logo-mark-inverse.svg', media: '(prefers-color-scheme: light)' },
    ],
  },
}

export const viewport: Viewport = { themeColor: '#080808', colorScheme: 'dark' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="flex min-h-svh flex-col">
        <a className="os-btn os-btn-primary sr-only focus:not-sr-only focus:fixed focus:px-4 focus:top-2 focus:left-2 focus:z-20" href="#main">Skip to content</a>
        <SiteHeader />
        <main className="flex-1" id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}

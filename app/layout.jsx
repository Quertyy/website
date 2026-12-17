import './globals.css'

import { Inter, JetBrains_Mono, Newsreader } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE } from '@/data/profile'

const serif = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
})

const sans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata = {
  metadataBase: new URL('https://querty.me'),
  title: {
    default: SITE.title,
    template: `%s — ${SITE.handle}`,
  },
  description: SITE.description,
  openGraph: {
    type: 'website',
    url: SITE.url,
    siteName: SITE.domain,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: SITE.logo, width: 300, height: 300, alt: 'Querty logo' }],
  },
  twitter: {
    card: 'summary',
    site: '@quertyeth',
    creator: '@quertyeth',
    title: SITE.title,
    description: SITE.description,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-paper font-sans text-ink">
        <div className="px-4 py-4 sm:px-7 sm:py-6">
          <Header />
          <main id="content" className="mx-auto max-w-page pb-4 pt-[30px] sm:pt-[42px]">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}

import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { FooterSticky, FooterUpper } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SmoothScroll } from '@/components/SmoothScroll'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cassian Norrell | Director Cinematographer',
  description:
    'Filmmaker and director creating cinematic stories for brands and artists.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} bg-black text-white`}
    >
      <body className="min-h-screen bg-black font-sans text-white antialiased selection:bg-white selection:text-black">
        <SmoothScroll />
        <Navbar />
        <div className="relative z-10 min-h-screen bg-black">
          {children}
          <FooterUpper />
        </div>
        <FooterSticky />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

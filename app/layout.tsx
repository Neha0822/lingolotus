import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Hind_Siliguri, Tiro_Bangla } from 'next/font/google'
import { AppProvider } from '@/lib/store'
import { AppHeader } from '@/components/shell/app-header'
import { BottomNav } from '@/components/shell/bottom-nav'
import './globals.css'

const tiro = Tiro_Bangla({ subsets: ['bengali', 'latin'], weight: '400', variable: '--font-tiro' })
const hind = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
})

export const metadata: Metadata = {
  title: 'LingoLotus — Learn with Sundori Neha',
  description:
    'Learn Bengali, Hindi, English, Korean, Japanese and more through your own regional language with Neha, your AI teacher.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#C62828',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn" className={`bg-background ${tiro.variable} ${hind.variable}`}>
      <body className="antialiased">
        <AppProvider>
          <div className="mx-auto flex min-h-dvh max-w-2xl flex-col alpona-bg">
            <AppHeader />
            <main className="flex-1 px-4 pb-28 pt-4">{children}</main>
            <BottomNav />
          </div>
        </AppProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

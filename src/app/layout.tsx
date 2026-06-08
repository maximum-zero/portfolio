import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import { INTRO, PROFILE, SITE_URL } from '@/data/profile'
import Nav from '@/components/layout/Nav'
import FloatingActions from '@/components/layout/FloatingActions'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const pretendard = localFont({
  src: '../../public/fonts/PretendardVariable.woff2',
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description: INTRO.split('.')[0] + '.',
  openGraph: {
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: INTRO.split('.')[0] + '.',
    type: 'website',
    url: SITE_URL,
    siteName: `${PROFILE.name} 포트폴리오`,
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ko"
      data-mode="light"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${pretendard.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var m=localStorage.getItem('color-mode')||'light';document.documentElement.setAttribute('data-mode',m);})();`,
          }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-surface focus:border focus:border-line focus:rounded-lg focus:text-sm focus:font-mono"
        >
          본문으로 바로가기
        </a>
        <Nav />
        {children}
        <FloatingActions />
      </body>
    </html>
  )
}

import { Open_Sans, Aldrich } from 'next/font/google'
import '../src/index.css'
import Script from 'next/script'
import JsonLd from './jsonld'

const openSans = Open_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-open-sans',
})

const aldrich = Aldrich({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-aldrich',
})

export const metadata = {
  metadataBase: new URL('https://mariaclima.com'),
  title: 'Maria C. Lima Studio | Portfolio',
  description: 'Maria C. Lima Web Portfolio - Web Technology Studio specializing in modern web development, animations, and interactive experiences.',
  keywords: 'web development, portfolio, react, next.js, javascript, frontend developer, web animations, GSAP',
  authors: [{ name: 'Maria C. Lima' }],
  creator: 'Maria C. Lima',
  publisher: 'Maria C. Lima',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mariaclima.com/',
    siteName: 'Maria C. Lima Studio',
    title: 'Maria C. Lima Web Portfolio',
    description: 'Maria C. Lima Web Portfolio - Web Technology Studio specializing in modern web development, animations, and interactive experiences.',
    images: [
      {
        url: 'https://mariaclima.com/images/logo-mini.png',
        width: 1200,
        height: 630,
        alt: 'Maria C. Lima Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maria C. Lima Web Portfolio',
    description: 'Maria C. Lima Web Portfolio - Web Technology Studio',
    images: ['https://mariaclima.com/images/logo-mini.png'],
  },
  verification: {
    google: 'googlefcf2d2b3cba5fd9c.html',
  },
  icons: {
    icon: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
  other: {
    'msapplication-TileColor': '#333333',
    'fb:app_id': '176576155705217',
    'og:email': 'maria.lima.hub@gmail.com',
  },
}

export const viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${openSans.variable} ${aldrich.variable}`}>
      <head>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-QK2DM6Z20M"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-QK2DM6Z20M');
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <JsonLd />
        {children}
      </body>
    </html>
  )
}

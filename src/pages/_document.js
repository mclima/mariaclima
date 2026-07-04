import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#ffffff" />
        <meta name="msapplication-TileColor" content="#333333" />
        <meta property="fb:app_id" content="176576155705217" />
        <meta property="og:email" content="maria.lima.hub@gmail.com" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="google-site-verification" content="googlefcf2d2b3cba5fd9c.html" />
      </Head>
      <body suppressHydrationWarning>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

import Head from 'next/head'
import Homepage from '../components/homepage/Homepage'

export default function Home() {
  return (
    <>
      <Head>
        <title>Maria C. Lima Studio | Portfolio</title>
        <meta name="description" content="Maria C. Lima Web Portfolio - Web Technology Studio specializing in modern web development, animations, and interactive experiences." />
        <meta name="keywords" content="web development, portfolio, react, next.js, javascript, frontend developer, web animations, GSAP" />
        <meta name="author" content="Maria C. Lima" />
        <meta name="robots" content="index, follow" />
        
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:url" content="https://mariaclima.com/" />
        <meta property="og:site_name" content="Maria C. Lima Studio" />
        <meta property="og:title" content="Maria C. Lima Web Portfolio" />
        <meta property="og:description" content="Maria C. Lima Web Portfolio - Web Technology Studio specializing in modern web development, animations, and interactive experiences." />
        <meta property="og:image" content="https://mariaclima.com/images/logo-mini.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Maria C. Lima Studio" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Maria C. Lima Web Portfolio" />
        <meta name="twitter:description" content="Maria C. Lima Web Portfolio - Web Technology Studio" />
        <meta name="twitter:image" content="https://mariaclima.com/images/logo-mini.png" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Maria C. Lima",
              "url": "https://mariaclima.com",
              "jobTitle": "Web Developer",
              "description": "Web Technology Studio specializing in modern web development, animations, and interactive experiences."
            })
          }}
        />
      </Head>
      <Homepage />
    </>
  )
}

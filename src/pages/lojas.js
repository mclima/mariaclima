import Head from 'next/head'
import LandingLojas from '../components/landing-lojas/LandingLojas'

export default function LojasPage() {
  return (
    <>
      <Head>
        <title>Websites Profissionais para o Seu Negócio | Maria C. Lima</title>
        <meta name="description" content="Websites modernos para lojas, cafés, restaurantes e empresas. Atraia mais clientes e cresça online com uma presença digital profissional." />
        
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-QK2DM6Z20M"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-QK2DM6Z20M');
            `,
          }}
        />
        <meta name="keywords" content="websites para negócios, web design portugal, websites para lojas, websites para restaurantes, websites profissionais, desenvolvimento web" />
        <meta name="author" content="Maria C. Lima" />
        <meta name="robots" content="index, follow" />
        
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_PT" />
        <meta property="og:url" content="https://mariaclima.com/lojas" />
        <meta property="og:site_name" content="Maria C. Lima Studio" />
        <meta property="og:title" content="Websites Profissionais para o Seu Negócio" />
        <meta property="og:description" content="Websites modernos para lojas, cafés, restaurantes e empresas. Atraia mais clientes e cresça online." />
        <meta property="og:image" content="https://mariaclima.com/images/logo-mini.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Maria C. Lima - Web Design" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Websites Profissionais para o Seu Negócio" />
        <meta name="twitter:description" content="Websites modernos para lojas, cafés, restaurantes e empresas." />
        <meta name="twitter:image" content="https://mariaclima.com/images/logo-mini.png" />
      </Head>
      <LandingLojas />
    </>
  )
}

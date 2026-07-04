import '../index.css'
import '../components/homepage/components/card.css'
import '../components/homepage/sections/header/header.css'
import '../components/homepage/sections/nav-bar/nav-bar.css'
import '../components/homepage/sections/portfolio/portfolio.css'
import '../components/homepage/sections/skills/skills.css'
import '../components/homepage/sections/about/about.css'
import '../components/homepage/sections/contact/contact.css'
import '../components/homepage/sections/footer/footer.css'
import '../components/homepage/sections/floating-nav/floating-nav.css'
import '../components/landing-lojas/landing-lojas.css'
import '../components/landing-lojas/components/Hero/hero.css'
import '../components/landing-lojas/components/HowIWork/how-i-work.css'
import '../components/landing-lojas/components/Projects/projects.css'
import '../components/landing-lojas/components/ContactForm/contact-form.css'
import '../components/landing-lojas/components/WhyWebsite/why-website.css'
import '../components/landing-lojas/components/SpecialOffer/special-offer.css'
import '../components/landing-lojas/components/About/about.css'
import '../components/landing-lojas/components/Contact/contact.css'
import '../components/landing-lojas/components/CTA/cta.css'
import '../components/landing-lojas/components/Testimonials/testimonials.css'
import '../components/landing-lojas/components/Results/results.css'
import '../components/landing-lojas/components/FAQ/faq.css'
import '../components/landing-lojas/components/Footer/footer.css'
import { Open_Sans, Aldrich } from 'next/font/google'
import Script from 'next/script'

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

export default function App({ Component, pageProps }) {
  return (
    <>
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
      <style jsx global>{`
        :root {
          ${openSans.variable};
          ${aldrich.variable};
        }
      `}</style>
      <div className={`${openSans.variable} ${aldrich.variable}`}>
        <Component {...pageProps} />
      </div>
    </>
  )
}

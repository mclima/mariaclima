'use client'

import Header from '../src/sections/header/Header'
import Navbar from '../src/sections/nav-bar/Navbar'
import Portfolio from '../src/sections/portfolio/Portfolio'
import Skills from '../src/sections/skills/Skills'
import About from '../src/sections/about/About'
import Contact from '../src/sections/contact/Contact'
import Footer from '../src/sections/footer/Footer'
import FloatingNav from '../src/sections/floating-nav/FloatingNav'

export default function Home() {
  return (
    <main>
      <Header />
      <Navbar />
      <Portfolio />
      <Skills />
      <About />
      <Contact />
      <Footer />
      <FloatingNav />
    </main>
  )
}

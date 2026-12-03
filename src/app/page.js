// app/page.js — home page. Reorder sections here.
import Nav from '@/components/site/Nav'
import Hero from '@/components/site/Hero'
import ClientsStrip from '@/components/site/ClientsStrip'
import Leaks from '@/components/site/Leaks'
import Story from '@/components/site/Story'
import Results from '@/components/site/Results'
import Pricing from '@/components/site/Pricing'
import Guarantee from '@/components/site/Guarantee'
import About from '@/components/site/About'
import FAQ from '@/components/site/FAQ'
import FinalCTA from '@/components/site/FinalCTA'
import Footer from '@/components/site/Footer'
import Motion from '@/components/site/Motion'
import BrandMark from '@/components/site/BrandMark'
import Cursor from '@/components/site/Cursor'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ClientsStrip />
        <Leaks />
        <Story />
        <Results />
        <Pricing />
        <Guarantee />
        <About />
        <FAQ />
        <FinalCTA />
        <BrandMark />
      </main>
      <Footer />
      <div className="grain-overlay" aria-hidden="true" />
      <Cursor />
      <Motion />
    </>
  )
}

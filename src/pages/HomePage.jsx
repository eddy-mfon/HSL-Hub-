import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Mission from '../components/Mission'
import About from '../components/About'
import WhatWeDo from '../components/WhatWeDo'
import Startups from '../components/Startups'
import PartnersMarquee from '../components/PartnersMarquee'
import Communities from '../components/Communities'
import Blog from '../components/Blog'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <div className="bg-bg text-white font-body">
      <Navbar />
      <Hero />
      <Mission />
      <About />
      <WhatWeDo />
      <Startups />
      <PartnersMarquee />
      <Communities />
      <Blog />
      <CTA />
      <Footer />
    </div>
  )
}

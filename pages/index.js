import Link from 'next/link'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
import LookbookCarousel from '../components/LookbookCarousel'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-16 md:h-20" aria-hidden="true" />

      <Hero />
      <FeaturedSection />
      <LookbookCarousel />

      <Footer />
    </div>
  )
}

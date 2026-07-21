import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Footer from '../components/Footer'

export default function CollectionNineWomenswear() {
  const router = useRouter()
  const galleryImages = [
    '/Featured/COLLECTION/WomenSwear/LOOK_7.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_23.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_22_4ceb154e-cb13-4a95-af80-d5946c19c68a.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_11_172fd7fe-8b1b-46ae-ae7b-fc7d6e22a107.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_12.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_6_f2a2fcdd-3028-4206-adec-ee669aa24308.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_5_7a841818-fcfe-47cc-a3b4-920b10ef255c.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_3_70c7aabe-343c-4c1b-aeae-b27f36c5ffb8.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_2_5dd1ffc9-2b70-4b58-898c-07303525d10a.webp',
    '/Featured/COLLECTION/WomenSwear/LOOK_1_99c4cc44-fe8f-4d1f-a32c-31ab91a08884.webp'
  ]
  
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [hoveredImage, setHoveredImage] = useState(null)

  const openLightbox = (index) => {
    setCurrentImageIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const handleViewAll = () => {
    closeLightbox()
    router.push('/collection-nine-womenswear')
  }

  return (
    <>
      <Head>
        <title>Collection Nine Womenswear - FANG</title>
      </Head>
      <div className="min-h-screen bg-white text-black pt-24">
        <div className="max-w-7xl mx-auto px-6 pb-20">
          
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Left: Description */}
            <div className="flex flex-col justify-center">
              <h1 className="text-5xl md:text-6xl font-light tracking-widest mb-8" style={{ fontFamily: 'Pirata One, cursive' }}>
                COLLECTION NINE WOMENSWEAR
              </h1>
              <p className="text-sm leading-relaxed text-gray-700 mb-8">
                For Collection Nine, <span className="font-semibold">FANG</span> presents its womenswear debut: an expression of timeless sophistication imbued with the honesty of American tailoring and sportswear, alongside an authentic sense of self-determination beyond boundaries. Here, the attitude of the house emerges through an aesthetic of confident restraint and insouciant ease, while meticulous craftsmanship and refined fabrications are configured to showcase the effortless elegance, rooted in intention, at the core of the American luxury house.
              </p>
            </div>

            {/* Right: Hero Image */}
            <div className="flex items-center justify-end">
              <div className="w-full aspect-[3/4] rounded overflow-hidden cursor-pointer" onClick={() => openLightbox(0)}>
                <img src="/Featured/COLLECTION/LOOK_7.webp" alt="Collection Nine Womenswear" className="w-full h-full object-cover hover:opacity-90 transition" />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-6 justify-center mb-20">
            <Link href="/products/collection-nine-womenswear" className="px-16 py-4 border border-black font-light tracking-widest hover:bg-black hover:text-white transition">
              SHOP
            </Link>
            <button className="px-16 py-4 border border-black font-light tracking-widest hover:bg-black hover:text-white transition">
              PLAYLIST
            </button>
          </div>

          {/* Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div 
                key={idx} 
                className="aspect-[3/4] rounded overflow-hidden group cursor-pointer relative"
                onMouseEnter={() => setHoveredImage(idx)}
                onMouseLeave={() => setHoveredImage(null)}
                onClick={() => openLightbox(idx)}
              >
                <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover group-hover:opacity-80 transition" />
                
                {/* Hover Overlay */}
                {hoveredImage === idx && (
                  <div className="absolute inset-0 bg-white bg-opacity-30 flex flex-col items-center justify-center transition">
                    <p className="text-4xl font-light text-gray-700 mb-4">{String(idx + 1).padStart(2, '0')}</p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        openLightbox(idx)
                      }}
                      className="text-sm text-gray-700 font-light tracking-widest hover:opacity-60 transition border-b border-gray-700 pb-1"
                    >
                      View Lock
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-55 backdrop-filter backdrop-blur-sm z-50 flex flex-col items-center justify-center p-6">
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white text-sm tracking-widest hover:opacity-60 transition"
          >
            CLOSE
          </button>

          {/* Left: Image Counter and View All */}
          <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white">
            <p className="text-lg font-light mb-8">{currentImageIndex + 1} / {galleryImages.length}</p>
            <button 
              onClick={handleViewAll}
              className="text-sm font-light hover:opacity-60 transition cursor-pointer"
            >
              View All
            </button>
          </div>

          {/* Center: Main Image */}
          <div className="flex-1 flex items-center justify-center">
            <img 
              src={galleryImages[currentImageIndex]} 
              alt="Lightbox" 
              className="max-h-[75vh] max-w-[75vw] object-contain"
            />
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevImage}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white text-2xl hover:opacity-60 transition"
          >
            ←
          </button>
          <button 
            onClick={nextImage}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white text-2xl hover:opacity-60 transition"
          >
            →
          </button>
        </div>
      )}
      <Footer />
    </>
  )
}

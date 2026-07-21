import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Footer from '../components/Footer'

export default function CollectionNineMenswear() {
  const router = useRouter()
  const galleryImages = [
    '/Featured/COLLECTION/MenSwear/LOOK_1.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_3.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_5.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_6.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_7.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_8.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_13.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_17.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_20.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_22.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_26.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_29.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_36.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_38.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_41.webp',
    '/Featured/COLLECTION/MenSwear/LOOK_43.webp'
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
    router.push('/collection-nine-menswear')
  }

  return (
    <>
      <Head>
        <title>Collection Nine Menswear - FANG</title>
      </Head>
      <div className="min-h-screen bg-white text-black pt-24">
        <div className="max-w-7xl mx-auto px-6 pb-20">
          
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Left: Description */}
            <div className="flex flex-col justify-center">
              <h1 className="text-5xl md:text-6xl font-light tracking-widest mb-8" style={{ fontFamily: 'Pirata One, cursive' }}>
                COLLECTION NINE MENSWEAR
              </h1>
              <p className="text-sm leading-relaxed text-gray-700 mb-8">
                Collection Nine represents the evolution of <span className="font-semibold">FANG</span>'s design philosophy applied to menswear. With a focus on silhouette and proportion, the collection merges utilitarian sensibilities with luxury craftsmanship. Each piece is engineered for the modern man who values both form and function, delivering an aesthetic that balances restraint with confidence, creating a signature look that transcends trends.
              </p>
            </div>

            {/* Right: Hero Image */}
            <div className="flex items-center justify-end">
              <div className="w-full aspect-[3/4] rounded overflow-hidden cursor-pointer" onClick={() => openLightbox(0)}>
                <img src="/Featured/COLLECTION/LOOK_29.webp" alt="Collection Nine Menswear" className="w-full h-full object-cover hover:opacity-90 transition" />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-6 justify-center mb-20">
            <Link href="/products/collection-nine-menswear" className="px-16 py-4 border border-black font-light tracking-widest hover:bg-black hover:text-white transition">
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

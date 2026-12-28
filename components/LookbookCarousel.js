import { useState, useEffect, useRef } from 'react'

export default function LookbookCarousel(){
  const [scroll, setScroll] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const [isBoomerang, setIsBoomerang] = useState(false)
  const containerRef = useRef(null)
  const trackRef = useRef(null)

  const lookbook = [
    { id: 1, image: '/lookbook/download (1).jpg', title: 'Look 1' },
    { id: 2, image: '/lookbook/download (2).jpg', title: 'Look 2' },
    { id: 3, image: '/lookbook/download (3).jpg', title: 'Look 3' },
    { id: 4, image: '/lookbook/download.jpg', title: 'Look 4' },
    { id: 5, image: '/lookbook/Mocha Streetwear Muse 🤎 _ Corset Blouse & Oversized Pants Aesthetic.jpg', title: 'Look 5' },
    { id: 6, image: '/lookbook/Коричневые широкие джинсы_ арт вб 378563330.jpg', title: 'Look 6' }
  ]

  const loopedLookbook = [...lookbook, ...lookbook, ...lookbook]
  const maxScroll = lookbook.length * (containerRef.current?.clientWidth / 3 || 0) * 0.67

  const handleWheel = (e) => {
    if (!isHovering || isBoomerang) return
    e.preventDefault()
    
    const scrollAmount = 300
    const newScroll = e.deltaY > 0 
      ? scroll + scrollAmount 
      : Math.max(0, scroll - scrollAmount)

    // Detect cuộn hết ảnh
    if (trackRef.current) {
      const trackWidth = trackRef.current.scrollWidth
      const containerWidth = containerRef.current?.clientWidth || 0
      const maxAllowedScroll = trackWidth - containerWidth

      if (newScroll >= maxAllowedScroll * 0.95) {
        setIsBoomerang(true)
        setTimeout(() => {
          setScroll(0)
          setIsBoomerang(false)
        }, 600)
      } else {
        setScroll(newScroll)
      }
    } else {
      setScroll(newScroll)
    }
  }

  useEffect(() => {
    const container = containerRef.current
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false })
      return () => container.removeEventListener('wheel', handleWheel)
    }
  }, [isHovering, isBoomerang, scroll])

  return (
    <section className="bg-black text-white py-12 md:py-20 px-4 md:px-12">
      <style>{`
        @keyframes boomerang {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; transform: scaleX(-1); }
        }
        .boomerang-animation {
          animation: boomerang 0.6s ease-in-out;
        }
      `}</style>
      <div className="max-w-full">
        <h2 className="text-2xl md:text-4xl font-light text-center mb-8 md:mb-12 tracking-widest">LOOKBOOK</h2>
        <div 
          ref={containerRef}
          className="relative overflow-hidden"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          style={{ cursor: isHovering ? 'grab' : 'default', userSelect: 'none' }}
        >
          <div 
            ref={trackRef}
            className={`flex ${isBoomerang ? 'boomerang-animation' : 'transition-transform duration-300 ease-out'}`}
            style={{ transform: `translateX(-${scroll}px)`, gap: '12px' }}
          >
            {loopedLookbook.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="lookbook-item flex-shrink-0 w-[85vw] md:w-1/2 overflow-hidden bg-black">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Overlay hint text */}
          {isHovering && (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-sm text-gray-400 animate-pulse pointer-events-none">
              Scroll to browse lookbook
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

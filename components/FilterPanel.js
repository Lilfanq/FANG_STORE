import { useState } from 'react'

export default function FilterPanel({ isOpen, onClose }) {
  const [expandedSections, setExpandedSections] = useState({})

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const filterSections = [
    {
      name: 'AVAILABILITY',
      items: ['IN STOCK', 'OUT OF STOCK']
    },
    {
      name: 'PILLAR',
      items: ['FEAR OF GOD']
    },
    {
      name: 'PRODUCT TYPE',
      items: ['HOODIES', 'TEES', 'SWEATSHIRTS', 'DENIM', 'JACKET', 'OUTERWEAR', 'PANTS', 'SHIRTS', 'SHORTS', 'SWEATPANTS', 'FOOTWEAR']
    },
    {
      name: 'GENDER',
      items: ['WOMENS', 'MENS']
    },
    {
      name: 'CLOTHING SIZES',
      items: ['XS', 'S/M', 'L', 'XL', 'XXL']
    },
    {
      name: 'FOOTWEAR SIZES',
      items: ['36', '37', '38', '39', '40', '41', '42']
    },
    {
      name: 'PRICE',
      type: 'range'
    },
    {
      name: 'COLOR',
      items: ['BEIGE', 'BLACK', 'BLUE', 'BROWN', 'GREY', 'RED', 'WHITE']
    }
  ]

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-20 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Slide-in Panel */}
      <div 
        className={`fixed top-0 right-0 h-screen w-80 bg-white z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto pt-24 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Filter Sections */}
        <div className="px-6 py-4 space-y-4 pb-32">
          {/* Close Button - Top Right */}
          <div className="flex justify-end mb-4">
            <button 
              onClick={onClose}
              className="text-lg text-black hover:opacity-60 transition"
            >
              ✕
            </button>
          </div>
          {filterSections.map((section, idx) => (
          <div key={idx} className="border-b border-gray-200 pb-3">
              <button
                onClick={() => toggleSection(section.name)}
              className="w-full flex justify-between items-center text-xs font-light tracking-widest text-black hover:opacity-60 transition"
              >
                {section.name}
                <span className="text-lg">{expandedSections[section.name] ? '−' : '+'}</span>
              </button>

              {/* Filter Items */}
              {expandedSections[section.name] && section.type !== 'range' && (
              <div className="mt-3 space-y-2">
                  {section.items && section.items.map((item, itemIdx) => (
                  <label key={itemIdx} className="flex items-center gap-2 text-xs font-light tracking-wider text-gray-600 cursor-pointer hover:text-black transition">
                      <input 
                        type="checkbox" 
                      className="w-3 h-3 accent-black"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              )}

              {/* Price Range */}
              {expandedSections[section.name] && section.type === 'range' && (
              <div className="mt-3 space-y-3">
                <div className="flex gap-2">
                    <input 
                      type="number" 
                      placeholder="0" 
                    className="w-1/2 px-2 py-1 border border-gray-300 text-xs font-light text-center"
                    />
                    <input 
                      type="number" 
                      placeholder="4,990" 
                    className="w-1/2 px-2 py-1 border border-gray-300 text-xs font-light text-center"
                    />
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="5000" 
                    className="w-full"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Buttons */}
        <div className="fixed bottom-0 right-0 w-80 bg-white border-t border-gray-200 px-6 py-4 flex gap-4">
          <button className="flex-1 px-6 py-3 border border-black text-sm font-light tracking-widest text-black hover:bg-black hover:text-white transition">
            CLEAR
          </button>
          <button className="flex-1 px-6 py-3 bg-black text-sm font-light tracking-widest text-white hover:opacity-80 transition">
            APPLY
          </button>
        </div>
      </div>
    </>
  )
}

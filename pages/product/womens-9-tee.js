import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import Footer from '../../components/Footer'
import RecentlyViewed from '../../components/RecentlyViewed'

export default function ProductDetail() {
  const [mainImageIndex, setMainImageIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState('White')
  const [selectedSize, setSelectedSize] = useState('')
  const [expandedDetails, setExpandedDetails] = useState({
    details: false,
    shipping: false,
    share: false
  })
  const [sizeChartOpen, setSizeChartOpen] = useState(false)

  const productSizeChart = {
    title: 'WOMENS 9 TEE',
    measurements: [
      { label: 'SIZE', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
      { label: 'CHEST WIDTH', values: ['16', '17', '18', '19', '20', '21'] },
      { label: 'LENGTH', values: ['27', '28', '29', '30', '31', '32'] }
    ]
  }

  const inStock = true

  const productImages = [
    '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_1.webp',
    '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_2.webp',
    '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_3.webp',
    '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_4.webp',
    '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/0020_9CS26_WL01_2370.webp',
    '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/LOOK_37.webp'
  ]

  const colors = ['White', 'Black', 'Grey']
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  const toggleDetail = (section) => {
    setExpandedDetails(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  return (
    <>
      <Head>
        <title>Womens 9 Tee - FANG</title>
      </Head>

      <div className="min-h-screen bg-white text-black pt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Product Images */}
            <div className="space-y-6">
              {/* Main Image */}
              <div className="aspect-square bg-gray-100 rounded overflow-hidden">
                <img
                  src={productImages[mainImageIndex]}
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-3">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImageIndex(idx)}
                    className={`aspect-square bg-gray-100 rounded overflow-hidden border-2 transition ${
                      mainImageIndex === idx ? 'border-black' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Product ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="space-y-6">
              {/* Brand & Title */}
              <div>
                <p className="text-xs font-light tracking-widest text-gray-600 mb-2">FANG</p>
                <h1 className="text-4xl font-light tracking-wide mb-2">Womens 9 Tee</h1>
                <p className="text-lg font-light">$ 225</p>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-xs font-light tracking-widest mb-3">COLOR</label>
                <div className="flex gap-3">
                  {colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border text-xs font-light tracking-widest transition ${
                        selectedColor === color
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 hover:border-black'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
               <div className="flex justify-between items-center mb-3">
                 <label className="block text-xs font-light tracking-widest">SELECT SIZE</label>
                 <button 
                   onClick={() => setSizeChartOpen(true)}
                   className="text-xs font-light tracking-widest underline hover:opacity-60 transition"
                 >
                   SIZE CHART
                 </button>
               </div>
               <select
                 value={selectedSize}
                 onChange={(e) => setSelectedSize(e.target.value)}
                 className="w-full px-4 py-3 border border-gray-300 text-xs font-light tracking-widest focus:outline-none focus:border-black"
               >
                 <option value="">Choose a size</option>
                 {sizes.map(size => (
                   <option key={size} value={size}>{size}</option>
                 ))}
               </select>
              </div>

              {/* Add to Cart / Out of Stock */}
              <button className={`w-full py-4 text-xs font-light tracking-widest transition ${
                inStock 
                  ? 'bg-gray-300 text-black hover:opacity-80' 
                  : 'bg-black text-white hover:opacity-80'
              }`}>
                {inStock ? 'ADD TO CART' : 'NOTIFY ME WHEN AVAILABLE'}
              </button>

              {/* Description */}
              <p className="text-xs leading-relaxed text-gray-700">
                The Womens 9 Tee is crafted in the USA from 100% cotton light-weight jersey. Hand-printed graphics reference heritage athletic branding from the past. Designed in a relaxed women's fit, the tee is detailed with a rib knit crewneck. The piece is finished with the iconic fear of God four-stitch label at the back collar.
              </p>

              {/* Details Section */}
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <button
                  onClick={() => toggleDetail('details')}
                  className="w-full flex justify-between items-center text-xs font-light tracking-widest text-black hover:opacity-60 transition"
                >
                  DETAILS
                  <span className="text-lg">{expandedDetails.details ? '−' : '+'}</span>
                </button>
                {expandedDetails.details && (
                  <ul className="text-xs font-light tracking-widest space-y-2 text-gray-700 ml-4">
                    <li>• 100% COTTON LIGHT AMERICAN JERSEY</li>
                    <li>• HAND PRINTED GRAPHICS</li>
                    <li>• RIBBED KNIT COLLAR</li>
                    <li>• FANG LABEL</li>
                    <li>• MADE IN USA</li>
                  </ul>
                )}
              </div>

              {/* Shipping Policy */}
              <div className="border-t border-gray-200 pt-6">
                <button
                  onClick={() => toggleDetail('shipping')}
                  className="w-full flex justify-between items-center text-xs font-light tracking-widest text-black hover:opacity-60 transition"
                >
                  SHIPPING POLICY
                  <span className="text-lg">{expandedDetails.shipping ? '−' : '+'}</span>
                </button>
                {expandedDetails.shipping && (
                  <div className="text-xs font-light tracking-widest space-y-2 text-gray-700 mt-4 ml-4">
                    <p>• STANDARD PROCESSING TIME FOR ORDERS IS 3-5 BUSINESS DAYS TO BE PROCESSED AND SHIPPED.</p>
                    <p>• READ OUR FULL SHIPPING POLICY <Link href="#" className="underline hover:opacity-60">HERE</Link>.</p>
                  </div>
                )}
              </div>

              {/* Share */}
              <div className="border-t border-gray-200 pt-6">
                <button
                  onClick={() => toggleDetail('share')}
                  className="w-full flex justify-between items-center text-xs font-light tracking-widest text-black hover:opacity-60 transition"
                >
                  SHARE
                  <span className="text-lg">{expandedDetails.share ? '−' : '+'}</span>
                </button>
                {expandedDetails.share && (
                  <div className="flex gap-6 text-xs font-light tracking-widest mt-4">
                    <Link href="#" className="hover:opacity-60 transition">FACEBOOK</Link>
                    <Link href="#" className="hover:opacity-60 transition">TWITTER</Link>
                    <Link href="#" className="hover:opacity-60 transition">EMAIL</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Size Chart Modal */}
        {sizeChartOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto p-12 relative">
              {/* Close Button */}
              <button 
                onClick={() => setSizeChartOpen(false)}
                className="absolute top-6 right-6 text-2xl text-gray-600 hover:text-black transition"
              >
                ✕
              </button>

              {/* Title */}
              <h2 className="text-lg font-light tracking-widest mb-4">SIZE GUIDES</h2>
              
              {/* Product Name */}
              <p className="text-xs font-light tracking-widest text-gray-600 mb-4 uppercase">{productSizeChart.title}</p>
              
              {/* Helper Text */}
              <p className="text-xs font-light tracking-widest text-gray-600 mb-8">TO HELP YOU DETERMINE THE BEST SIZE FOR YOU, SEE THE PRODUCT MEASUREMENTS.</p>
              
              {/* Size Chart Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-light tracking-widest">
                  <tbody>
                    {productSizeChart.measurements.map((row, idx) => (
                      <tr key={idx} className={idx > 0 ? 'border-t border-gray-200' : ''}>
                        <td className="py-3 pr-6 text-gray-600 whitespace-nowrap w-32">{row.label}</td>
                        {row.values.map((val, vidx) => (
                          <td key={vidx} className="py-3 px-4 text-right">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
      <RecentlyViewed currentProductId="womens-9-tee" />
      <Footer />
    </>
  )
}

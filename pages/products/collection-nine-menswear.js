import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'
import FilterPanel from '../../components/FilterPanel'
import Footer from '../../components/Footer'
import { useCurrency } from '../../context/CurrencyContext'
import { mensCatalogProducts, womensCatalogProducts } from '../../data/catalogProducts'

export default function CollectionNineMenswearShop() {
  const router = useRouter()
  const { formatPriceFromString } = useCurrency()
  const [filterOpen, setFilterOpen] = useState(false)
  const [categoryVisible, setCategoryVisible] = useState(true)
  const [isAtTop, setIsAtTop] = useState(true)
  const [headerHidden, setHeaderHidden] = useState(false)

  useEffect(() => {
    let prevScroll = 0
    const handleScroll = () => {
      const currentScroll = window.scrollY
      setIsAtTop(currentScroll === 0)
      
      // Track khi header menu ẩn/hiện
      if (currentScroll > prevScroll && currentScroll > 60) {
        setHeaderHidden(true)
      } else {
        setHeaderHidden(false)
      }
      
      setCategoryVisible(true)
      prevScroll = currentScroll
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const products = [
    {
      id: 'mens-zip-up-sweater',
      name: 'Mens Zip-Up Sweater Long Sleeve',
      price: '$ 395',
      image: '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/FG9M20-202DKLW_ZIP-UP_SWEATER_LS-CREAM_1.webp',
      soldOut: false
    },
    {
      id: 'mens-vacation-sweatshort',
      name: 'Vacation Sweatshort',
      price: '$ 195',
      image: '/Featured/COLLECTION/MenSwear/Vacation Sweatshort/FG9M15-9924HPF_VACATION_SHORT-BLACK_1.webp',
      soldOut: false
    },
    {
      id: 'mens-sunfaded-half-raglan-hoodie',
      name: 'Sunfaded Classic Half Raglan Hoodie With Pocket',
      price: '$ 325',
      image: '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/FG9M12-9939BHF_CLASSIC_FIT_HALF_RAGLAN_HOODIE_WITH_POCKET-FADED_BROWN_1.webp',
      soldOut: false
    },
    {
      id: 'mens-straight-5-pocket',
      name: 'Straight 5 Pocket Jeans',
      price: '$ 285',
      image: '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/FG9M45-9906DNMMI_STRAIGHT_5_PKT-MEDIUM_INDIGO_1_f6790eca-7ff6-4bf9-ba73-2c1cccb47578.jpg',
      soldOut: false
    },
    {
      id: 'mens-nylon-padded-sport-short',
      name: 'Nylon Taffeta Padded Sport Short',
      price: '$ 245',
      image: '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Sport Short/FG9M38-381TPN_PADDED_SPORT_SHORT-OFF_BLACK_1.webp',
      soldOut: false
    },
    {
      id: 'mens-nylon-padded-bomber-jacket',
      name: 'Nylon Taffeta Padded Bomber Jacket',
      price: '$ 495',
      image: '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/FG9M32-326TPN_PADDED_BOMBER_JACKET-OFF_BLACK_1.webp',
      soldOut: false
    },
    {
      id: 'mens-nylon-belted-duffle',
      name: 'Nylon Belted Duffle',
      price: '$ 625',
      image: '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_1.webp',
      soldOut: false
    },
    {
      id: 'mens-nubuck-belted-pouch',
      name: 'Nubuck Leather Belted Pouch',
      price: '$ 445',
      image: '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_1.webp',
      soldOut: false
    },
    {
      id: 'mens-double-knit-crewneck-sweater',
      name: 'Double Knit Linen Wool Cotton Crewneck Sweater',
      price: '$ 385',
      image: '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/FG9M20-206DKLW_CREW_NECK_SWEATER-CREAM_1.webp',
      soldOut: false
    },
    {
      id: 'mens-cotton-rayon-tee',
      name: 'Cotton Rayon Tee',
      price: '$ 145',
      image: '/Featured/COLLECTION/MenSwear/Cotton Rayon Tee/FG9M10-9930CRY_CLEAN_NECK_SS_TEE-BLACK_1.webp',
      soldOut: false
    },
    {
      id: 'mens-classic-trucker-jacket',
      name: 'Classic Trucker Jacket',
      price: '$ 465',
      image: '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/FG9M42-9909DNMMI_CLASSIC_TRUCKER_JACKET-MEDIUM_INDIGO_1.jpg',
      soldOut: false
    },
    {
      id: 'mens-bonded-nylon-tech-track-jacket',
      name: 'Bonded Nylon Tech Track Jacket',
      price: '$ 475',
      image: '/Featured/COLLECTION/MenSwear/Bonded Nylon Tech Track Jacket/FG9M32-321PON_TECH_TRACK_JACKET-FOREST_1.webp',
      soldOut: false
    },
    {
      id: 'mens-bleached-denim-classic-trucker-jacket',
      name: 'Bleached Denim Classic Trucker Jacket',
      price: '$ 485',
      image: '/Featured/COLLECTION/MenSwear/Bleached Denim Classic Trucker Jacket/FG9M42-9909DNMBW_CLASSIC_TRUCKER_JACKET-BLEACH_WASH_1.jpg',
      soldOut: false
    },
    {
      id: 'mens-70s-5-pocket',
      name: '70s 5 Pkt',
      price: '$ 295',
      image: '/Featured/COLLECTION/MenSwear/70s 5 Pkt/FG9M45-9908DNMMI_70s_5_PKT-MEDIUM_INDIGO_1.jpg',
      soldOut: false
    }
  ]

  const womensProducts = [
    { id: 'womens-9-tee', name: 'Womens 9 Tee', price: '$ 225', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_1.webp', soldOut: false },
    { id: 'womens-relaxed-lapelless-jacket', name: 'Womens Relaxed Lapelless Jacket', price: '$ 595', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Relaxed Lapelless Jacket/FG9W42-9917BTW_DENIM_RELAXED_LAPELLESS_JACKET-WHITE_1.webp', soldOut: false },
    { id: 'womens-utility-pant', name: 'Womens Utility Pant', price: '$ 425', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_1.webp', soldOut: false },
    { id: 'womens-leather-collarless-jacket', name: 'Womens Leather Collarless Jacket', price: '$ 1,250', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/FG9W50-501LTH_LEATHER_COLLARLESS_JACKET-DARK_BROWN_1_57ad0307-26b0-4b16-a8a1-2a7055bdfa.webp', soldOut: false },
    { id: 'womens-crinkle-viscose-track-jacket', name: 'Womens Crinkle Viscose Track Jacket', price: '$ 385', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Crinkle Viscose Track Jacket/FG9W64-651TCV_TRACKING_JACKET-DARK_BROWN_1.webp', soldOut: false },
    { id: 'womens-flannel-relaxed-shirt', name: 'Womens Flannel Relaxed Shirt', price: '$ 295', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/FG9W60-604TCF_RELAXED_SHIRT-GREY_CLAY_1.webp', soldOut: false },
    { id: 'womens-leather-track-jacket', name: 'Womens Leather Track Jacket', price: '$ 875', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/FG9W50-502LTH_LEATHER_TRACKING_JACKET-MAROON_1_d0825ecd-006c-4eee-b5a5-1312724af66d.webp', soldOut: false },
    { id: 'womens-suede-ballerina', name: 'Womens Suede Ballerina', price: '$ 425', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_1.webp', soldOut: false },
    { id: 'womens-superfine-wool-boat-neck-tee', name: 'Womens Superfine Wool Boat Neck Tee', price: '$ 285', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_1.webp', soldOut: false },
    { id: 'womens-sunfaded-classic-half-raglan-fleece-hoodie', name: 'Womens Sunfaded Classic Half Raglan Fleece Hoodie', price: '$ 345', image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/FG9W12-9983BHF_WOMENS_CLASSIC_HALF_RAGLAN_FLEECE_HOODIE-BLACK_1.webp', soldOut: false }
  ]

  const showAll = router.query.view === 'all'
  const selectedCategory = typeof router.query.category === 'string'
    ? router.query.category.toLowerCase()
    : 'all'
  const categoryMap = [...mensCatalogProducts, ...womensCatalogProducts].reduce((acc, item) => {
    acc[item.id] = item.categories || []
    return acc
  }, {})
  const baseSource = showAll ? [...products, ...womensProducts] : products
  const productSource = selectedCategory === 'all'
    ? baseSource
    : baseSource.filter((product) => (categoryMap[product.id] || []).includes(selectedCategory))
  const productsPerPage = 9
  const totalPages = Math.max(1, Math.ceil(productSource.length / productsPerPage))
  const pageFromQuery = Number.parseInt(String(router.query.page || '1'), 10)
  const currentPage = Number.isNaN(pageFromQuery)
    ? 1
    : Math.min(Math.max(pageFromQuery, 1), totalPages)
  const pageStart = (currentPage - 1) * productsPerPage
  const paginatedProducts = productSource.slice(pageStart, pageStart + productsPerPage)

  const handlePageChange = (page) => {
    const query = {}
    if (showAll) query.view = 'all'
    if (selectedCategory !== 'all') query.category = selectedCategory
    if (page !== 1) query.page = page
    router.push(
      { pathname: '/products/collection-nine-menswear', query },
      undefined,
      { shallow: true }
    )
  }
  const productCategoryTabs = [
    { key: 'all', label: 'ALL' },
    { key: 'tops', label: 'TOPS' },
    { key: 'hoodies', label: 'HOODIES' },
    { key: 'bottoms', label: 'BOTTOMS' },
    { key: 'pants', label: 'PANTS' },
    { key: 'suits', label: 'SUITING' },
    { key: 'shoes', label: 'FOOTWEAR' },
    { key: 'bags', label: 'BAGS' }
  ]

  return (
    <>
      <Head>
        <title>Collection Nine Menswear - Shop - FANG</title>
      </Head>
      <div className="min-h-screen bg-white text-black pt-20">
        {/* Category Tabs */}
        <div className={`category-tabs ${categoryVisible ? 'visible' : 'hidden'}`} style={{ 
          backgroundColor: isAtTop ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.9)',
          borderBottom: '1px solid rgba(0,0,0,0.12)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          top: headerHidden ? '0px' : '80px',
          transitionDuration: '220ms'
        }}>
          <div className="w-full px-8 py-2 border-b border-black/10">
            <div className="flex items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-light tracking-[0.2em] text-black">
              {productCategoryTabs.map((tab) => {
                const isActive = selectedCategory === tab.key
                const query = {}
                if (showAll) query.view = 'all'
                if (tab.key !== 'all') query.category = tab.key
                return (
                  <Link
                    key={tab.key}
                    href={{ pathname: '/products/collection-nine-menswear', query }}
                    className={`px-2 py-1 transition ${isActive ? 'bg-black text-white' : 'hover:bg-black hover:text-white'}`}
                  >
                    {tab.label}
                  </Link>
                )
              })}
            </div>
            <button 
               onClick={() => setFilterOpen(true)}
               className="text-[10px] md:text-[11px] font-light tracking-[0.22em] text-black hover:opacity-60 transition cursor-pointer shrink-0"
             >
               FILTER & SORT +
             </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="w-full px-6 md:px-8 pt-20 pb-16">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {paginatedProducts.map((product) => (
             <div 
               key={product.id}
               className="group cursor-pointer"
               onClick={() => router.push(`/product/${product.id}`)}
             >
               <div className="relative mb-3 aspect-[3/3.15] overflow-hidden bg-[#f4f4f4]">
                 <img 
                   src={product.image} 
                   alt={product.name}
                   className="w-full h-full object-cover group-hover:opacity-90 transition duration-200"
                 />
                 {product.soldOut && (
                   <div className="absolute top-4 right-4 bg-black text-white px-4 py-2 text-xs font-light tracking-widest">
                      SOLD OUT
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] tracking-[0.22em] text-black">FANG</p>
                  <h3 className="text-[11px] md:text-xs font-light leading-tight tracking-[0.08em]">
                    {product.name}
                  </h3>
                  <p className="text-[11px] text-black tracking-[0.1em]">
                    {formatPriceFromString(product.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {paginatedProducts.length === 0 && (
            <div className="py-20 text-center text-sm tracking-[0.2em] text-gray-600">
              NO PRODUCTS IN THIS CATEGORY
            </div>
          )}

          <div className="mt-16 flex items-center justify-center gap-6 text-[11px] tracking-[0.22em]">
            <button
              onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="disabled:opacity-30 hover:opacity-60 transition"
            >
              ←
            </button>
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`transition ${currentPage === page ? 'text-black font-medium' : 'text-gray-600 hover:text-black'}`}
                >
                  {page}
                </button>
              )
            })}
            <button
              onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="disabled:opacity-30 hover:opacity-60 transition"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      <FilterPanel isOpen={filterOpen} onClose={() => setFilterOpen(false)} />
      <Footer compact />
    </>
  )
}

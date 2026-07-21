import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useCurrency } from '../context/CurrencyContext'

const productDatabase = {
  'womens-9-tee': {
    title: 'Womens 9 Tee',
    brand: 'FANG',
    price: '$ 225',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_1.webp'
  },
  'womens-relaxed-lapelless-jacket': {
    title: 'Womens Relaxed Lapelless Jacket',
    brand: 'FANG',
    price: '$ 595',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Relaxed Lapelless Jacket/FG9W42-9917BTW_DENIM_RELAXED_LAPELLESS_JACKET-WHITE_1.webp'
  },
  'womens-utility-pant': {
    title: 'Womens Utility Pant',
    brand: 'FANG',
    price: '$ 425',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Cotton Twill Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_1.webp'
  },
  'womens-leather-collarless-jacket': {
    title: 'Womens Leather Collarless Jacket',
    brand: 'FANG',
    price: '$ 1,250',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/FG9W50-501LTH_LEATHER_COLLARLESS_JACKET-DARK_BROWN_1_57ad0307-26b0-4b16-a8a1-2a7055bdfa.webp'
  },
  'womens-crinkle-viscose-track-jacket': {
    title: 'Womens Crinkle Viscose Track Jacket',
    brand: 'FANG',
    price: '$ 385',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Crinkle Viscose Track Jacket/FG9W64-651TCV_TRACKING_JACKET-DARK_BROWN_1.webp'
  },
  'womens-flannel-relaxed-shirt': {
    title: 'Womens Flannel Relaxed Shirt',
    brand: 'FANG',
    price: '$ 295',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/FG9W60-604TCF_RELAXED_SHIRT-GREY_CLAY_1.webp'
  },
  'womens-leather-track-jacket': {
    title: 'Womens Leather Track Jacket',
    brand: 'FANG',
    price: '$ 875',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/FG9W50-502LTH_LEATHER_TRACKING_JACKET-MAROON_1_d0825ecd-006c-4eee-b5a5-1312724af66d.webp'
  },
  'womens-suede-ballerina': {
    title: 'Womens Suede Ballerina',
    brand: 'FANG',
    price: '$ 425',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_1.webp'
  },
  'womens-superfine-wool-boat-neck-tee': {
    title: 'Womens Superfine Wool Boat Neck Tee',
    brand: 'FANG',
    price: '$ 285',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_1.webp'
  },
  'womens-sunfaded-classic-half-raglan-fleece-hoodie': {
    title: 'Womens Sunfaded Classic Half Raglan Fleece Hoodie',
    brand: 'FANG',
    price: '$ 345',
    image: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/FG9W12-9983BHF_WOMENS_CLASSIC_HALF_RAGLAN_FLEECE_HOODIE-BLACK_1.webp'
  },
  'mens-zip-up-sweater': {
    title: 'Mens Zip-Up Sweater Long Sleeve',
    brand: 'FANG',
    price: '$ 395',
    image: '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/FG9M20-202DKLW_ZIP-UP_SWEATER_LS-CREAM_1.webp'
  },
  'mens-vacation-sweatshort': {
    title: 'Vacation Sweatshort',
    brand: 'FANG',
    price: '$ 195',
    image: '/Featured/COLLECTION/MenSwear/Vacation Sweatshort/FG9M15-9924HPF_VACATION_SHORT-BLACK_1.webp'
  },
  'mens-sunfaded-half-raglan-hoodie': {
    title: 'Sunfaded Classic Half Raglan Hoodie With Pocket',
    brand: 'FANG',
    price: '$ 325',
    image: '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/FG9M12-9939BHF_CLASSIC_FIT_HALF_RAGLAN_HOODIE_WITH_POCKET-FADED_BROWN_1.webp'
  },
  'mens-straight-5-pocket': {
    title: 'Straight 5 Pocket Jeans',
    brand: 'FANG',
    price: '$ 285',
    image: '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/FG9M45-9906DNMMI_STRAIGHT_5_PKT-MEDIUM_INDIGO_1_f6790eca-7ff6-4bf9-ba73-2c1cccb47578.jpg'
  },
  'mens-nylon-padded-sport-short': {
    title: 'Nylon Taffeta Padded Sport Short',
    brand: 'FANG',
    price: '$ 245',
    image: '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Sport Short/FG9M38-381TPN_PADDED_SPORT_SHORT-OFF_BLACK_1.webp'
  },
  'mens-nylon-padded-bomber-jacket': {
    title: 'Nylon Taffeta Padded Bomber Jacket',
    brand: 'FANG',
    price: '$ 495',
    image: '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/FG9M32-326TPN_PADDED_BOMBER_JACKET-OFF_BLACK_1.webp'
  },
  'mens-nylon-belted-duffle': {
    title: 'Nylon Belted Duffle',
    brand: 'FANG',
    price: '$ 625',
    image: '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_1.webp'
  },
  'mens-nubuck-belted-pouch': {
    title: 'Nubuck Leather Belted Pouch',
    brand: 'FANG',
    price: '$ 445',
    image: '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_1.webp'
  },
  'mens-double-knit-crewneck-sweater': {
    title: 'Double Knit Linen Wool Cotton Crewneck Sweater',
    brand: 'FANG',
    price: '$ 385',
    image: '/Featured/COLLECTION/MenSwear/Double Knit Linen Wool Cotton Crewneck Sweater/FG9M20-206DKLW_CREW_NECK_SWEATER-CREAM_1.webp'
  },
  'mens-cotton-rayon-tee': {
    title: 'Cotton Rayon Tee',
    brand: 'FANG',
    price: '$ 145',
    image: '/Featured/COLLECTION/MenSwear/Cotton Rayon Tee/FG9M10-9930CRY_CLEAN_NECK_SS_TEE-BLACK_1.webp'
  },
  'mens-classic-trucker-jacket': {
    title: 'Classic Trucker Jacket',
    brand: 'FANG',
    price: '$ 465',
    image: '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/FG9M42-9909DNMMI_CLASSIC_TRUCKER_JACKET-MEDIUM_INDIGO_1.jpg'
  },
  'mens-bonded-nylon-tech-track-jacket': {
    title: 'Bonded Nylon Tech Track Jacket',
    brand: 'FANG',
    price: '$ 475',
    image: '/Featured/COLLECTION/MenSwear/Bonded Nylon Tech Track Jacket/FG9M32-321PON_TECH_TRACK_JACKET-FOREST_1.webp'
  },
  'mens-bleached-denim-classic-trucker-jacket': {
    title: 'Bleached Denim Classic Trucker Jacket',
    brand: 'FANG',
    price: '$ 485',
    image: '/Featured/COLLECTION/MenSwear/Bleached Denim Classic Trucker Jacket/FG9M42-9909DNMBW_CLASSIC_TRUCKER_JACKET-BLEACH_WASH_1.jpg'
  },
  'mens-70s-5-pocket': {
    title: '70s 5 Pkt',
    brand: 'FANG',
    price: '$ 295',
    image: '/Featured/COLLECTION/MenSwear/70s 5 Pkt/FG9M45-9908DNMMI_70s_5_PKT-MEDIUM_INDIGO_1.jpg'
  }
}

export default function RecentlyViewed({ currentProductId }) {
  const router = useRouter()
  const { formatPriceFromString } = useCurrency()
  const [recentProducts, setRecentProducts] = useState([])

  useEffect(() => {
    if (!currentProductId) return

    // Get recently viewed from localStorage
    const viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]')
    
    // Add current product to recently viewed (remove if exists, then add to beginning)
    const filtered = viewed.filter(id => id !== currentProductId)
    const updated = [currentProductId, ...filtered].slice(0, 6)
    
    localStorage.setItem('recentlyViewed', JSON.stringify(updated))

    // Filter out current product for display and map to product data
    const displayProducts = updated
      .filter(id => id !== currentProductId)
      .map(id => ({
        id,
        ...productDatabase[id]
      }))
      .filter(p => p.title)

    setRecentProducts(displayProducts)
  }, [currentProductId])

  if (recentProducts.length === 0) return null

  return (
    <div className="bg-white border-t border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-xs font-light tracking-widest text-gray-600 mb-8">RECENTLY VIEWED</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentProducts.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              onClick={() => router.push(`/product/${product.id}`)}
            >
              <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:opacity-80 transition"
                />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-light tracking-widest text-gray-600">{product.brand}</p>
                <h3 className="text-sm font-light leading-tight text-black">
                  {product.title}
                </h3>
                <p className="text-xs text-gray-600">
                  {formatPriceFromString(product.price)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

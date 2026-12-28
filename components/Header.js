import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/router'
import AccountModal from './AccountModal'
import { mensCatalogProducts, womensCatalogProducts } from '../data/catalogProducts'

export default function Header(){
  const router = useRouter()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(null)
  const [activeCollectionsTab, setActiveCollectionsTab] = useState('lilfang')
  const [activeMensTab, setActiveMensTab] = useState('tops')
  const [activeWomensTab, setActiveWomensTab] = useState('tops')
  const [isAtTop, setIsAtTop] = useState(true)
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showAccount, setShowAccount] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const searchInputRef = useRef(null)
  const closeTimerRef = useRef(null)
  const categoryItems = ['TOPS', 'BOTTOMS', 'HOODIES', 'SUITS', 'PANTS', 'SHOES', 'BAGS']
  const searchableProducts = [...mensCatalogProducts, ...womensCatalogProducts]
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const searchResults = normalizedQuery.length === 0
    ? []
    : searchableProducts
      .filter((product) => product.name.toLowerCase().includes(normalizedQuery))
      .slice(0, 8)

  useEffect(()=>{
    let prev = 0
    const onScroll = ()=>{
      const curr = window.scrollY
      setIsAtTop(curr === 0)
      
      if (curr > prev && curr > 60){
        setHidden(true)
      } else {
        setHidden(false)
      }
      prev = curr
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])

  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus()
    }
    
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setShowSearch(false)
      }
    }
    
    if (showSearch) {
      window.addEventListener('keydown', handleEscape)
      return () => window.removeEventListener('keydown', handleEscape)
    }
  }, [showSearch])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchResults.length > 0) {
      router.push(`/product/${searchResults[0].id}`)
      setShowSearch(false)
      setSearchQuery('')
      return
    }
    router.push('/products')
    setShowSearch(false)
  }

  const handleAccountClick = async () => {
    const response = await fetch('/api/auth/me')
    if (response.ok) {
      router.push('/account')
      return
    }
    setShowAccount(true)
  }

  const openMenu = (menu) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    if (menu === 'collections') {
      setActiveCollectionsTab('lilfang')
    }
    if (menu === 'mens') {
      setActiveMensTab('tops')
    }
    if (menu === 'womens') {
      setActiveWomensTab('tops')
    }
    setOpen(menu)
  }

  const closeMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
    }
    closeTimerRef.current = setTimeout(() => {
      setOpen(null)
    }, 160)
  }

  const collectionsPreviewMap = {
    lilfang: {
      leftImage: '/COLLECTIONS/c8d2bcef2fd4d888b8063bdd3e2c9575_720w.gif',
      leftTitle: "LIL'FANG",
      leftHref: '/collections#menswear',
      rightImage: '/COLLECTIONS/SP26_F_L49-P_1941copy_e3cf1709-fc17-4019-8073-001b7001d824.webp',
      rightTitle: 'COLLECTION NINE',
      rightHref: '/collections'
    },
    essentials: {
      leftImage: '/Featured/COLLECTION/LOOK_7.webp',
      leftTitle: 'ESSENTIALS CLASSIC STYLES',
      leftHref: '/featured?filter=essentials',
      rightImage: '/Featured/COLLECTION/LOOK_29.webp',
      rightTitle: 'ESSENTIALS SUMMER 2026',
      rightHref: '/featured?filter=essentials-summer'
    },
    athletics: {
      leftImage: '/Featured/COLLECTION/WomenSwear/LOOK_23.webp',
      leftTitle: 'ATHLETICS & TEAM APPAREL',
      leftHref: '/featured?filter=athletics',
      rightImage: '/Featured/COLLECTION/MenSwear/LOOK_36.webp',
      rightTitle: 'MLB ALL STAR',
      rightHref: '/featured?filter=mlb'
    }
  }

  const collectionsPreview = collectionsPreviewMap[activeCollectionsTab] || collectionsPreviewMap.lilfang
  const mensPreviewMap = {
    tops: {
      leftImage: '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/FG9M20-202DKLW_ZIP-UP_SWEATER_LS-CREAM_1.webp',
      leftTitle: 'MENS TOPS',
      leftHref: '/products/collection-nine-menswear',
      rightImage: '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/FG9M12-9939BHF_CLASSIC_FIT_HALF_RAGLAN_HOODIE_WITH_POCKET-FADED_BROWN_1.webp',
      rightTitle: 'MENS HOODIES',
      rightHref: '/products/collection-nine-menswear'
    },
    bottoms: {
      leftImage: '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/FG9M45-9906DNMMI_STRAIGHT_5_PKT-MEDIUM_INDIGO_1_f6790eca-7ff6-4bf9-ba73-2c1cccb47578.jpg',
      leftTitle: 'MENS BOTTOMS',
      leftHref: '/products/collection-nine-menswear',
      rightImage: '/Featured/COLLECTION/MenSwear/70s 5 Pkt/FG9M45-9908DNMMI_70s_5_PKT-MEDIUM_INDIGO_1.jpg',
      rightTitle: 'MENS PANTS',
      rightHref: '/products/collection-nine-menswear'
    },
    hoodies: {
      leftImage: '/Featured/COLLECTION/MenSwear/Sunfaded Classic Half Raglan Hoodie W Pocket/FG9M12-9939BHF_CLASSIC_FIT_HALF_RAGLAN_HOODIE_WITH_POCKET-FADED_BROWN_1.webp',
      leftTitle: 'MENS HOODIES',
      leftHref: '/products/collection-nine-menswear',
      rightImage: '/Featured/COLLECTION/MenSwear/Zip-Up Sweater Long Sleeve/FG9M20-202DKLW_ZIP-UP_SWEATER_LS-CREAM_1.webp',
      rightTitle: 'MENS KNITWEAR',
      rightHref: '/products/collection-nine-menswear'
    },
    suits: {
      leftImage: '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Bomber Jacket/FG9M32-326TPN_PADDED_BOMBER_JACKET-OFF_BLACK_1.webp',
      leftTitle: 'MENS OUTERWEAR',
      leftHref: '/products/collection-nine-menswear',
      rightImage: '/Featured/COLLECTION/MenSwear/Classic Trucker Jacket/FG9M42-9909DNMMI_CLASSIC_TRUCKER_JACKET-MEDIUM_INDIGO_1.jpg',
      rightTitle: 'MENS JACKETS',
      rightHref: '/products/collection-nine-menswear'
    },
    pants: {
      leftImage: '/Featured/COLLECTION/MenSwear/Straight 5 Pocket/FG9M45-9906DNMMI_STRAIGHT_5_PKT-MEDIUM_INDIGO_1_f6790eca-7ff6-4bf9-ba73-2c1cccb47578.jpg',
      leftTitle: 'MENS PANTS',
      leftHref: '/products/collection-nine-menswear',
      rightImage: '/Featured/COLLECTION/MenSwear/Nylon Taffeta Padded Sport Short/FG9M38-381TPN_PADDED_SPORT_SHORT-OFF_BLACK_1.webp',
      rightTitle: 'MENS SHORTS',
      rightHref: '/products/collection-nine-menswear'
    },
    shoes: {
      leftImage: '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_1.webp',
      leftTitle: 'MENS ACCESSORIES',
      leftHref: '/products/collection-nine-menswear',
      rightImage: '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_1.webp',
      rightTitle: 'MENS BAGS',
      rightHref: '/products/collection-nine-menswear'
    },
    bags: {
      leftImage: '/Featured/COLLECTION/MenSwear/Nylon Belted Duffle/FG970-9022NYL_NYLON_BELTED_DUFFLE-BLACK_1.webp',
      leftTitle: 'MENS BAGS',
      leftHref: '/mens?category=bags',
      rightImage: '/Featured/COLLECTION/MenSwear/Nubuck Leather Belted Pouch/FG970-9027NUB_BELTED_POUCH-BLACK_1.webp',
      rightTitle: 'MENS POUCHES',
      rightHref: '/mens?category=bags'
    }
  }
  const womensPreviewMap = {
    tops: {
      leftImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_1.webp',
      leftTitle: 'WOMENS TOPS',
      leftHref: '/products/collection-nine-womenswear',
      rightImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Superfine Wool Boat Neck Tee/FG9W60-605SFWT_BOAT_NECK_T-SHIRT-OFF_BLACK_1.webp',
      rightTitle: 'WOMENS KNIT TOPS',
      rightHref: '/products/collection-nine-womenswear'
    },
    bottoms: {
      leftImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_1.webp',
      leftTitle: 'WOMENS BOTTOMS',
      leftHref: '/products/collection-nine-womenswear',
      rightImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_1.webp',
      rightTitle: 'WOMENS FOOTWEAR',
      rightHref: '/products/collection-nine-womenswear'
    },
    hoodies: {
      leftImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Sunfaded Classic Half Raglan Fleece Hoodie/FG9W12-9983BHF_WOMENS_CLASSIC_HALF_RAGLAN_FLEECE_HOODIE-BLACK_1.webp',
      leftTitle: 'WOMENS HOODIES',
      leftHref: '/products/collection-nine-womenswear',
      rightImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens 9 Tee/FG9W10-9991JER_WOMENS_9_SS_TEE-WHITE_1.webp',
      rightTitle: 'WOMENS TOPS',
      rightHref: '/products/collection-nine-womenswear'
    },
    suits: {
      leftImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Collarless Jacket/FG9W50-501LTH_LEATHER_COLLARLESS_JACKET-DARK_BROWN_1_57ad0307-26b0-4b16-a8a1-2a7055bdfa.webp',
      leftTitle: 'WOMENS SUITS',
      leftHref: '/products/collection-nine-womenswear',
      rightImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Leather Track Jacket/FG9W50-502LTH_LEATHER_TRACKING_JACKET-MAROON_1_d0825ecd-006c-4eee-b5a5-1312724af66d.webp',
      rightTitle: 'WOMENS OUTERWEAR',
      rightHref: '/products/collection-nine-womenswear'
    },
    pants: {
      leftImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_1.webp',
      leftTitle: 'WOMENS PANTS',
      leftHref: '/products/collection-nine-womenswear',
      rightImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Flannel Relaxed Shirt/FG9W60-604TCF_RELAXED_SHIRT-GREY_CLAY_1.webp',
      rightTitle: 'WOMENS SHIRTS',
      rightHref: '/products/collection-nine-womenswear'
    },
    shoes: {
      leftImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Suede Ballerina/FG980-9007SOFS-DARK_BROWN_1.webp',
      leftTitle: 'WOMENS SHOES',
      leftHref: '/products/collection-nine-womenswear',
      rightImage: '/Featured/COLLECTION/WomenSwear/SHOP WOMENS/Womens Utility Pant/FG9W45-9913BTW_WOMENS_UTILITY_PANT-WHITE_1.webp',
      rightTitle: 'WOMENS STYLING',
      rightHref: '/products/collection-nine-womenswear'
    },
    bags: {
      leftImage: '/Featured/COLLECTION/WomenSwear/LOOK_7.webp',
      leftTitle: 'WOMENS BAGS',
      leftHref: '/womens?category=bags',
      rightImage: '/Featured/COLLECTION/WomenSwear/LOOK_23.webp',
      rightTitle: 'WOMENS ACCESSORIES',
      rightHref: '/womens?category=bags'
    }
  }
  const mensPreview = mensPreviewMap[activeMensTab] || mensPreviewMap.tops
  const womensPreview = womensPreviewMap[activeWomensTab] || womensPreviewMap.tops

  return (
    <>
      <header className={`nav-bar ${hidden ? 'nav-hidden' : 'nav-visible'}`} style={{ backgroundColor: isAtTop ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.7)' }}>
        <div className="max-w-full mx-auto flex items-center justify-between px-4 md:px-6 h-16 md:h-20 relative">
          <button
            type="button"
            className="md:hidden mobile-menu-button"
            aria-label="Open navigation menu"
            aria-expanded={showMobileMenu}
            onClick={() => setShowMobileMenu((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className="hidden md:flex items-center space-x-4">
            <div className="relative" onMouseEnter={() => openMenu('featured')} onMouseLeave={closeMenu}>
              <Link href="/featured" className={`header-link ${isAtTop ? 'text-white' : 'text-black'}`}>FEATURED</Link>
              {open === 'featured' && (
                <div className="megamenu-dropdown-fullwidth" onMouseEnter={() => openMenu('featured')} onMouseLeave={closeMenu}>
                  <div className="flex min-h-96">
                    {/* Left: Navigation List */}
                    <div className="w-1/4 bg-black bg-opacity-70 p-8">
                      <div className="space-y-4">
                        <Link href="/featured?filter=new" className="megamenu-item">NEW ARRIVALS</Link>
                        <Link href="/featured?filter=mlb" className="megamenu-item">MLB ALL STAR</Link>
                        <Link href="/featured?filter=essentials-summer" className="megamenu-item">ESSENTIALS SUMMER 2026</Link>
                        <Link href="/featured?filter=collection-nine-w" className="megamenu-item">COLLECTION NINE WOMENSWEAR</Link>
                        <Link href="/featured?filter=essentials-classic" className="megamenu-item">ESSENTIALS CLASSIC STYLES</Link>
                        <Link href="/featured?filter=athletics" className="megamenu-item">ATHLETICS & TEAM APPAREL</Link>
                        <Link href="/featured?filter=essentials" className="megamenu-item">ESSENTIALS</Link>
                        <Link href="/featured?filter=fang" className="megamenu-item">FANG</Link>
                        <Link href="/featured?filter=footwear" className="megamenu-item">FOOTWEAR</Link>
                      </div>
                    </div>

                    {/* Right: Product Grid (2 columns, right-aligned) */}
                    <div className="flex-1 bg-black bg-opacity-70 p-12 flex justify-end items-start gap-6">
                      <div 
                        className="group cursor-pointer w-80"
                        onClick={() => router.push('/collection-nine-womenswear')}
                      >
                        <div className="bg-gradient-to-b from-gray-700 to-gray-900 h-96 rounded mb-4 flex items-center justify-center text-gray-500 overflow-hidden hover:opacity-80 transition">
                          <img src="/Featured/COLLECTION/LOOK_7.webp" alt="Collection" className="w-full h-full object-cover rounded" />
                        </div>
                        <p className="text-white text-xs font-light tracking-widest text-center hover:text-red-500 transition">COLLECTION NINE WOMENSWEAR</p>
                      </div>
                      <div 
                        className="group cursor-pointer w-80"
                        onClick={() => router.push('/collection-nine-menswear')}
                      >
                        <div className="bg-gradient-to-b from-gray-700 to-gray-900 h-96 rounded mb-4 flex items-center justify-center text-gray-500 overflow-hidden hover:opacity-80 transition">
                          <img src="/Featured/COLLECTION/LOOK_29.webp" alt="Collection" className="w-full h-full object-cover rounded" />
                        </div>
                        <p className="text-white text-xs font-light tracking-widest text-center hover:text-red-500 transition">COLLECTION NINE MENSWEAR</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="relative" onMouseEnter={() => openMenu('collections')} onMouseLeave={closeMenu}>
              <Link href="/collections" className={`header-link ${isAtTop ? 'text-white' : 'text-black'}`}>COLLECTIONS</Link>
              {open === 'collections' && (
                <div className="megamenu-dropdown-fullwidth" onMouseEnter={() => openMenu('collections')} onMouseLeave={closeMenu}>
                  <div className="flex min-h-96">
                    {/* Left: Navigation List */}
                    <div className="w-1/4 bg-black bg-opacity-70 p-8">
                      <div className="space-y-4">
                        <Link
                          href="/collections"
                          className={`megamenu-item ${activeCollectionsTab === 'lilfang' ? 'text-white' : ''}`}
                          onMouseEnter={() => setActiveCollectionsTab('lilfang')}
                        >
                          LIL'FANG
                        </Link>
                        <Link
                          href="/featured?filter=essentials"
                          className={`megamenu-item ${activeCollectionsTab === 'essentials' ? 'text-white' : ''}`}
                          onMouseEnter={() => setActiveCollectionsTab('essentials')}
                        >
                          ESSENTIALS
                        </Link>
                        <Link
                          href="/featured?filter=athletics"
                          className={`megamenu-item ${activeCollectionsTab === 'athletics' ? 'text-white' : ''}`}
                          onMouseEnter={() => setActiveCollectionsTab('athletics')}
                        >
                          ATHLETICS
                        </Link>
                      </div>
                    </div>

                    {/* Right: Collection Preview */}
                    <div className="flex-1 bg-black bg-opacity-70 p-12 flex justify-end items-start gap-6">
                      <div
                        className="group cursor-pointer w-80"
                        onClick={() => router.push(collectionsPreview.leftHref)}
                      >
                        <div className="bg-gradient-to-b from-gray-700 to-gray-900 h-96 rounded mb-4 flex items-center justify-center text-gray-500 overflow-hidden hover:opacity-80 transition">
                          <img src={collectionsPreview.leftImage} alt="Collection preview left" className="w-full h-full object-cover rounded" />
                        </div>
                        <p className="text-white text-xs font-light tracking-widest text-center hover:text-red-500 transition">{collectionsPreview.leftTitle}</p>
                      </div>
                      <div
                        className="group cursor-pointer w-80"
                        onClick={() => router.push(collectionsPreview.rightHref)}
                      >
                        <div className="bg-gradient-to-b from-gray-700 to-gray-900 h-96 rounded mb-4 flex items-center justify-center text-gray-500 overflow-hidden hover:opacity-80 transition">
                          <img src={collectionsPreview.rightImage} alt="Collection preview right" className="w-full h-full object-cover rounded" />
                        </div>
                        <p className="text-white text-xs font-light tracking-widest text-center hover:text-red-500 transition">{collectionsPreview.rightTitle}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="relative" onMouseEnter={() => openMenu('mens')} onMouseLeave={closeMenu}>
              <Link href="/mens" className={`header-link ${isAtTop ? 'text-white' : 'text-black'}`}>MENS</Link>
              {open === 'mens' && (
                <div className="megamenu-dropdown-fullwidth" onMouseEnter={() => openMenu('mens')} onMouseLeave={closeMenu}>
                  <div className="flex min-h-96">
                    <div className="w-1/4 bg-black bg-opacity-70 p-8">
                      <div className="space-y-4">
                        {categoryItems.map((item) => (
                          <Link
                            key={item}
                            href={`/mens?category=${item.toLowerCase()}`}
                            className={`megamenu-item ${activeMensTab === item.toLowerCase() ? 'text-white' : ''}`}
                            onMouseEnter={() => setActiveMensTab(item.toLowerCase())}
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 bg-black bg-opacity-70 p-12 flex justify-end items-start gap-6">
                      <div className="group cursor-pointer w-80" onClick={() => router.push(mensPreview.leftHref)}>
                        <div className="bg-gradient-to-b from-gray-700 to-gray-900 h-96 rounded mb-4 flex items-center justify-center text-gray-500 overflow-hidden hover:opacity-80 transition">
                          <img src={mensPreview.leftImage} alt="Mens preview left" className="w-full h-full object-cover rounded" />
                        </div>
                        <p className="text-white text-xs font-light tracking-widest text-center hover:text-red-500 transition">{mensPreview.leftTitle}</p>
                      </div>
                      <div className="group cursor-pointer w-80" onClick={() => router.push(mensPreview.rightHref)}>
                        <div className="bg-gradient-to-b from-gray-700 to-gray-900 h-96 rounded mb-4 flex items-center justify-center text-gray-500 overflow-hidden hover:opacity-80 transition">
                          <img src={mensPreview.rightImage} alt="Mens preview right" className="w-full h-full object-cover rounded" />
                        </div>
                        <p className="text-white text-xs font-light tracking-widest text-center hover:text-red-500 transition">{mensPreview.rightTitle}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="relative" onMouseEnter={() => openMenu('womens')} onMouseLeave={closeMenu}>
              <Link href="/womens" className={`header-link ${isAtTop ? 'text-white' : 'text-black'}`}>WOMENS</Link>
              {open === 'womens' && (
                <div className="megamenu-dropdown-fullwidth" onMouseEnter={() => openMenu('womens')} onMouseLeave={closeMenu}>
                  <div className="flex min-h-96">
                    <div className="w-1/4 bg-black bg-opacity-70 p-8">
                      <div className="space-y-4">
                        {categoryItems.map((item) => (
                          <Link
                            key={item}
                            href={`/womens?category=${item.toLowerCase()}`}
                            className={`megamenu-item ${activeWomensTab === item.toLowerCase() ? 'text-white' : ''}`}
                            onMouseEnter={() => setActiveWomensTab(item.toLowerCase())}
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 bg-black bg-opacity-70 p-12 flex justify-end items-start gap-6">
                      <div className="group cursor-pointer w-80" onClick={() => router.push(womensPreview.leftHref)}>
                        <div className="bg-gradient-to-b from-gray-700 to-gray-900 h-96 rounded mb-4 flex items-center justify-center text-gray-500 overflow-hidden hover:opacity-80 transition">
                          <img src={womensPreview.leftImage} alt="Womens preview left" className="w-full h-full object-cover rounded" />
                        </div>
                        <p className="text-white text-xs font-light tracking-widest text-center hover:text-red-500 transition">{womensPreview.leftTitle}</p>
                      </div>
                      <div className="group cursor-pointer w-80" onClick={() => router.push(womensPreview.rightHref)}>
                        <div className="bg-gradient-to-b from-gray-700 to-gray-900 h-96 rounded mb-4 flex items-center justify-center text-gray-500 overflow-hidden hover:opacity-80 transition">
                          <img src={womensPreview.rightImage} alt="Womens preview right" className="w-full h-full object-cover rounded" />
                        </div>
                        <p className="text-white text-xs font-light tracking-widest text-center hover:text-red-500 transition">{womensPreview.rightTitle}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <Link href="/" className={`brand text-2xl md:text-3xl font-bold absolute left-1/2 transform -translate-x-1/2 cursor-pointer hover:opacity-80 transition ${isAtTop ? 'text-white' : 'text-black'}`}>FANG</Link>

          <div className="hidden md:flex items-center space-x-4 ml-auto">
            <button onClick={() => setShowSearch(!showSearch)} className={`header-item ${isAtTop ? 'text-white' : 'text-black'}`}>SEARCH</button>
            <button onClick={handleAccountClick} className={`header-item ${isAtTop ? 'text-white' : 'text-black'}`}>ACCOUNT</button>
            <Link href="/cart" className={`header-item ${isAtTop ? 'text-white' : 'text-black'}`}>BAG</Link>
          </div>

          <button
            type="button"
            onClick={() => setShowSearch((value) => !value)}
            className={`md:hidden mobile-icon-button ${isAtTop ? 'text-white' : 'text-black'}`}
            aria-label="Search"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="11" cy="11" r="6" />
              <path d="M16 16l4 4" />
            </svg>
          </button>
        </div>
      </header>

      {showMobileMenu && (
        <nav className="mobile-nav-menu md:hidden" aria-label="Mobile navigation">
          <Link href="/featured" onClick={() => setShowMobileMenu(false)}>FEATURED</Link>
          <Link href="/collections" onClick={() => setShowMobileMenu(false)}>COLLECTIONS</Link>
          <Link href="/mens" onClick={() => setShowMobileMenu(false)}>MENS</Link>
          <Link href="/womens" onClick={() => setShowMobileMenu(false)}>WOMENS</Link>
          <button type="button" onClick={() => { setShowMobileMenu(false); handleAccountClick() }}>ACCOUNT</button>
          <Link href="/cart" onClick={() => setShowMobileMenu(false)}>BAG</Link>
        </nav>
      )}

      {/* Search Overlay */}
      {showSearch && (
        <div 
          className="fixed inset-0 z-40 backdrop-filter"
          style={{
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(0, 0, 0, 0.4)'
          }}
          onClick={() => setShowSearch(false)}
        >
          <div 
            className="fixed top-20 left-0 right-0 flex justify-center pt-8"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearch} className="w-full max-w-2xl px-6">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white bg-opacity-95 text-black text-lg px-6 py-4 rounded-lg outline-none focus:ring-2 focus:ring-red-500 transition"
                style={{ fontFamily: 'Pirata One, cursive' }}
              />
              {(searchResults.length > 0 || normalizedQuery.length > 0) && (
                <div
                  className="mt-2 rounded-lg overflow-hidden border border-white/30 backdrop-filter"
                  style={{
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.7)'
                  }}
                >
                  {searchResults.length > 0 ? (
                    searchResults.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          router.push(`/product/${product.id}`)
                          setShowSearch(false)
                          setSearchQuery('')
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-black hover:text-white transition"
                      >
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="w-11 h-11 object-cover bg-[#ececec]" />
                          <div className="min-w-0">
                            <p className="text-sm tracking-[0.06em] truncate">{product.name}</p>
                            <p className="text-[11px] opacity-75">{product.price}</p>
                          </div>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-6 py-3 text-sm text-black/60">No matching products</div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Account Modal */}
      <AccountModal isOpen={showAccount} onClose={() => setShowAccount(false)} />
    </>
  )
}

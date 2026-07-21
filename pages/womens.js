import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'
import FilterPanel from '../components/FilterPanel'
import Footer from '../components/Footer'
import { useCurrency } from '../context/CurrencyContext'
import { womensCatalogProducts } from '../data/catalogProducts'

export default function WomensPage() {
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

  const selectedCategory = typeof router.query.category === 'string'
    ? router.query.category.toLowerCase()
    : 'all'
  const filteredProducts = selectedCategory === 'all'
    ? womensCatalogProducts
    : womensCatalogProducts.filter((product) => (product.categories || []).includes(selectedCategory))

  const productsPerPage = 9
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage))
  const pageFromQuery = Number.parseInt(String(router.query.page || '1'), 10)
  const currentPage = Number.isNaN(pageFromQuery)
    ? 1
    : Math.min(Math.max(pageFromQuery, 1), totalPages)
  const pageStart = (currentPage - 1) * productsPerPage
  const paginatedProducts = filteredProducts.slice(pageStart, pageStart + productsPerPage)

  const handlePageChange = (page) => {
    const query = {}
    if (selectedCategory !== 'all') query.category = selectedCategory
    if (page !== 1) query.page = page
    router.push({ pathname: '/womens', query }, undefined, { shallow: true })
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
        <title>Womens - FANG</title>
      </Head>
      <div className="min-h-screen bg-white text-black pt-20">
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
                  const query = tab.key === 'all' ? {} : { category: tab.key }
                  return (
                    <Link
                      key={tab.key}
                      href={{ pathname: '/womens', query }}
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

      <FilterPanel isOpen={filterOpen} onClose={() => setFilterOpen(false)} />
      <Footer compact />
    </>
  )
}

import Link from 'next/link'

export default function FeaturedSection(){
  const featured = [
    { id: 'featured-1', title: 'Mens Collection', image: '/LOOK_17.webp', label: 'SHOP MENS' },
    { id: 'featured-2', title: 'Womens Collection', image: '/LOOK_34_769bf883-a71f-4985-8163-2d067e9fdf74.webp', label: 'SHOP WOMENS' }
  ]
  
  const getSrcSet = (url) => {
    return `${url}?w=240 240w, ${url}?w=352 352w, ${url}?w=832 832w, ${url}?w=1200 1200w, ${url}?w=1600 1600w, ${url}?w=1920 1920w`
  }

  return (
    <section className="bg-white text-black py-12 md:py-20 px-4 md:px-12 lg:px-16">
      <div className="max-w-full">
        <h2 className="text-2xl md:text-4xl font-light text-center mb-8 md:mb-16 tracking-widest">FEATURED</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-8 lg:gap-12">
          {featured.map(item=> (
            <div key={item.id} className="flex flex-col items-center">
              <Link href="/products" className="group relative overflow-hidden block w-full mb-6">
                <img 
                  src={item.image} 
                  alt={item.title}
                  srcSet={getSrcSet(item.image)}
                  sizes="(min-width: 750px) calc(50vw - 24px), calc(100vw - 24px)"
                  style={{ aspectRatio: '3/4' }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </Link>
              <Link href="/products" className="border-2 border-black text-black py-2 px-12 text-center font-medium text-sm hover:bg-black hover:text-white transition rounded-md">
                {item.label}
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-12 md:mt-16 text-center">
          <Link href="/products" className="inline-block border-2 border-black text-black px-8 py-3 hover:bg-black hover:text-white transition">View All</Link>
        </div>
      </div>
    </section>
  )
}


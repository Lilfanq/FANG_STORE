import Head from 'next/head'
import Link from 'next/link'
import Footer from '../components/Footer'

const collectionSections = [
  {
    id: 'menswear',
    title: 'COLLECTION NINE MENSWEAR',
    description:
      "Collection Nine represents the evolution of FANG's design philosophy applied to menswear. With a focus on silhouette and proportion, the collection merges utilitarian sensibilities with luxury craftsmanship.",
    image: '/Featured/COLLECTION/LOOK_29.webp',
    href: '/products/collection-nine-menswear'
  },
  {
    id: 'womenswear',
    title: 'COLLECTION NINE WOMENSWEAR',
    description:
      'For Collection Nine, FANG presents its womenswear debut: timeless sophistication imbued with the honesty of American tailoring and sportswear, configured with confident restraint and effortless elegance.',
    image: '/Featured/COLLECTION/LOOK_7.webp',
    href: '/products/collection-nine-womenswear'
  }
]

export default function CollectionsPage() {
  return (
    <>
      <Head>
        <title>Collections - FANG</title>
      </Head>

      <div className="min-h-screen bg-white text-black pt-24">
        <div className="max-w-7xl mx-auto px-6 pb-16 space-y-16">
          {collectionSections.map((section) => (
            <section key={section.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 space-y-6">
                <h1 className="text-4xl md:text-5xl font-light tracking-[0.08em]">{section.title}</h1>
                <p className="text-sm leading-relaxed text-black/75 max-w-2xl">{section.description}</p>
                <Link
                  href={section.href}
                  className="inline-flex px-16 py-4 border border-black text-[11px] tracking-[0.22em] font-light hover:bg-black hover:text-white transition"
                >
                  SHOP
                </Link>
              </div>

              <div className="order-1 lg:order-2">
                <div className="w-full aspect-[3/4] overflow-hidden bg-[#f4f4f4]">
                  <img src={section.image} alt={section.title} className="w-full h-full object-cover" />
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <Footer />
    </>
  )
}

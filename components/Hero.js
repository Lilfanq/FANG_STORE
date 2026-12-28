export default function Hero(){
  return (
    <main className="flex-1 relative overflow-hidden hero-root bg-black min-h-[calc(100vh-5rem)]">
      <div className="absolute inset-0 bg-black" aria-hidden />
      <div className="absolute inset-0 z-10">
        <img
          src="/Main/Screenshot%202026-07-20%20151035.png"
          alt="FANG hero design"
          className="w-full h-full object-cover object-center select-none"
          draggable="false"
        />
      </div>
      <div className="absolute bottom-6 md:bottom-8 left-1/2 z-20 -translate-x-1/2">
        <a
          href="/products"
          className="shop-hero-btn inline-flex min-h-11 items-center justify-center px-7 md:px-8 py-3 text-sm md:text-base tracking-[0.25em] md:tracking-[0.35em] uppercase text-white border border-white/50 bg-white/10 backdrop-blur-md rounded-full transition-all duration-300 hover:bg-white hover:text-black hover:border-white hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.28)]"
        >
          Shop
        </a>
      </div>
    </main>
  )
}

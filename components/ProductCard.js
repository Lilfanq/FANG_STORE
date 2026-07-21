import Link from 'next/link'

export default function ProductCard({ product, onAdd }){
  return (
    <div className="product-card bg-gray-900 rounded-lg overflow-hidden shadow-lg">
      <Link href={`/product/${product.id}`} className="block">
        <div className="product-image bg-center bg-cover" style={{backgroundImage:`url(${product.image})`, height: 320}} aria-hidden />
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <div className="text-gray-400 mt-1">${product.price.toFixed(2)}</div>
        <div className="mt-4">
          <button onClick={()=>onAdd(product)} className="shop-btn">Add to cart</button>
        </div>
      </div>
    </div>
  )
}

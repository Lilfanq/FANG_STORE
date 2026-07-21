import { useCart } from '../context/CartContext'

export default function CartSlide(){
  const { items, removeItem, updateQty, open, setOpen, total, clear } = useCart()
  return (
    <div className={`cart-slide ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="cart-header p-4 flex items-center justify-between">
        <div className="font-semibold">Your cart</div>
        <button onClick={()=>setOpen(false)} className="text-gray-400">Close</button>
      </div>
      <div className="cart-body p-4 overflow-auto">
        {items.length===0 && <div className="text-gray-400">Cart is empty</div>}
        {items.map(it=> (
          <div key={it.id} className="cart-item flex items-center justify-between py-3 border-b border-white/5">
            <div>
              <div className="font-medium">{it.title}</div>
              <div className="text-sm text-gray-400">${(it.price).toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2">
              <input className="w-12 bg-gray-800 text-center rounded" type="number" min="1" value={it.qty} onChange={(e)=> updateQty(it.id, Math.max(1, parseInt(e.target.value||1)))} />
              <button onClick={()=>removeItem(it.id)} className="text-sm text-red-400">Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-footer p-4 border-t border-white/5">
        <div className="flex items-center justify-between">
          <div className="text-gray-400">Total</div>
          <div className="font-semibold">${total.toFixed(2)}</div>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="shop-btn flex-1">Checkout</button>
          <button onClick={()=>clear()} className="px-4 py-2 border rounded text-sm">Clear</button>
        </div>
      </div>
    </div>
  )
}

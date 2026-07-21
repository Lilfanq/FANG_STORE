import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }){
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(()=>{
    try{
      const raw = localStorage.getItem('fang_cart')
      if (raw) setItems(JSON.parse(raw))
    }catch(e){
      console.error('Failed to load cart from localStorage', e)
    }
  },[])

  useEffect(()=>{
    try{
      localStorage.setItem('fang_cart', JSON.stringify(items))
    }catch(e){
      console.error('Failed to persist cart to localStorage', e)
    }
  },[items])

  function addItem(product){
    setItems(prev=>{
      const found = prev.find(p=>p.id===product.id)
      if(found) return prev.map(p=> p.id===product.id ? {...p, qty: p.qty+1} : p)
      return [...prev, {...product, qty:1}]
    })
    setOpen(true)
  }
  function removeItem(id){ setItems(prev=> prev.filter(p=> p.id!==id)) }
  function updateQty(id, qty){
    const normalizedQty = Math.max(1, Number.parseInt(String(qty), 10) || 1)
    setItems(prev=> prev.map(p=> p.id===id? {...p, qty: normalizedQty} : p))
  }
  function clear(){ setItems([]) }

  const total = items.reduce((s,i)=> s + (i.price * (i.qty||1)), 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clear, open, setOpen, total }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){ return useContext(CartContext) }

export default CartContext

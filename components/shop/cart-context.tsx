"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
  variant?: string
}

interface CartContextType {
  items: CartItem[]
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  addToCart: (item: Omit<CartItem, "quantity">) => void
  removeFromCart: (id: number, variant?: string) => void
  updateQuantity: (id: number, variant: string | undefined, quantity: number) => void
  total: number
  count: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const getKey = (id: number, variant?: string) => `${id}-${variant || "default"}`

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => getKey(i.id, i.variant) === getKey(item.id, item.variant))
      if (existing) {
        return prev.map((i) =>
          getKey(i.id, i.variant) === getKey(item.id, item.variant)
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
    setIsOpen(true)
  }

  const removeFromCart = (id: number, variant?: string) => {
    setItems((prev) => prev.filter((i) => getKey(i.id, i.variant) !== getKey(id, variant)))
  }

  const updateQuantity = (id: number, variant: string | undefined, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id, variant)
      return
    }
    setItems((prev) =>
      prev.map((i) =>
        getKey(i.id, i.variant) === getKey(id, variant)
          ? { ...i, quantity }
          : i
      )
    )
  }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const count = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, isOpen, setIsOpen, addToCart, removeFromCart, updateQuantity, total, count }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}

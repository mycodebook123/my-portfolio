"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Minus, Plus, ShoppingBag, CheckCircle2, Sparkles } from "lucide-react"
import { useCart } from "./cart-context"

export function CartSlideOut() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, total, count } = useCart()
  const [showSuccess, setShowSuccess] = useState(false)

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-black/60" />
            <h2 className="font-serif text-lg font-medium text-black">Your Cart ({count})</h2>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-black/40 hover:text-black" aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f5f5f5]">
              <ShoppingBag className="h-7 w-7 text-black/20" />
            </div>
            <p className="text-sm font-medium text-black/40">Your cart is empty</p>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full border border-black/10 px-6 py-2.5 text-sm font-medium text-black transition-colors hover:bg-black/5"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map((item) => (
                <div key={`${item.id}-${item.variant}`} className="flex gap-4 border-b border-black/5 py-4 last:border-0">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f5f5f5]">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <span className="text-sm font-medium text-black">{item.name}</span>
                      {item.variant && (
                        <p className="text-xs text-black/40">{item.variant}</p>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-black/10">
                        <button
                          onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center text-black/40 hover:text-black"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold text-black">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center text-black/40 hover:text-black"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-black">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id, item.variant)}
                    className="mt-1 self-start text-black/20 transition-colors hover:text-black/60"
                    aria-label={`Remove ${item.name}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="border-t border-black/5 px-6 py-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-black/50">Subtotal</span>
                <span className="text-sm text-black/50">${total.toFixed(2)}</span>
              </div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-black/50">Shipping</span>
                <span className="text-sm text-black/50">{total >= 100 ? "Free" : "$9.95"}</span>
              </div>
              <div className="mb-4 flex items-center justify-between border-t border-black/5 pt-4">
                <span className="text-base font-medium text-black">Total</span>
                <span className="font-serif text-xl font-medium text-black">
                  ${(total >= 100 ? total : total + 9.95).toFixed(2)}
                </span>
              </div>
              <button
                onClick={() => setShowSuccess(true)}
                className="w-full rounded-full bg-black py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-80"
              >
                Proceed to Checkout
              </button>
              <p className="mt-3 text-center text-xs text-black/30">
                {total < 100 ? `Add $${(100 - total).toFixed(2)} more for free shipping` : "You qualify for free shipping!"}
              </p>
            </div>
          </>
        )}

        {/* Checkout Success Overlay */}
        {showSuccess && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white p-8">
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ecfdf5]">
                <CheckCircle2 className="h-10 w-10 text-[#10b981]" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium text-black">Order Confirmed</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/50">
                  Thank you for your purchase! Your items will be shipped within 2-3 business days.
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-black/40">
                <Sparkles className="h-4 w-4" />
                <span>Order #MW-{Math.floor(10000 + Math.random() * 90000)}</span>
              </div>
              <button
                onClick={() => {
                  setShowSuccess(false)
                  setIsOpen(false)
                }}
                className="w-full rounded-full bg-black py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-80"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
